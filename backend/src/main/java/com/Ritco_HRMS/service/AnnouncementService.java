

// package com.Ritco_HRMS.service;

// import com.Ritco_HRMS.dto.Sendannouncementrequest;
// import com.Ritco_HRMS.dto.Sendresult;
// import com.Ritco_HRMS.model.Announcement;
// import com.Ritco_HRMS.model.Announcementtarget;
// import com.Ritco_HRMS.model.Appnotification;
// import com.Ritco_HRMS.model.Employee;
// import com.Ritco_HRMS.repository.AnnouncementRepository;
// import com.Ritco_HRMS.repository.AnnouncementTargetRepository;
// import com.Ritco_HRMS.repository.Appnotificationrepository;   // ← correct lowercase
// import com.Ritco_HRMS.repository.EmployeeRepository;
// import org.slf4j.Logger;
// import org.slf4j.LoggerFactory;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.scheduling.annotation.Async;
// import org.springframework.stereotype.Service;
// import org.springframework.transaction.annotation.Transactional;

// import java.time.LocalDateTime;
// import java.util.*;
// import java.util.stream.Collectors;

// @Service
// public class AnnouncementService {

//     private static final Logger log = LoggerFactory.getLogger(AnnouncementService.class);

//     @Autowired private AnnouncementRepository       announcementRepository;
//     @Autowired private AnnouncementTargetRepository targetRepository;
//     @Autowired private Appnotificationrepository    notificationRepository;  // ← correct type
//     @Autowired private EmployeeRepository           employeeRepository;
//     @Autowired private EmailService                 emailService;

//     // ── Basic CRUD ────────────────────────────────────────────────────────────

//     public List<Announcement> getAllAnnouncements() {
//         return announcementRepository.findAllByOrderBySentAtDesc();
//     }

//     public Announcement getAnnouncementById(Long id) {
//         return announcementRepository.findById(id).orElse(null);
//     }

//     @Transactional
//     public Announcement createAnnouncement(Announcement announcement) {
//         LocalDateTime now = LocalDateTime.now();
//         announcement.setCreatedAt(now);
//         announcement.setUpdatedAt(now);
//         announcement.setSentAt(now);
//         if (announcement.getStatus() == null) announcement.setStatus("DRAFT");
//         return announcementRepository.save(announcement);
//     }

//     @Transactional
//     public Announcement updateAnnouncement(Long id, Announcement details) {
//         Announcement existing = getAnnouncementById(id);
//         if (existing == null) return null;
//         existing.setTitle(details.getTitle());
//         existing.setMessage(details.getMessage());
//         existing.setContent(details.getContent());
//         existing.setAudience(details.getAudience());
//         existing.setTargetAudience(details.getTargetAudience());
//         existing.setPriority(details.getPriority());
//         existing.setExpiryDate(details.getExpiryDate());
//         existing.setImportant(details.isImportant());
//         existing.setAnnouncementType(details.getAnnouncementType());
//         existing.setScheduledAt(details.getScheduledAt());
//         existing.setStatus(details.getStatus() != null ? details.getStatus() : existing.getStatus());
//         existing.setUpdatedAt(LocalDateTime.now());
//         existing.setJobPosition(details.getJobPosition());
//         existing.setJobDepartment(details.getJobDepartment());
//         existing.setJobLocation(details.getJobLocation());
//         existing.setJobType(details.getJobType());
//         existing.setExperienceRequired(details.getExperienceRequired());
//         existing.setQualifications(details.getQualifications());
//         existing.setResponsibilities(details.getResponsibilities());
//         existing.setSalaryRange(details.getSalaryRange());
//         existing.setApplicationDeadline(details.getApplicationDeadline());
//         existing.setActive(details.isActive());
//         existing.setPositionsAvailable(details.getPositionsAvailable());
//         existing.setMeetingDate(details.getMeetingDate());
//         existing.setMeetingDuration(details.getMeetingDuration());
//         existing.setMeetingLink(details.getMeetingLink());
//         existing.setMeetingLocation(details.getMeetingLocation());
//         existing.setMeetingType(details.getMeetingType());
//         existing.setRequiresRegistration(details.isRequiresRegistration());
//         existing.setMaxParticipants(details.getMaxParticipants());
//         existing.setLoanAmount(details.getLoanAmount());
//         existing.setLoanDuration(details.getLoanDuration());
//         existing.setLoanInterestRate(details.getLoanInterestRate());
//         existing.setLoanStatus(details.getLoanStatus());
//         existing.setLoanReason(details.getLoanReason());
//         return announcementRepository.save(existing);
//     }

//     @Transactional
//     public void deleteAnnouncement(Long id) {
//         targetRepository.deleteByAnnouncementId(id);
//         notificationRepository.deleteByAnnouncementId(id);
//         announcementRepository.deleteById(id);
//     }

//     // ── Send ──────────────────────────────────────────────────────────────────

//     @Transactional
//     public Sendresult createAndSend(Sendannouncementrequest req) {
//         Announcement ann = new Announcement();
//         ann.setTitle(req.getTitle());
//         ann.setMessage(req.getMessage());
//         ann.setPriority(req.getPriority() != null ? req.getPriority().toUpperCase() : "NORMAL");
//         ann.setStatus("SENT");
//         ann.setAnnouncementType("GENERAL");
//         ann.setActive(true);
//         ann.setImportant("URGENT".equalsIgnoreCase(req.getPriority()));
//         LocalDateTime now = LocalDateTime.now();
//         ann.setCreatedAt(now);
//         ann.setUpdatedAt(now);
//         ann.setSentAt(now);
//         ann.setScheduledAt(req.getScheduledAt());
//         Announcement saved = announcementRepository.save(ann);

