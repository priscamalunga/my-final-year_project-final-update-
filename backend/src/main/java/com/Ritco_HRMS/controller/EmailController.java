

package com.Ritco_HRMS.controller;

import com.Ritco_HRMS.service.EmailService;
import com.Ritco_HRMS.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/email")
@CrossOrigin(origins = "*", allowedHeaders = "*")   // ← broaden during dev
public class EmailController {

    @Autowired
    private EmailService emailService;

    @Autowired
    private EmployeeRepository employeeRepository;

    @PostMapping("/send-attendance")
    public ResponseEntity<Map<String, Object>> sendAttendanceEmail(
            @RequestBody Map<String, Object> request) {
        try {
            String to           = (String) request.get("to");
            String employeeName = (String) request.get("employeeName");
            String subject      = (String) request.get("subject");
            String body         = (String) request.get("body");
            String action       = (String) request.get("action");

            if (to == null || to.isBlank()) {
                return ResponseEntity.badRequest().body(Map.of(
                    "success", false, "error", "Recipient email is required"));
            }
            if (subject == null || subject.isBlank()) {
                return ResponseEntity.badRequest().body(Map.of(
                    "success", false, "error", "Subject is required"));
            }
            if (body == null || body.isBlank()) {
                return ResponseEntity.badRequest().body(Map.of(
                    "success", false, "error", "Body is required"));
            }

            System.out.println("📧 Attendance email | action=" + action + " | to=" + to);
            emailService.sendEmailToEmployee(to, employeeName, subject, body);

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Email sent to " + to);
            response.put("action", action);
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body(Map.of(
                "success", false,
                "error",   "Failed to send email: " + e.getMessage()));
        }
    }

    @PostMapping("/send-all")
    public ResponseEntity<Map<String, Object>> sendToAll(
            @RequestBody Map<String, String> body) {

        String subject = body.getOrDefault("subject", "HR Announcement");
        String message = body.getOrDefault("message", "");

        if (message.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of(
                "success", false, "error", "Message cannot be empty"));
        }

        try {
            long total = employeeRepository.count();
            emailService.sendEmailToAllEmployees(subject, message);

            return ResponseEntity.ok(Map.of(
                "success", true,
                "sent",    total,   // frontend reads these
                "failed",  0,
                "total",   total,
                "message", "Emails dispatched to all employees"));

        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of(
                "success", false, "error", e.getMessage()));
        }
    }

    /** Health-check — lets you verify the route is reachable */
    @GetMapping("/ping")
    public ResponseEntity<String> ping() {
        return ResponseEntity.ok("email controller ok");
    }
}