

package com.Ritco_HRMS.controller;

import com.Ritco_HRMS.dto.FaceVerificationRequest;
import com.Ritco_HRMS.dto.DepartureRequest;
import com.Ritco_HRMS.model.Attendance;
import com.Ritco_HRMS.service.AttendanceService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "*")   // widen for dev; lock down in prod
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    // ── READ ──────────────────────────────────────────────────────────────────

    @GetMapping
    public ResponseEntity<List<Attendance>> getAll() {
        return ResponseEntity.ok(attendanceService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Attendance> getById(@PathVariable Long id) {
        return ResponseEntity.ok(attendanceService.getById(id));
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<Attendance>> getByEmployeeId(@PathVariable Long employeeId) {
        return ResponseEntity.ok(attendanceService.getByEmployeeId(employeeId));
    }

    @GetMapping("/date/{date}")
    public ResponseEntity<List<Attendance>> getByDate(
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return ResponseEntity.ok(attendanceService.getByDate(date));
    }

    @GetMapping("/today/{employeeId}")
    public ResponseEntity<Map<String, Object>> getTodayAttendance(@PathVariable Long employeeId) {
        Attendance attendance = attendanceService.getTodayAttendance(employeeId);
        Map<String, Object> response = new HashMap<>();
        if (attendance == null) {
            response.put("exists", false);
        } else {
            response.put("exists", true);
            response.put("attendance", toMap(attendance));
        }
        return ResponseEntity.ok(response);
    }

    // ── WRITE ─────────────────────────────────────────────────────────────────

    @PostMapping("/mark-arrival")
    public ResponseEntity<Map<String, Object>> markArrival(
            @RequestBody FaceVerificationRequest request) {

        System.out.println("POST /api/attendance/mark-arrival – Employee: " + request.getEmployeeId());

        Attendance attendance = attendanceService.markArrival(
                request.getEmployeeId(),
                request.getPhotoData(),
                request.getLatitude(),
                request.getLongitude());

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Arrival marked successfully");
        response.put("attendance", toMap(attendance));
        response.put("faceVerified", true);
        response.put("locationVerified", true);
        response.put("status", "Present");

        return ResponseEntity.ok(response);
    }

    @PostMapping("/{id}/mark-departure")
    public ResponseEntity<Map<String, Object>> markDeparture(
            @PathVariable Long id,
            @RequestBody FaceVerificationRequest request) {

        System.out.println("POST /api/attendance/" + id + "/mark-departure");

        Attendance attendance = attendanceService.markDeparture(
                id,
                request.getPhotoData(),
                request.getLatitude(),
                request.getLongitude(),
                request.getSignatureData() != null ? request.getSignatureData() : request.getPhotoData());

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Departure marked successfully");
        response.put("attendance", toMap(attendance));

        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<Attendance> create(@RequestBody Attendance attendance) {
        return ResponseEntity.ok(attendanceService.create(attendance));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Attendance> update(@PathVariable Long id,
                                              @RequestBody Attendance details) {
        return ResponseEntity.ok(attendanceService.update(id, details));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> delete(@PathVariable Long id) {
        attendanceService.delete(id);
        Map<String, String> resp = new HashMap<>();
        resp.put("message", "Deleted successfully");
        return ResponseEntity.ok(resp);
    }

    // ── HELPER ────────────────────────────────────────────────────────────────
    // Converts the entity to a plain Map so LocalDate / LocalTime serialize
    // as simple strings (e.g. "2025-04-17", "09:05:32") instead of the
    // default Jackson array format that confuses the frontend.

    private Map<String, Object> toMap(Attendance a) {
        Map<String, Object> m = new HashMap<>();
        m.put("id",                    a.getId());
        m.put("employeeId",            a.getEmployeeId());
        m.put("firstName",             a.getFirstName());
        m.put("lastName",              a.getLastName());
        m.put("date",                  a.getDate() != null ? a.getDate().toString() : null);
        m.put("timeArrival",           a.getTimeArrival());
        m.put("endingTime",            a.getEndingTime());
        m.put("status",                a.getStatus());
        m.put("faceMatchVerified",     a.getFaceMatchVerified());
        m.put("locationVerified",      a.getLocationVerified());
        m.put("verificationConfidence",a.getVerificationConfidence());
        m.put("arrivalLatitude",       a.getArrivalLatitude());
        m.put("arrivalLongitude",      a.getArrivalLongitude());
        m.put("departureLatitude",     a.getDepartureLatitude());
        m.put("departureLongitude",    a.getDepartureLongitude());
        return m;
    }
}