//         List<Sendannouncementrequest.TargetDto> targets =
//             req.getTargets() != null ? req.getTargets() : List.of();

//         for (Sendannouncementrequest.TargetDto t : targets) {
//             targetRepository.save(new Announcementtarget(
//                 saved.getAnnouncementId(),
//                 t.getTargetType() != null ? t.getTargetType().toUpperCase() : "ALL",
//                 t.getTargetValue()
//             ));
//         }

//         List<String> channels = (req.getChannels() != null && !req.getChannels().isEmpty())
//             ? req.getChannels() : List.of("EMAIL", "IN_APP");

//         return dispatch(saved, targets, channels);
//     }

//     @Transactional
//     public Sendresult sendExisting(Long announcementId, List<String> channels) {
//         Announcement ann = getAnnouncementById(announcementId);
//         if (ann == null) return Sendresult.error("Announcement not found: " + announcementId);

//         List<Announcementtarget> savedTargets = targetRepository.findByAnnouncementId(announcementId);
//         List<Sendannouncementrequest.TargetDto> dtos = savedTargets.stream().map(t -> {
//             Sendannouncementrequest.TargetDto d = new Sendannouncementrequest.TargetDto();
//             d.setTargetType(t.getTargetType());
//             d.setTargetValue(t.getTargetValue());
//             return d;
//         }).collect(Collectors.toList());

//         if (dtos.isEmpty()) return Sendresult.error("No targets defined for announcement " + announcementId);

//         List<String> effectiveChannels = (channels != null && !channels.isEmpty())
//             ? channels : List.of("EMAIL", "IN_APP");

//         return dispatch(ann, dtos, effectiveChannels);
//     }

//     @Transactional
//     public Sendresult sendToTargets(Announcement ann,
//                                     List<Sendannouncementrequest.TargetDto> targets,
//                                     List<String> channels) {
//         if (ann == null) return Sendresult.error("Announcement not found");
//         List<String> effectiveChannels = (channels != null && !channels.isEmpty())
//             ? channels : List.of("EMAIL", "IN_APP");
//         return dispatch(ann, targets, effectiveChannels);
//     }

//     // ── Core dispatcher ───────────────────────────────────────────────────────

//     private Sendresult dispatch(Announcement ann,
//                                 List<Sendannouncementrequest.TargetDto> targets,
//                                 List<String> channels) {

//         // Deduplicate recipients
//         Set<Long> seen = new LinkedHashSet<>();
//         List<Employee> recipients = new ArrayList<>();
//         for (Sendannouncementrequest.TargetDto t : targets) {
//             for (Employee emp : resolveTarget(t)) {
//                 if (emp.getEmployeeId() != null && seen.add(emp.getEmployeeId())) {
//                     recipients.add(emp);
//                 }
//             }
//         }

//         if (recipients.isEmpty()) {
//             log.warn("Announcement '{}' — no matching employees", ann.getTitle());
//             ann.setStatus("SENT");
//             ann.setSentAt(LocalDateTime.now());
//             announcementRepository.save(ann);
//             return Sendresult.ok(0, 0, 0, 0);
//         }

//         log.info("Announcement '{}' — {} recipients", ann.getTitle(), recipients.size());

//         String subject = buildSubject(ann);
//         String body    = buildBody(ann);

//         boolean sendEmail = channels.stream().anyMatch(c -> c.equalsIgnoreCase("EMAIL"));
//         boolean sendInApp = channels.stream().anyMatch(c -> c.equalsIgnoreCase("IN_APP"));
//         boolean sendSms   = channels.stream().anyMatch(c -> c.equalsIgnoreCase("SMS"));

//         int emailCount = 0, notifCount = 0, smsCount = 0;

//         for (Employee emp : recipients) {

//             // ── Email ──────────────────────────────────────────────────────
//             if (sendEmail && emp.getEmail() != null && !emp.getEmail().isBlank()) {
//                 sendEmailAsync(emp.getEmail(), subject, body);
//                 emailCount++;
//             }

//             // ── In-app notification ────────────────────────────────────────
//             if (sendInApp && ann.getAnnouncementId() != null) {
//                 try {
//                     boolean exists = notificationRepository
//                         .findByUserIdAndAnnouncementId(emp.getEmployeeId(), ann.getAnnouncementId())
//                         .isPresent();
//                     if (!exists) {
//                         notificationRepository.save(
//                             new Appnotification(emp.getEmployeeId(), ann.getAnnouncementId()));
//                         notifCount++;
//                     }
//                 } catch (Exception e) {
//                     log.error("In-app notification failed for user {}: {}",
//                         emp.getEmployeeId(), e.getMessage());
//                 }
//             }

//             // ── SMS (placeholder — wire your SMS provider here) ────────────
//             if (sendSms) {
//                 // Try getPhone(), then getMobileNumber(), then getPhoneNumber()
//                 // Use whichever getter actually exists in your Employee model.
//                 String phone = getEmployeePhone(emp);
//                 if (phone != null && !phone.isBlank()) {
//                     smsCount++;
//                     log.debug("SMS queued → {}", phone);
//                 }
//             }
//         }

//         ann.setStatus("SENT");
//         ann.setSentAt(LocalDateTime.now());
//         ann.setUpdatedAt(LocalDateTime.now());
//         announcementRepository.save(ann);

//         log.info("Dispatched '{}': {} emails, {} in-app, {} SMS",
//             ann.getTitle(), emailCount, notifCount, smsCount);

//         return Sendresult.ok(recipients.size(), emailCount, notifCount, smsCount);
//     }

