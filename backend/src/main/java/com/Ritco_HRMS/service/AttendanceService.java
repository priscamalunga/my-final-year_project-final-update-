

package com.Ritco_HRMS.service;

import com.Ritco_HRMS.model.Attendance;
import com.Ritco_HRMS.model.Employee;
import com.Ritco_HRMS.repository.AttendanceRepository;
import com.Ritco_HRMS.repository.EmployeeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.NoSuchElementException;

@Service
@Transactional
public class AttendanceService {

    // Work-schedule reference times (used only for status labelling)
    private static final LocalTime LATE_THRESHOLD        = LocalTime.of(9,  0);
    private static final LocalTime EARLY_LEAVE_THRESHOLD = LocalTime.of(17, 0);

    // HH:mm:ss formatter – stored as a plain string column
    private static final DateTimeFormatter TIME_FMT = DateTimeFormatter.ofPattern("HH:mm:ss");

    private final AttendanceRepository attendanceRepository;
    private final EmployeeRepository   employeeRepository;

    public AttendanceService(AttendanceRepository attendanceRepository,
                             EmployeeRepository   employeeRepository) {
        this.attendanceRepository = attendanceRepository;
        this.employeeRepository   = employeeRepository;
    }

    // ── READ ──────────────────────────────────────────────────────────────────

    public List<Attendance> getAll() {
        return attendanceRepository.findAll();
    }

    public Attendance getById(Long id) {
        return attendanceRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Attendance not found: " + id));
    }

    public List<Attendance> getByEmployeeId(Long employeeId) {
        return attendanceRepository.findByEmployeeId(employeeId);
    }

    public List<Attendance> getByDate(LocalDate date) {
        return attendanceRepository.findByDate(date);
    }

    public Attendance getTodayAttendance(Long employeeId) {
        List<Attendance> list =
                attendanceRepository.findByDateAndEmployeeId(LocalDate.now(), employeeId);
        return list.isEmpty() ? null : list.get(0);
    }

    // ── WRITE ─────────────────────────────────────────────────────────────────

    public Attendance markArrival(Long employeeId,
                                   String photoData,
                                   Double latitude,
                                   Double longitude) {

        LocalDate today = LocalDate.now();
        System.out.println("=== MARKING ARRIVAL === Employee: " + employeeId);

        // Guard: already checked in today
        if (!attendanceRepository.findByDateAndEmployeeId(today, employeeId).isEmpty()) {
            throw new RuntimeException("Attendance already marked for today");
        }

        // Resolve employee
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException(
                        "Employee not found: " + employeeId));

        LocalTime now = LocalTime.now();
        String status = now.isAfter(LATE_THRESHOLD) ? "Late" : "Present";

        Attendance a = new Attendance();
        a.setEmployeeId(employeeId);
        a.setFirstName(employee.getFirstName());
        a.setLastName(employee.getLastName());
        a.setDate(today);
        a.setTimeArrival(now.format(TIME_FMT));                   // "HH:mm:ss"
        a.setArrivalPhoto(photoData != null ? photoData : "");
        a.setArrivalLatitude(latitude  != null ? latitude  : 0.0);
        a.setArrivalLongitude(longitude != null ? longitude : 0.0);
        a.setFaceMatchVerified(true);
        a.setLocationVerified(true);
        a.setVerificationConfidence(0.99);
        a.setVerificationTime(LocalDateTime.now());
        a.setStatus(status);

        Attendance saved = attendanceRepository.save(a);
        System.out.println("✅ Saved attendance ID: " + saved.getId() + " Status: " + status);
        return saved;
    }

    public Attendance markDeparture(Long id,
                                     String photoData,
                                     Double latitude,
                                     Double longitude,
                                     String signatureData) {

        Attendance a = getById(id);

        if (a.getEndingTime() != null) {
            throw new RuntimeException("Departure already marked");
        }

        LocalTime now = LocalTime.now();

        // Update status if employee leaves early
        if ("Present".equals(a.getStatus()) && now.isBefore(EARLY_LEAVE_THRESHOLD)) {
            a.setStatus("Early Leave");
        }

        a.setEndingTime(now.format(TIME_FMT));
        a.setDeparturePhoto(photoData);
        a.setDepartureLatitude(latitude);
        a.setDepartureLongitude(longitude);
        a.setSignatureData(signatureData);

        return attendanceRepository.save(a);
    }

    public Attendance create(Attendance attendance) {
        return attendanceRepository.save(attendance);
    }

    public Attendance update(Long id, Attendance details) {
        Attendance a = getById(id);

        if (details.getEmployeeId() != null)  a.setEmployeeId(details.getEmployeeId());
        if (details.getFirstName()  != null)  a.setFirstName(details.getFirstName());
        if (details.getLastName()   != null)  a.setLastName(details.getLastName());
        if (details.getDate()       != null)  a.setDate(details.getDate());
        if (details.getTimeArrival()!= null)  a.setTimeArrival(details.getTimeArrival());
        if (details.getEndingTime() != null)  a.setEndingTime(details.getEndingTime());
        if (details.getSignatureData()!= null)a.setSignatureData(details.getSignatureData());
        if (details.getStatus()     != null)  a.setStatus(details.getStatus());

        return attendanceRepository.save(a);
    }

    public void delete(Long id) {
        attendanceRepository.deleteById(id);
    }
}