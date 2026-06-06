// src/main/java/com/Ritco_HRMS/scheduler/WeeklyPerformanceScheduler.java
package com.Ritco_HRMS.scheduler;

import com.Ritco_HRMS.model.Attendance;
import com.Ritco_HRMS.model.Employee;
import com.Ritco_HRMS.model.Leave;
import com.Ritco_HRMS.model.Performance;
import com.Ritco_HRMS.model.ReviewStatus;
import com.Ritco_HRMS.repository.AttendanceRepository;
import com.Ritco_HRMS.repository.EmployeeRepository;
import com.Ritco_HRMS.repository.LeaveRepository;
import com.Ritco_HRMS.repository.PerformanceRepository;
import com.Ritco_HRMS.service.EmailService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.DayOfWeek;
import java.time.temporal.TemporalAdjusters;
import java.util.List;

/**
 * Runs every Monday at 08:00 to email employees their weekly performance summary.
 *
 * Scoring weights:
 *  - Attendance   35%  (days present or late / working days)
 *  - Punctuality  20%  (days present on time / days attended)
 *  - Daily Report 30%  (days with report / days attended) — approximated from DB
 *  - Leave usage  15%  (remaining leave days / 30)
 */
@Component
public class WeeklyPerformanceScheduler {

    private static final Logger log = LoggerFactory.getLogger(WeeklyPerformanceScheduler.class);
    private static final int MAX_LEAVE_DAYS = 30;
    private static final int WORKING_DAYS_PER_WEEK = 5;

    @Autowired private EmployeeRepository    employeeRepository;
    @Autowired private AttendanceRepository  attendanceRepository;
    @Autowired private LeaveRepository       leaveRepository;
    @Autowired private PerformanceRepository performanceRepository;
    @Autowired private EmailService          emailService;

    /**
     * Fires every Monday at 08:00 server time.
     * cron = "second minute hour day-of-month month day-of-week"
     */
    @Scheduled(cron = "0 0 8 * * MON")
    public void sendWeeklyPerformanceEmails() {
        log.info("▶ WeeklyPerformanceScheduler: starting weekly email run");

        LocalDate today     = LocalDate.now();
        LocalDate weekStart = today.with(TemporalAdjusters.previous(DayOfWeek.MONDAY));
        LocalDate weekEnd   = weekStart.plusDays(4); // Friday

        List<Employee> employees = employeeRepository.findAll();
        log.info("Processing {} employees for week {} – {}", employees.size(), weekStart, weekEnd);

        for (Employee emp : employees) {
            try {
                processEmployee(emp, weekStart, weekEnd);
            } catch (Exception e) {
                log.error("Failed to process employee {}: {}", emp.getEmployeeId(), e.getMessage());
            }
        }

        log.info("✅ WeeklyPerformanceScheduler: finished");
    }

    private void processEmployee(Employee emp, LocalDate weekStart, LocalDate weekEnd) {
        if (emp.getEmail() == null || emp.getEmail().isBlank()) return;

        Long empId = emp.getEmployeeId();

        // ── Fetch attendance for the past week ────────────────────────────────
        List<Attendance> weekAttendance = attendanceRepository
                .findByEmployeeIdAndDateBetween(empId, weekStart, weekEnd);

        int daysAttended = (int) weekAttendance.stream()
                .filter(a -> !"Absent".equalsIgnoreCase(a.getStatus()))
                .count();
        int daysPresent  = (int) weekAttendance.stream()
                .filter(a -> "Present".equalsIgnoreCase(a.getStatus()))
                .count();
        int daysAbsent   = (int) weekAttendance.stream()
                .filter(a -> "Absent".equalsIgnoreCase(a.getStatus()))
                .count();
        int daysLate     = (int) weekAttendance.stream()
                .filter(a -> "Late".equalsIgnoreCase(a.getStatus()))
                .count();

        // ── Leave usage (yearly) — match by employeeId (String field on Leave) ────
        // Falls back to name-match in case employeeId wasn't stored consistently.
        String empIdStr   = String.valueOf(empId);
        String empFullName = (emp.getFirstName() + " " + emp.getLastName()).trim();
        int usedLeaveDays = leaveRepository.findAll().stream()
                .filter(l -> "Approved".equalsIgnoreCase(l.getStatus()))
                .filter(l -> empIdStr.equals(l.getEmployeeId())
                          || empFullName.equalsIgnoreCase(l.getEmployeeName()))
                .mapToInt(l -> l.getTotalDays() != null ? l.getTotalDays() : 0)
                .sum();

        // ── Scores ────────────────────────────────────────────────────────────
        double attendanceRate  = WORKING_DAYS_PER_WEEK > 0
                ? (daysAttended * 100.0 / WORKING_DAYS_PER_WEEK) : 0;
        double punctualityRate = daysAttended > 0
                ? (daysPresent * 100.0 / daysAttended) : 0;
        // Report rate: we can't read localStorage from backend, so we use
        // the ratio of records that have a non-null departureTime as proxy.
        double reportRate = daysAttended > 0
                ? (weekAttendance.stream()
                    .filter(a -> a.getEndingTime() != null && !"Absent".equalsIgnoreCase(a.getStatus()))
                    .count() * 100.0 / daysAttended)
                : 0;
        double leaveScore = Math.max(0, 100 - ((double) usedLeaveDays / MAX_LEAVE_DAYS) * 100);

        int overallScore = (int) Math.round(
                attendanceRate  * 0.35 +
                punctualityRate * 0.20 +
                reportRate      * 0.30 +
                leaveScore      * 0.15
        );

        String level      = determineLevel(overallScore);
        String emoji      = levelEmoji(overallScore);
        String feedback   = levelFeedback(overallScore);

        // ── Persist to performance table ──────────────────────────────────────
        Performance perf = new Performance();
        perf.setEmployeeId(empId);
        perf.setEmployeeName(emp.getFirstName() + " " + emp.getLastName());
        perf.setEmployeeEmail(emp.getEmail());
        perf.setDepartment(emp.getDepartment());
        perf.setReviewDate(LocalDate.now());
        perf.setOverallScore((double) overallScore);
        perf.setPerformanceLevel(level);
        perf.setTasksCompleted(daysAttended);
        perf.setTotalTasks(WORKING_DAYS_PER_WEEK);
        perf.setStatus(ReviewStatus.PENDING);
        performanceRepository.save(perf);

        // ── Build and send email ──────────────────────────────────────────────
        String subject = String.format("📊 Weekly Performance Report — %s to %s", weekStart, weekEnd);
        String body = buildEmailBody(
                emp.getFirstName(), weekStart, weekEnd,
                overallScore, level, emoji, feedback,
                (int) Math.round(attendanceRate),
                (int) Math.round(punctualityRate),
                (int) Math.round(reportRate),
                daysPresent, daysLate, daysAbsent,
                usedLeaveDays
        );

        emailService.sendEmail(emp.getEmail(), subject, body);
        log.info("✉ Sent weekly report to {} (score: {}, level: {})", emp.getEmail(), overallScore, level);
    }