//     /**
//      * Returns the employee's phone number, checking multiple possible field names.
//      * Replace the body with the single getter that exists in your Employee model.
//      */
//     private String getEmployeePhone(Employee emp) {
//         try {
//             // Option A — if Employee has getPhone()
//             return emp.getPhone();
//         } catch (Exception ignored) {}
//         // If none of the above compiles, open Employee.java and check the field name,
//         // then replace the line above with the correct getter.
//         return null;
//     }

//     // ── Async email ───────────────────────────────────────────────────────────

//     @Async
//     public void sendEmailAsync(String to, String subject, String body) {
//         try {
//             emailService.sendEmail(to, subject, body);
//             log.debug("Email sent → {}", to);
//         } catch (Exception e) {
//             log.error("Email failed → {}: {}", to, e.getMessage());
//         }
//     }

//     // ── Target resolver ───────────────────────────────────────────────────────

//     private List<Employee> resolveTarget(Sendannouncementrequest.TargetDto target) {
//         if (target == null || target.getTargetType() == null) {
//             return employeeRepository.findAllActive();
//         }
//         return switch (target.getTargetType().toUpperCase()) {
//             case "ALL" -> employeeRepository.findAllActive();
//             case "ROLE" -> {
//                 if (target.getTargetValue() == null || target.getTargetValue().isBlank())
//                     yield List.of();
//                 yield employeeRepository.findActiveByRole(target.getTargetValue());
//             }
//             case "BRANCH" -> {
//                 if (target.getTargetValue() == null || target.getTargetValue().isBlank())
//                     yield List.of();
//                 yield employeeRepository.findActiveByBranch(target.getTargetValue());
//             }
//             case "USER" -> {
//                 if (target.getTargetValue() == null || target.getTargetValue().isBlank())
//                     yield List.of();
//                 try {
//                     Long empId = Long.parseLong(target.getTargetValue());
//                     yield employeeRepository.findById(empId)
//                         .filter(e -> "Active".equals(e.getStatus()))
//                         .map(List::of)
//                         .orElse(List.of());
//                 } catch (NumberFormatException e) {
//                     log.warn("Invalid USER target value: {}", target.getTargetValue());
//                     yield List.of();
//                 }
//             }
//             default -> {
//                 log.warn("Unknown targetType '{}', defaulting to ALL", target.getTargetType());
//                 yield employeeRepository.findAllActive();
//             }
//         };
//     }
//   // ── Email builders ────────────────────────────────────────────────────────

//     private String buildSubject(Announcement ann) {
//         String priority = "URGENT".equalsIgnoreCase(ann.getPriority()) ? "⚡ URGENT — " : "";
//         String type = "📢 ";
//         if (ann.getAnnouncementType() != null) {
//             type = switch (ann.getAnnouncementType().toUpperCase()) {
//                 case "MEETING"      -> "📅 MEETING: ";
//                 case "JOB_POSTING"  -> "💼 JOB OPENING: ";
//                 case "LOAN_REQUEST" -> "💰 LOAN: ";
//                 default             -> "📢 ";
//             };
//         }
//         return priority + type + ann.getTitle();
//     }

//     private String buildBody(Announcement ann) {
//         StringBuilder b = new StringBuilder();
//         b.append("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
//         b.append("              RITCO HRMS — ANNOUNCEMENT\n");
//         b.append("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n");
//         b.append("📢 ").append(ann.getTitle()).append("\n\n");
//         if (ann.getPriority()         != null) b.append("Priority : ").append(ann.getPriority()).append("\n");
//         if (ann.getAnnouncementType() != null) b.append("Type     : ").append(ann.getAnnouncementType()).append("\n");
//         b.append("Date     : ").append(LocalDateTime.now()).append("\n\n");
//         b.append("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
//         b.append("MESSAGE\n");
//         b.append("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n");
//         String content = ann.getMessage() != null ? ann.getMessage() : ann.getContent();
//         if (content != null) b.append(content).append("\n\n");
//         b.append("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
//         b.append("Log in to the HR Portal: http://localhost:5173\n\n");
//         b.append("Best regards,\nRitco HRMS Team\n");
//         b.append("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
//         return b.toString();
//     }

//     // ── Announcements queries ─────────────────────────────────────────────────

//     public List<Announcement> getLatestAnnouncements()               { return announcementRepository.findTop10ByOrderBySentAtDesc(); }
//     public List<Announcement> getImportantAnnouncements()            { return announcementRepository.findByIsImportantTrueOrderBySentAtDesc(); }
//     public List<Announcement> getAnnouncementsByType(String t)       { return announcementRepository.findByAnnouncementTypeOrderBySentAtDesc(t); }
//     public List<Announcement> getAnnouncementsByAudience(String a)   { return announcementRepository.findByTargetAudience(a); }
//     public List<Announcement> searchAnnouncements(String kw)         { return announcementRepository.searchByTitleOrContent(kw); }
//     public List<Announcement> getAnnouncementsInDateRange(LocalDateTime s, LocalDateTime e) {
//         return announcementRepository.findBySentAtBetweenOrderBySentAtDesc(s, e);
//     }

//     // ── Job postings ──────────────────────────────────────────────────────────

//     public List<Announcement> getActiveJobPostings() { return announcementRepository.findActiveJobPostings(); }

//     @Transactional
//     public Announcement createJobPosting(Announcement jp) {
//         jp.setAnnouncementType("JOB_POSTING");
//         jp.setSentAt(LocalDateTime.now());
//         jp.setCreatedAt(LocalDateTime.now());
//         jp.setUpdatedAt(LocalDateTime.now());
//         jp.setActive(true);
//         jp.setStatus("DRAFT");
//         return announcementRepository.save(jp);
//     }

//     @Transactional
//     public Announcement deactivateJobPosting(Long id) {
//         Announcement a = getAnnouncementById(id);
//         if (a != null && "JOB_POSTING".equals(a.getAnnouncementType())) {
//             a.setActive(false);
//             a.setUpdatedAt(LocalDateTime.now());
//             return announcementRepository.save(a);
//         }
//         return null;
//     }

//     // ── Meetings ──────────────────────────────────────────────────────────────

//     public List<Announcement> getUpcomingMeetings() { return announcementRepository.findUpcomingMeetings(); }

//     @Transactional
//     public Announcement createMeetingAnnouncement(Announcement m) {
//         m.setAnnouncementType("MEETING");
//         m.setSentAt(LocalDateTime.now());
//         m.setCreatedAt(LocalDateTime.now());
//         m.setUpdatedAt(LocalDateTime.now());
//         m.setStatus("DRAFT");
//         return announcementRepository.save(m);
//     }

//     // ── Messages ──────────────────────────────────────────────────────────────

//     public List<Announcement> getMessagesForUser(Long uid)          { return announcementRepository.findMessagesForUser(uid); }
//     public long getUnreadMessageCount(Long uid)                     { return announcementRepository.countUnreadMessages(uid); }
//     public List<Announcement> getConversation(String s, Long r)     { return announcementRepository.findConversation(s, r); }

//     @Transactional
//     public Announcement sendMessage(Announcement msg) {
//         msg.setAnnouncementType("MESSAGE");
//         msg.setSentAt(LocalDateTime.now());
//         msg.setCreatedAt(LocalDateTime.now());
//         msg.setUpdatedAt(LocalDateTime.now());
//         msg.setRead(false);
//         msg.setStatus("SENT");
//         return announcementRepository.save(msg);
//     }

//     @Transactional
//     public void markMessagesAsRead(Long uid) { announcementRepository.markAllMessagesAsRead(uid); }

//     // ── Loans ─────────────────────────────────────────────────────────────────

//     public List<Announcement> getAllLoanRequests()                        { return announcementRepository.findByAnnouncementTypeOrderBySentAtDesc("LOAN_REQUEST"); }
//     public List<Announcement> getLoanRequestsByEmployee(Long e)          { return announcementRepository.findLoanRequestsByEmployee(e); }
//     public List<Announcement> getLoanRequestsByStatus(String s)          { return announcementRepository.findLoanRequestsByStatus(s); }
//     public long getPendingLoanCount()                                     { return announcementRepository.countPendingLoanRequests(); }

//     @Transactional
//     public Announcement createLoanRequest(Announcement lr) {
//         lr.setAnnouncementType("LOAN_REQUEST");
//         lr.setSentAt(LocalDateTime.now());
//         lr.setCreatedAt(LocalDateTime.now());
//         lr.setUpdatedAt(LocalDateTime.now());
//         lr.setLoanStatus("PENDING");
//         lr.setStatus("SENT");
//         return announcementRepository.save(lr);
//     }

//     @Transactional
//     public Announcement approveLoanRequest(Long id, String notes, Long approvedBy) {
//         Announcement loan = getAnnouncementById(id);
//         if (loan == null || !"LOAN_REQUEST".equals(loan.getAnnouncementType())) return null;
//         loan.setLoanStatus("APPROVED");
//         loan.setLoanApprovalNotes(notes);
//         loan.setApprovedBy(approvedBy);
//         loan.setApprovedAt(LocalDateTime.now());
//         loan.setUpdatedAt(LocalDateTime.now());
//         return announcementRepository.save(loan);
//     }

//     @Transactional
//     public Announcement rejectLoanRequest(Long id, String notes, Long rejectedBy) {
//         Announcement loan = getAnnouncementById(id);
//         if (loan == null || !"LOAN_REQUEST".equals(loan.getAnnouncementType())) return null;
//         loan.setLoanStatus("REJECTED");
//         loan.setLoanApprovalNotes(notes);
//         loan.setApprovedBy(rejectedBy);
//         loan.setUpdatedAt(LocalDateTime.now());
//         return announcementRepository.save(loan);
//     }

//     // ── Statistics ────────────────────────────────────────────────────────────

//     public Map<String, Object> getStatistics() {
//         Map<String, Object> stats = new LinkedHashMap<>();
//         LocalDateTime now = LocalDateTime.now();
//         stats.put("total",        announcementRepository.count());
//         stats.put("active",       announcementRepository.countByExpiryDateAfter(now));
//         stats.put("expired",      announcementRepository.countByExpiryDateBefore(now));
//         stats.put("important",    announcementRepository.countByIsImportantTrue());
//         stats.put("jobPostings",  announcementRepository.countByAnnouncementType("JOB_POSTING"));
//         stats.put("meetings",     announcementRepository.countByAnnouncementType("MEETING"));
//         stats.put("messages",     announcementRepository.countByAnnouncementType("MESSAGE"));
//         stats.put("loans",        announcementRepository.countByAnnouncementType("LOAN_REQUEST"));
//         stats.put("pendingLoans", announcementRepository.countPendingLoanRequests());
//         return stats;
//     }

//     // ── Employee helpers ──────────────────────────────────────────────────────

//     public List<String> getAvailableRoles()    { return employeeRepository.findDistinctRoles(); }
//     public List<String> getAvailableBranches() { return employeeRepository.findDistinctBranches(); }

//     public List<Map<String, Object>> searchEmployees(String query) {
//         return employeeRepository.searchEmployees(query).stream().map(e -> {
//             Map<String, Object> m = new LinkedHashMap<>();
//             m.put("id",    e.getEmployeeId());
//             m.put("name",  (e.getFirstName() != null ? e.getFirstName() : "") + " "
//                          + (e.getLastName()  != null ? e.getLastName()  : ""));
//             m.put("email", e.getEmail());
//             m.put("role",  e.getJobTitle() != null ? e.getJobTitle() : "");
//             return m;
//         }).collect(Collectors.toList());
//     }