    // ── Score-to-label helpers ─────────────────────────────────────────────────
    private String determineLevel(int score) {
        if (score >= 90) return "Excellent";
        if (score >= 75) return "Very Good";
        if (score >= 60) return "Good";
        if (score >= 45) return "Satisfactory";
        if (score >= 30) return "Needs Improvement";
        return "Poor";
    }

    private String levelEmoji(int score) {
        if (score >= 90) return "🏆";
        if (score >= 75) return "⭐";
        if (score >= 60) return "👍";
        if (score >= 45) return "⚠️";
        if (score >= 30) return "📉";
        return "🔴";
    }

    private String levelFeedback(int score) {
        if (score >= 90) return "Outstanding performance — you're setting the standard! Keep up the excellent work.";
        if (score >= 75) return "Strong performance — you're consistently above average. A little more effort on reporting and you'll reach excellent.";
        if (score >= 60) return "Good work this week. Focus on submitting daily reports every day to boost your score further.";
        if (score >= 45) return "You're meeting minimum expectations, but there's room to improve. Try to reduce absences and submit reports daily.";
        if (score >= 30) return "Your performance is below expectations. Please speak with your manager about how to improve attendance and reporting.";
        return "Significant improvement is required urgently. Please contact HR to discuss your attendance and work habits.";
    }

    // ── Email body ─────────────────────────────────────────────────────────────
    private String buildEmailBody(
            String firstName,
            LocalDate weekStart, LocalDate weekEnd,
            int score, String level, String emoji, String feedback,
            int attendancePct, int punctualityPct, int reportPct,
            int daysPresent, int daysLate, int daysAbsent,
            int usedLeaveDays
    ) {
        String sep = "━".repeat(45);
        int leaveRemaining = Math.max(0, MAX_LEAVE_DAYS - usedLeaveDays);

        return String.format("""
Dear %s,

Here is your automated weekly performance summary from Ritco HRMS.

%s
🗓️  WEEK: %s  →  %s
%s

%s  PERFORMANCE LEVEL  : %s
📈  Overall Score     : %d / 100

%s
📊 SCORE BREAKDOWN
%s
✅  Attendance Rate   : %d%%   (weight 35%%)
⏰  Punctuality       : %d%%   (weight 20%%)
📝  Daily Reports     : %d%%   (weight 30%%)
🌴  Leave Balance     : %d/30 days remaining  (weight 15%%)

%s
📅 THIS WEEK AT A GLANCE
%s
✔  Days Present  : %d
⏱  Days Late     : %d
✗  Days Absent   : %d

%s
💬 MANAGER FEEDBACK
%s
%s

%s

Your full performance history is available in the HR Portal.

Best regards,
HR Team — Ritco HRMS

---
This is an automated message sent every Monday at 08:00.
Please do not reply to this email.
""",
                firstName,
                sep, weekStart, weekEnd, sep,
                emoji, level, score,
                sep, sep,
                attendancePct, punctualityPct, reportPct, leaveRemaining,
                sep, sep,
                daysPresent, daysLate, daysAbsent,
                sep, sep,
                feedback,
                sep
        );
    }
}