//     public List<Announcementtarget> getTargets(Long announcementId) {
//         return targetRepository.findByAnnouncementId(announcementId);
//     }
// }



package com.Ritco_HRMS.service;

import com.Ritco_HRMS.dto.Sendannouncementrequest;
import com.Ritco_HRMS.dto.Sendresult;
import com.Ritco_HRMS.model.Announcement;
import com.Ritco_HRMS.model.Announcementtarget;
import com.Ritco_HRMS.model.Appnotification;
import com.Ritco_HRMS.model.Employee;
import com.Ritco_HRMS.repository.AnnouncementRepository;
import com.Ritco_HRMS.repository.AnnouncementTargetRepository;
import com.Ritco_HRMS.repository.Appnotificationrepository;
import com.Ritco_HRMS.repository.EmployeeRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AnnouncementService {

    private static final Logger log = LoggerFactory.getLogger(AnnouncementService.class);

    @Autowired private AnnouncementRepository    announcementRepository;
    @Autowired private AnnouncementTargetRepository targetRepository;
    @Autowired private Appnotificationrepository notificationRepository;
    @Autowired private EmployeeRepository        employeeRepository;
    @Autowired private EmailService              emailService;

    // ── Basic CRUD ────────────────────────────────────────────────────────────

    public List<Announcement> getAllAnnouncements() {
        return announcementRepository.findAllByOrderBySentAtDesc();
    }

    public Announcement getAnnouncementById(Long id) {
        return announcementRepository.findById(id).orElse(null);
    }

    @Transactional
    public Announcement createAnnouncement(Announcement announcement) {
        LocalDateTime now = LocalDateTime.now();
        announcement.setCreatedAt(now);
        announcement.setUpdatedAt(now);
        announcement.setSentAt(now);
        if (announcement.getStatus() == null) announcement.setStatus("DRAFT");
        return announcementRepository.save(announcement);
    }

    @Transactional
    public Announcement updateAnnouncement(Long id, Announcement details) {
        Announcement existing = getAnnouncementById(id);
        if (existing == null) return null;
        existing.setTitle(details.getTitle());
        existing.setMessage(details.getMessage());
        existing.setContent(details.getContent());
        existing.setAudience(details.getAudience());
        existing.setTargetAudience(details.getTargetAudience());
        existing.setPriority(details.getPriority());
        existing.setExpiryDate(details.getExpiryDate());
        existing.setImportant(details.isImportant());
        existing.setAnnouncementType(details.getAnnouncementType());
        existing.setScheduledAt(details.getScheduledAt());
        existing.setStatus(details.getStatus() != null ? details.getStatus() : existing.getStatus());
        existing.setUpdatedAt(LocalDateTime.now());
        existing.setJobPosition(details.getJobPosition());
        existing.setJobDepartment(details.getJobDepartment());
        existing.setJobLocation(details.getJobLocation());
        existing.setJobType(details.getJobType());
        existing.setExperienceRequired(details.getExperienceRequired());
        existing.setQualifications(details.getQualifications());
        existing.setResponsibilities(details.getResponsibilities());
        existing.setSalaryRange(details.getSalaryRange());
        existing.setApplicationDeadline(details.getApplicationDeadline());
        existing.setActive(details.isActive());
        existing.setPositionsAvailable(details.getPositionsAvailable());
        existing.setMeetingDate(details.getMeetingDate());
        existing.setMeetingDuration(details.getMeetingDuration());
        existing.setMeetingLink(details.getMeetingLink());
        existing.setMeetingLocation(details.getMeetingLocation());
        existing.setMeetingType(details.getMeetingType());
        existing.setRequiresRegistration(details.isRequiresRegistration());
        existing.setMaxParticipants(details.getMaxParticipants());
        existing.setLoanAmount(details.getLoanAmount());
        existing.setLoanDuration(details.getLoanDuration());
        existing.setLoanInterestRate(details.getLoanInterestRate());
        existing.setLoanStatus(details.getLoanStatus());
        existing.setLoanReason(details.getLoanReason());
        return announcementRepository.save(existing);
    }

    @Transactional
    public void deleteAnnouncement(Long id) {
        targetRepository.deleteByAnnouncementId(id);
        notificationRepository.deleteByAnnouncementId(id);
        announcementRepository.deleteById(id);
    }

    // ── Send ──────────────────────────────────────────────────────────────────

    @Transactional
    public Sendresult createAndSend(Sendannouncementrequest req) {

        // 1. Save the announcement first
        Announcement ann = new Announcement();
        ann.setTitle(req.getTitle());
        ann.setMessage(req.getMessage());
        ann.setPriority(req.getPriority() != null ? req.getPriority().toUpperCase() : "NORMAL");
        ann.setStatus("SENT");
        ann.setAnnouncementType("GENERAL");
        ann.setActive(true);
        ann.setImportant("URGENT".equalsIgnoreCase(req.getPriority()));
        LocalDateTime now = LocalDateTime.now();
        ann.setCreatedAt(now);
        ann.setUpdatedAt(now);
        ann.setSentAt(now);
        // scheduledAt is a String in the DTO — parse safely
        ann.setScheduledAt(parseDateTime(req.getScheduledAt()));

        Announcement saved = announcementRepository.save(ann);
        log.info("Announcement saved with id={}", saved.getAnnouncementId());

        // 2. Save targets
        List<Sendannouncementrequest.TargetDto> targets =
            req.getTargets() != null ? req.getTargets() : List.of();

        for (Sendannouncementrequest.TargetDto t : targets) {
            targetRepository.save(new Announcementtarget(
                saved.getAnnouncementId(),
                t.getTargetType() != null ? t.getTargetType().toUpperCase() : "ALL",
                t.getTargetValue()
            ));
        }

        // 3. Dispatch (email failures are caught inside dispatch — won't bubble up)
        List<String> channels = (req.getChannels() != null && !req.getChannels().isEmpty())
            ? req.getChannels() : List.of("EMAIL", "IN_APP");

        return dispatch(saved, targets, channels);
    }

    @Transactional
    public Sendresult sendExisting(Long announcementId, List<String> channels) {
        Announcement ann = getAnnouncementById(announcementId);
        if (ann == null) return Sendresult.error("Announcement not found: " + announcementId);

        List<Announcementtarget> savedTargets = targetRepository.findByAnnouncementId(announcementId);
        List<Sendannouncementrequest.TargetDto> dtos = savedTargets.stream().map(t -> {
            Sendannouncementrequest.TargetDto d = new Sendannouncementrequest.TargetDto();
            d.setTargetType(t.getTargetType());
            d.setTargetValue(t.getTargetValue());
            return d;
        }).collect(Collectors.toList());

        if (dtos.isEmpty()) return Sendresult.error("No targets defined for announcement " + announcementId);

        List<String> effectiveChannels = (channels != null && !channels.isEmpty())
            ? channels : List.of("EMAIL", "IN_APP");

        return dispatch(ann, dtos, effectiveChannels);
    }

    @Transactional
    public Sendresult sendToTargets(Announcement ann,
                                    List<Sendannouncementrequest.TargetDto> targets,
                                    List<String> channels) {
        if (ann == null) return Sendresult.error("Announcement not found");
        List<String> effectiveChannels = (channels != null && !channels.isEmpty())
            ? channels : List.of("EMAIL", "IN_APP");
        return dispatch(ann, targets, effectiveChannels);
    }

    // ── Core dispatcher ───────────────────────────────────────────────────────

    private Sendresult dispatch(Announcement ann,
                                List<Sendannouncementrequest.TargetDto> targets,
                                List<String> channels) {

        // Resolve recipients
        Set<Long> seen = new LinkedHashSet<>();
        List<Employee> recipients = new ArrayList<>();
        for (Sendannouncementrequest.TargetDto t : targets) {
            for (Employee emp : resolveTarget(t)) {
                if (emp.getEmployeeId() != null && seen.add(emp.getEmployeeId())) {
                    recipients.add(emp);
                }
            }
        }

        if (recipients.isEmpty()) {
            log.warn("Announcement '{}' — no matching employees, still marking SENT", ann.getTitle());
            ann.setStatus("SENT");
            ann.setSentAt(LocalDateTime.now());
            announcementRepository.save(ann);
            return Sendresult.ok(0, 0, 0, 0);
        }

        log.info("Announcement '{}' — {} recipients", ann.getTitle(), recipients.size());

        String subject = buildSubject(ann);
        String body    = buildBody(ann);

        boolean sendEmail = channels.stream().anyMatch(c -> c.equalsIgnoreCase("EMAIL"));
        boolean sendInApp = channels.stream().anyMatch(c -> c.equalsIgnoreCase("IN_APP"));
        boolean sendSms   = channels.stream().anyMatch(c -> c.equalsIgnoreCase("SMS"));

        int emailCount = 0, notifCount = 0, smsCount = 0;

        for (Employee emp : recipients) {

            // Email — failures are caught and logged, never bubble up
            if (sendEmail && emp.getEmail() != null && !emp.getEmail().isBlank()) {
                try {
                    sendEmailAsync(emp.getEmail(), subject, body);
                    emailCount++;
                } catch (Exception e) {
                    log.error("Email dispatch failed for {}: {}", emp.getEmail(), e.getMessage());
                }
            }

            // In-app notification
            if (sendInApp && ann.getAnnouncementId() != null) {
                try {
                    boolean exists = notificationRepository
                        .findByUserIdAndAnnouncementId(emp.getEmployeeId(), ann.getAnnouncementId())
                        .isPresent();
                    if (!exists) {
                        notificationRepository.save(
                            new Appnotification(emp.getEmployeeId(), ann.getAnnouncementId()));
                        notifCount++;
                    }
                } catch (Exception e) {
                    log.error("In-app notification failed for user {}: {}",
                        emp.getEmployeeId(), e.getMessage());
                }
            }

            // SMS placeholder
            if (sendSms) {
                String phone = emp.getPhone();
                if (phone != null && !phone.isBlank()) {
                    smsCount++;
                    log.debug("SMS queued → {}", phone);
                }
            }
        }

        ann.setStatus("SENT");
        ann.setSentAt(LocalDateTime.now());
        ann.setUpdatedAt(LocalDateTime.now());
        announcementRepository.save(ann);

        log.info("Dispatched '{}': {} emails, {} in-app, {} SMS",
            ann.getTitle(), emailCount, notifCount, smsCount);

        return Sendresult.ok(recipients.size(), emailCount, notifCount, smsCount);
    }

    // ── Async email — failures logged, never thrown ───────────────────────────

    @Async
    public void sendEmailAsync(String to, String subject, String body) {
        try {
            emailService.sendEmail(to, subject, body);
            log.debug("Email sent → {}", to);
        } catch (Exception e) {
            log.error("Email failed → {}: {}", to, e.getMessage());
            // intentionally swallowed — email failure must not fail the HTTP request
        }
    }

    // ── Target resolver ───────────────────────────────────────────────────────

    private List<Employee> resolveTarget(Sendannouncementrequest.TargetDto target) {
        if (target == null || target.getTargetType() == null) {
            return employeeRepository.findAllActive();
        }
        return switch (target.getTargetType().toUpperCase()) {
            case "ALL" -> employeeRepository.findAllActive();
            case "ROLE" -> {
                if (target.getTargetValue() == null || target.getTargetValue().isBlank())
                    yield List.of();
                yield employeeRepository.findActiveByRole(target.getTargetValue());
            }
            case "BRANCH" -> {
                if (target.getTargetValue() == null || target.getTargetValue().isBlank())
                    yield List.of();
                yield employeeRepository.findActiveByBranch(target.getTargetValue());
            }
            case "USER" -> {
                if (target.getTargetValue() == null || target.getTargetValue().isBlank())
                    yield List.of();
                try {
                    Long empId = Long.parseLong(target.getTargetValue());
                    yield employeeRepository.findById(empId)
                        .filter(e -> "Active".equals(e.getStatus()))
                        .map(List::of)
                        .orElse(List.of());
                } catch (NumberFormatException e) {
                    log.warn("Invalid USER target value: {}", target.getTargetValue());
                    yield List.of();
                }
            }
            default -> {
                log.warn("Unknown targetType '{}', defaulting to ALL", target.getTargetType());
                yield employeeRepository.findAllActive();
            }
        };
    }

    // ── Safe LocalDateTime parser ─────────────────────────────────────────────

    private LocalDateTime parseDateTime(Object value) {
        if (value == null) return null;
        String s = value.toString().trim();
        if (s.isBlank() || s.equals("null")) return null;
        try {
            return LocalDateTime.parse(s);
        } catch (Exception e) {
            log.warn("Could not parse scheduledAt '{}': {}", s, e.getMessage());
            return null;
        }
    }

    // ── Email builders ────────────────────────────────────────────────────────

    private String buildSubject(Announcement ann) {
        String priority = "URGENT".equalsIgnoreCase(ann.getPriority()) ? "URGENT - " : "";
        String type = "ANNOUNCEMENT: ";
        if (ann.getAnnouncementType() != null) {
            type = switch (ann.getAnnouncementType().toUpperCase()) {
                case "MEETING"      -> "MEETING: ";
                case "JOB_POSTING"  -> "JOB OPENING: ";
                case "LOAN_REQUEST" -> "LOAN: ";
                default             -> "ANNOUNCEMENT: ";
            };
        }
        return priority + type + ann.getTitle();
    }

    private String buildBody(Announcement ann) {
        StringBuilder b = new StringBuilder();
        b.append("RITCO HRMS - ANNOUNCEMENT\n\n");
        b.append(ann.getTitle()).append("\n\n");
        if (ann.getPriority()         != null) b.append("Priority : ").append(ann.getPriority()).append("\n");
        if (ann.getAnnouncementType() != null) b.append("Type     : ").append(ann.getAnnouncementType()).append("\n");
        b.append("Date     : ").append(LocalDateTime.now()).append("\n\n");
        b.append("MESSAGE\n\n");
        String content = ann.getMessage() != null ? ann.getMessage() : ann.getContent();
        if (content != null) b.append(content).append("\n\n");
        b.append("Log in to the HR Portal: http://localhost:5173\n\n");
        b.append("Best regards,\nRitco HRMS Team\n");
        return b.toString();
    }

    // ── Announcement queries ──────────────────────────────────────────────────

    public List<Announcement> getLatestAnnouncements() {
        return announcementRepository.findTop10ByOrderBySentAtDesc();
    }

    public List<Announcement> getImportantAnnouncements() {
        return announcementRepository.findByIsImportantTrueOrderBySentAtDesc();
    }

    public List<Announcement> getAnnouncementsByType(String t) {
        return announcementRepository.findByAnnouncementTypeOrderBySentAtDesc(t);
    }

    public List<Announcement> getAnnouncementsByAudience(String a) {
        return announcementRepository.findByTargetAudience(a);
    }

    public List<Announcement> searchAnnouncements(String kw) {
        return announcementRepository.searchByTitleOrContent(kw);
    }

    public List<Announcement> getAnnouncementsInDateRange(LocalDateTime s, LocalDateTime e) {
        return announcementRepository.findBySentAtBetweenOrderBySentAtDesc(s, e);
    }

    // ── Job postings ───────────────────────────────────────────────

    public List<Announcement> getActiveJobPostings() {
        return announcementRepository.findActiveJobPostings();
    }

    @Transactional
    public Announcement createJobPosting(Announcement jp) {
        jp.setAnnouncementType("JOB_POSTING");
        jp.setSentAt(LocalDateTime.now());
        jp.setCreatedAt(LocalDateTime.now());
        jp.setUpdatedAt(LocalDateTime.now());
        jp.setActive(true);
        jp.setStatus("DRAFT");
        return announcementRepository.save(jp);
    }

    @Transactional
    public Announcement deactivateJobPosting(Long id) {
        Announcement a = getAnnouncementById(id);
        if (a != null && "JOB_POSTING".equals(a.getAnnouncementType())) {
            a.setActive(false);
            a.setUpdatedAt(LocalDateTime.now());
            return announcementRepository.save(a);
        }
        return null;
    }

    // ── Meetings ──────────────────────────────────────────────────────────────

    public List<Announcement> getUpcomingMeetings() {
        return announcementRepository.findUpcomingMeetings();
    }

    @Transactional
    public Announcement createMeetingAnnouncement(Announcement m) {
        m.setAnnouncementType("MEETING");
        m.setSentAt(LocalDateTime.now());
        m.setCreatedAt(LocalDateTime.now());
        m.setUpdatedAt(LocalDateTime.now());
        m.setStatus("DRAFT");
        return announcementRepository.save(m);
    }

    // ── Messages ──────────────────────────────────────────────────────────────

    public List<Announcement> getMessagesForUser(Long uid) {
        return announcementRepository.findMessagesForUser(uid);
    }

    public long getUnreadMessageCount(Long uid) {
        return announcementRepository.countUnreadMessages(uid);
    }

    public List<Announcement> getConversation(String s, Long r) {
        return announcementRepository.findConversation(s, r);
    }

    @Transactional
    public Announcement sendMessage(Announcement msg) {
        msg.setAnnouncementType("MESSAGE");
        msg.setSentAt(LocalDateTime.now());
        msg.setCreatedAt(LocalDateTime.now());
        msg.setUpdatedAt(LocalDateTime.now());
        msg.setRead(false);
        msg.setStatus("SENT");
        return announcementRepository.save(msg);
    }

    @Transactional
    public void markMessagesAsRead(Long uid) {
        announcementRepository.markAllMessagesAsRead(uid);
    }

    // ── Loans ─────────────────────────────────────────────────────────────────

    public List<Announcement> getAllLoanRequests() {
        return announcementRepository.findByAnnouncementTypeOrderBySentAtDesc("LOAN_REQUEST");
    }

    public List<Announcement> getLoanRequestsByEmployee(Long e) {
        return announcementRepository.findLoanRequestsByEmployee(e);
    }

    public List<Announcement> getLoanRequestsByStatus(String s) {
        return announcementRepository.findLoanRequestsByStatus(s);
    }

    public long getPendingLoanCount() {
        return announcementRepository.countPendingLoanRequests();
    }

    @Transactional
    public Announcement createLoanRequest(Announcement lr) {
        lr.setAnnouncementType("LOAN_REQUEST");
        lr.setSentAt(LocalDateTime.now());
        lr.setCreatedAt(LocalDateTime.now());
        lr.setUpdatedAt(LocalDateTime.now());
        lr.setLoanStatus("PENDING");
        lr.setStatus("SENT");
        return announcementRepository.save(lr);
    }

    @Transactional
    public Announcement approveLoanRequest(Long id, String notes, Long approvedBy) {
        Announcement loan = getAnnouncementById(id);
        if (loan == null || !"LOAN_REQUEST".equals(loan.getAnnouncementType())) return null;
        loan.setLoanStatus("APPROVED");
        loan.setLoanApprovalNotes(notes);
        loan.setApprovedBy(approvedBy);
        loan.setApprovedAt(LocalDateTime.now());
        loan.setUpdatedAt(LocalDateTime.now());
        return announcementRepository.save(loan);
    }

    @Transactional
    public Announcement rejectLoanRequest(Long id, String notes, Long rejectedBy) {
        Announcement loan = getAnnouncementById(id);
        if (loan == null || !"LOAN_REQUEST".equals(loan.getAnnouncementType())) return null;
        loan.setLoanStatus("REJECTED");
        loan.setLoanApprovalNotes(notes);
        loan.setApprovedBy(rejectedBy);
        loan.setUpdatedAt(LocalDateTime.now());
        return announcementRepository.save(loan);
    }

    // ── Statistics ────────────────────────────────────────────────────────────

    public Map<String, Object> getStatistics() {
        Map<String, Object> stats = new LinkedHashMap<>();
        LocalDateTime now = LocalDateTime.now();
        try { stats.put("total",        announcementRepository.count()); }
        catch (Exception e) { stats.put("total", 0); }
        try { stats.put("active",       announcementRepository.countByExpiryDateAfter(now)); }
        catch (Exception e) { stats.put("active", 0); }
        try { stats.put("expired",      announcementRepository.countByExpiryDateBefore(now)); }
        catch (Exception e) { stats.put("expired", 0); }
        try { stats.put("important",    announcementRepository.countByIsImportantTrue()); }
        catch (Exception e) { stats.put("important", 0); }
        try { stats.put("jobPostings",  announcementRepository.countByAnnouncementType("JOB_POSTING")); }
        catch (Exception e) { stats.put("jobPostings", 0); }
        try { stats.put("meetings",     announcementRepository.countByAnnouncementType("MEETING")); }
        catch (Exception e) { stats.put("meetings", 0); }
        try { stats.put("messages",     announcementRepository.countByAnnouncementType("MESSAGE")); }
        catch (Exception e) { stats.put("messages", 0); }
        try { stats.put("loans",        announcementRepository.countByAnnouncementType("LOAN_REQUEST")); }
        catch (Exception e) { stats.put("loans", 0); }
        try { stats.put("pendingLoans", announcementRepository.countPendingLoanRequests()); }
        catch (Exception e) { stats.put("pendingLoans", 0); }
        return stats;
    }

    // ── Employee helpers────────────────────────────────────────────────────

    public List<String> getAvailableRoles() {
        return employeeRepository.findDistinctRoles();
    }

    public List<String> getAvailableBranches() {
        return employeeRepository.findDistinctBranches();
    }

    public List<Map<String, Object>> searchEmployees(String query) {
        return employeeRepository.searchEmployees(query).stream().map(e -> {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("id",    e.getEmployeeId());
            m.put("name",  (e.getFirstName() != null ? e.getFirstName() : "") + " "
                         + (e.getLastName()  != null ? e.getLastName()  : ""));
            m.put("email", e.getEmail());
            m.put("role",  e.getJobTitle() != null ? e.getJobTitle() : "");
            return m;
        }).collect(Collectors.toList());
    }

    public List<Announcementtarget> getTargets(Long announcementId) {
        return targetRepository.findByAnnouncementId(announcementId);
    }
}