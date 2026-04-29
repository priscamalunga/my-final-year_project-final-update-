
// package com.Ritco_HRMS.controller;

// import com.Ritco_HRMS.dto.Sendannouncementrequest;
// import com.Ritco_HRMS.dto.Sendresult;
// import com.Ritco_HRMS.model.Announcement;
// import com.Ritco_HRMS.model.AnnouncementReply;
// import com.Ritco_HRMS.model.Announcementtarget;
// import com.Ritco_HRMS.repository.AnnouncementReplyRepository;
// import com.Ritco_HRMS.service.AnnouncementService;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;
// import java.util.Map;

// @RestController
// @RequestMapping("/api/announcements")
// @CrossOrigin(origins = "*", allowedHeaders = "*")
// public class AnnouncementController {

//     @Autowired private AnnouncementService announcementService;
//     @Autowired private AnnouncementReplyRepository replyRepository;

//     // ── Basic CRUD ────────────────────────────────────────────────────────────

//     @GetMapping
//     public ResponseEntity<List<Announcement>> getAll() {
//         return ResponseEntity.ok(announcementService.getAllAnnouncements());
//     }

//     @GetMapping("/{id}")
//     public ResponseEntity<Announcement> getById(@PathVariable Long id) {
//         Announcement a = announcementService.getAnnouncementById(id);
//         return a != null ? ResponseEntity.ok(a) : ResponseEntity.notFound().build();
//     }

//     @PostMapping
//     public ResponseEntity<Announcement> create(@RequestBody Announcement announcement) {
//         return ResponseEntity.ok(announcementService.createAnnouncement(announcement));
//     }

//     @PutMapping("/{id}")
//     public ResponseEntity<Announcement> update(@PathVariable Long id, @RequestBody Announcement details) {
//         Announcement updated = announcementService.updateAnnouncement(id, details);
//         return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
//     }

//     @DeleteMapping("/{id}")
//     public ResponseEntity<Void> delete(@PathVariable Long id) {
//         announcementService.deleteAnnouncement(id);
//         return ResponseEntity.noContent().build();
//     }

//     // ── Send ──────────────────────────────────────────────────────────────────

//     @PostMapping("/send")
//     public ResponseEntity<?> createAndSend(@RequestBody Sendannouncementrequest req) {
//         try {
//             if (req.getTitle() == null || req.getTitle().isBlank())
//                 return ResponseEntity.badRequest().body(Map.of("error", "Title is required"));
//             if (req.getMessage() == null || req.getMessage().isBlank())
//                 return ResponseEntity.badRequest().body(Map.of("error", "Message is required"));
//             if (req.getTargets() == null || req.getTargets().isEmpty())
//                 return ResponseEntity.badRequest().body(Map.of("error", "At least one target is required"));

//             Sendresult result = announcementService.createAndSend(req);
//             return ResponseEntity.ok(result);
//         } catch (Exception e) {
//             return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
//         }
//     }

//     @PostMapping("/{id}/send")
//     public ResponseEntity<?> sendExisting(@PathVariable Long id,
//                                           @RequestBody(required = false) Map<String, List<String>> body) {
//         List<String> channels = body != null ? body.get("channels") : null;
//         Sendresult result = announcementService.sendExisting(id, channels);
//         return ResponseEntity.ok(result);
//     }

//     // ── Queries ───────────────────────────────────────────────────────────────

//     @GetMapping("/latest")
//     public ResponseEntity<List<Announcement>> latest() {
//         return ResponseEntity.ok(announcementService.getLatestAnnouncements());
//     }

//     @GetMapping("/important")
//     public ResponseEntity<List<Announcement>> important() {
//         return ResponseEntity.ok(announcementService.getImportantAnnouncements());
//     }

//     @GetMapping("/type/{type}")
//     public ResponseEntity<List<Announcement>> byType(@PathVariable String type) {
//         return ResponseEntity.ok(announcementService.getAnnouncementsByType(type));
//     }

//     @GetMapping("/search")
//     public ResponseEntity<List<Announcement>> search(@RequestParam String keyword) {
//         return ResponseEntity.ok(announcementService.searchAnnouncements(keyword));
//     }

//     @GetMapping("/statistics")
//     public ResponseEntity<Map<String, Object>> statistics() {
//         return ResponseEntity.ok(announcementService.getStatistics());
//     }

//     // ── Job postings ──────────────────────────────────────────────────────────

//     @GetMapping("/jobs/active")
//     public ResponseEntity<List<Announcement>> activeJobs() {
//         return ResponseEntity.ok(announcementService.getActiveJobPostings());
//     }

//     @PostMapping("/jobs")
//     public ResponseEntity<Announcement> createJob(@RequestBody Announcement jobPosting) {
//         return ResponseEntity.ok(announcementService.createJobPosting(jobPosting));
//     }

//     @PatchMapping("/jobs/{id}/deactivate")
//     public ResponseEntity<Announcement> deactivateJob(@PathVariable Long id) {
//         Announcement a = announcementService.deactivateJobPosting(id);
//         return a != null ? ResponseEntity.ok(a) : ResponseEntity.notFound().build();
//     }

//     // ── Meetings ──────────────────────────────────────────────────────────────

//     @GetMapping("/meetings/upcoming")
//     public ResponseEntity<List<Announcement>> upcomingMeetings() {
//         return ResponseEntity.ok(announcementService.getUpcomingMeetings());
//     }

//     @PostMapping("/meetings")
//     public ResponseEntity<Announcement> createMeeting(@RequestBody Announcement meeting) {
//         return ResponseEntity.ok(announcementService.createMeetingAnnouncement(meeting));
//     }

//     // ── Messages ──────────────────────────────────────────────────────────────

//     @GetMapping("/messages/user/{userId}")
//     public ResponseEntity<List<Announcement>> messagesForUser(@PathVariable Long userId) {
//         return ResponseEntity.ok(announcementService.getMessagesForUser(userId));
//     }

//     @GetMapping("/messages/unread/{userId}")
//     public ResponseEntity<Map<String, Long>> unreadCount(@PathVariable Long userId) {
//         return ResponseEntity.ok(Map.of("count", announcementService.getUnreadMessageCount(userId)));
//     }

//     @PostMapping("/messages")
//     public ResponseEntity<Announcement> sendMessage(@RequestBody Announcement message) {
//         return ResponseEntity.ok(announcementService.sendMessage(message));
//     }

//     @PutMapping("/messages/read/{userId}")
//     public ResponseEntity<Void> markRead(@PathVariable Long userId) {
//         announcementService.markMessagesAsRead(userId);
//         return ResponseEntity.ok().build();
//     }

//     // ── Loans ─────────────────────────────────────────────────────────────────

//     @GetMapping("/loans")
//     public ResponseEntity<List<Announcement>> allLoans() {
//         return ResponseEntity.ok(announcementService.getAllLoanRequests());
//     }

//     @GetMapping("/loans/employee/{employeeId}")
//     public ResponseEntity<List<Announcement>> loansByEmployee(@PathVariable Long employeeId) {
//         return ResponseEntity.ok(announcementService.getLoanRequestsByEmployee(employeeId));
//     }

//     @PostMapping("/loans")
//     public ResponseEntity<Announcement> createLoan(@RequestBody Announcement loanRequest) {
//         return ResponseEntity.ok(announcementService.createLoanRequest(loanRequest));
//     }

//     @PatchMapping("/loans/{id}/approve")
//     public ResponseEntity<Announcement> approveLoan(@PathVariable Long id,
//                                                      @RequestParam String notes,
//                                                      @RequestParam Long approvedBy) {
//         Announcement a = announcementService.approveLoanRequest(id, notes, approvedBy);
//         return a != null ? ResponseEntity.ok(a) : ResponseEntity.notFound().build();
//     }

//     @PatchMapping("/loans/{id}/reject")
//     public ResponseEntity<Announcement> rejectLoan(@PathVariable Long id,
//                                                     @RequestParam String notes,
//                                                     @RequestParam Long rejectedBy) {
//         Announcement a = announcementService.rejectLoanRequest(id, notes, rejectedBy);
//         return a != null ? ResponseEntity.ok(a) : ResponseEntity.notFound().build();
//     }

//     // ── Targets & employee search ─────────────────────────────────────────────

//     @GetMapping("/{id}/targets")
//     public ResponseEntity<List<Announcementtarget>> targets(@PathVariable Long id) {
//         return ResponseEntity.ok(announcementService.getTargets(id));
//     }

//     @GetMapping("/targets/roles")
//     public ResponseEntity<List<String>> roles() {
//         return ResponseEntity.ok(announcementService.getAvailableRoles());
//     }

//     @GetMapping("/targets/branches")
//     public ResponseEntity<List<String>> branches() {
//         return ResponseEntity.ok(announcementService.getAvailableBranches());
//     }

//     @GetMapping("/targets/employees/search")
//     public ResponseEntity<List<Map<String, Object>>> searchEmployees(@RequestParam String query) {
//         return ResponseEntity.ok(announcementService.searchEmployees(query));
//     }
// }


package com.Ritco_HRMS.controller;

import com.Ritco_HRMS.dto.Sendannouncementrequest;
import com.Ritco_HRMS.dto.Sendresult;
import com.Ritco_HRMS.model.Announcement;
import com.Ritco_HRMS.model.Announcementtarget;
import com.Ritco_HRMS.repository.AnnouncementReplyRepository;
import com.Ritco_HRMS.service.AnnouncementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/announcements")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class AnnouncementController {

    @Autowired private AnnouncementService announcementService;
    @Autowired private AnnouncementReplyRepository replyRepository;

    // ── Basic CRUD ────────────────────────────────────────────────────────────

    @GetMapping
    public ResponseEntity<List<Announcement>> getAll() {
        return ResponseEntity.ok(announcementService.getAllAnnouncements());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Announcement> getById(@PathVariable Long id) {
        Announcement a = announcementService.getAnnouncementById(id);
        return a != null ? ResponseEntity.ok(a) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<Announcement> create(@RequestBody Announcement announcement) {
        return ResponseEntity.ok(announcementService.createAnnouncement(announcement));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Announcement> update(@PathVariable Long id,
                                               @RequestBody Announcement details) {
        Announcement updated = announcementService.updateAnnouncement(id, details);
        return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        announcementService.deleteAnnouncement(id);
        return ResponseEntity.noContent().build();
    }

    // ── Send ──────────────────────────────────────────────────────────────────

    @PostMapping("/send")
    public ResponseEntity<?> createAndSend(@RequestBody Sendannouncementrequest req) {

        // ── Debug logging (safe to leave in — prints to Spring terminal) ──────
        System.out.println("=== POST /api/announcements/send ===");
        System.out.println("  title:    " + req.getTitle());
        System.out.println("  message:  " + req.getMessage());
        System.out.println("  priority: " + req.getPriority());
        System.out.println("  targets:  " + req.getTargets());
        System.out.println("  channels: " + req.getChannels());
        System.out.println("  scheduled:" + req.getScheduledAt());

        // ── Validation ────────────────────────────────────────────────────────
        if (req.getTitle() == null || req.getTitle().isBlank())
            return ResponseEntity.badRequest().body(Map.of("error", "Title is required"));
        if (req.getMessage() == null || req.getMessage().isBlank())
            return ResponseEntity.badRequest().body(Map.of("error", "Message is required"));
        if (req.getTargets() == null || req.getTargets().isEmpty())
            return ResponseEntity.badRequest().body(Map.of("error", "At least one target is required"));

        // ── Execute ───────────────────────────────────────────────────────────
        try {
            Sendresult result = announcementService.createAndSend(req);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            // Log the full stack trace in the Spring terminal
            System.err.println("=== ERROR in createAndSend ===");
            e.printStackTrace();
            // Return 500 (not 400) with the real error message so frontend can show it
            return ResponseEntity.status(500).body(Map.of(
                "error", e.getMessage() != null ? e.getMessage() : "Internal server error",
                "cause", e.getClass().getSimpleName()
            ));
        }
    }

    @PostMapping("/{id}/send")
    public ResponseEntity<?> sendExisting(@PathVariable Long id,
                                          @RequestBody(required = false) Map<String, List<String>> body) {
        try {
            List<String> channels = body != null ? body.get("channels") : null;
            Sendresult result = announcementService.sendExisting(id, channels);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body(Map.of(
                "error", e.getMessage() != null ? e.getMessage() : "Internal server error",
                "cause", e.getClass().getSimpleName()
            ));
        }
    }

    // ── Queries ───────────────────────────────────────────────────────────────

    @GetMapping("/latest")
    public ResponseEntity<List<Announcement>> latest() {
        return ResponseEntity.ok(announcementService.getLatestAnnouncements());
    }

    @GetMapping("/important")
    public ResponseEntity<List<Announcement>> important() {
        return ResponseEntity.ok(announcementService.getImportantAnnouncements());
    }

    @GetMapping("/type/{type}")
    public ResponseEntity<List<Announcement>> byType(@PathVariable String type) {
        return ResponseEntity.ok(announcementService.getAnnouncementsByType(type));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Announcement>> search(@RequestParam String keyword) {
        return ResponseEntity.ok(announcementService.searchAnnouncements(keyword));
    }

    @GetMapping("/statistics")
    public ResponseEntity<Map<String, Object>> statistics() {
        try {
            return ResponseEntity.ok(announcementService.getStatistics());
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).build();
        }
    }

    // ── Job postings ──────────────────────────────────────────────────────────

    @GetMapping("/jobs/active")
    public ResponseEntity<List<Announcement>> activeJobs() {
        return ResponseEntity.ok(announcementService.getActiveJobPostings());
    }

    @PostMapping("/jobs")
    public ResponseEntity<Announcement> createJob(@RequestBody Announcement jobPosting) {
        return ResponseEntity.ok(announcementService.createJobPosting(jobPosting));
    }

    @PatchMapping("/jobs/{id}/deactivate")
    public ResponseEntity<Announcement> deactivateJob(@PathVariable Long id) {
        Announcement a = announcementService.deactivateJobPosting(id);
        return a != null ? ResponseEntity.ok(a) : ResponseEntity.notFound().build();
    }

    // ── Meetings ──────────────────────────────────────────────────────────────

    @GetMapping("/meetings/upcoming")
    public ResponseEntity<List<Announcement>> upcomingMeetings() {
        return ResponseEntity.ok(announcementService.getUpcomingMeetings());
    }

    @PostMapping("/meetings")
    public ResponseEntity<Announcement> createMeeting(@RequestBody Announcement meeting) {
        return ResponseEntity.ok(announcementService.createMeetingAnnouncement(meeting));
    }

    // ── Messages ──────────────────────────────────────────────────────────────

    @GetMapping("/messages/user/{userId}")
    public ResponseEntity<List<Announcement>> messagesForUser(@PathVariable Long userId) {
        return ResponseEntity.ok(announcementService.getMessagesForUser(userId));
    }

    @GetMapping("/messages/unread/{userId}")
    public ResponseEntity<Map<String, Long>> unreadCount(@PathVariable Long userId) {
        return ResponseEntity.ok(Map.of("count", announcementService.getUnreadMessageCount(userId)));
    }

    @PostMapping("/messages")
    public ResponseEntity<Announcement> sendMessage(@RequestBody Announcement message) {
        return ResponseEntity.ok(announcementService.sendMessage(message));
    }

    @PutMapping("/messages/read/{userId}")
    public ResponseEntity<Void> markRead(@PathVariable Long userId) {
        announcementService.markMessagesAsRead(userId);
        return ResponseEntity.ok().build();
    }

    // ── Loans ─────────────────────────────────────────────────────────────────

    @GetMapping("/loans")
    public ResponseEntity<List<Announcement>> allLoans() {
        return ResponseEntity.ok(announcementService.getAllLoanRequests());
    }

    @GetMapping("/loans/employee/{employeeId}")
    public ResponseEntity<List<Announcement>> loansByEmployee(@PathVariable Long employeeId) {
        return ResponseEntity.ok(announcementService.getLoanRequestsByEmployee(employeeId));
    }

    @PostMapping("/loans")
    public ResponseEntity<Announcement> createLoan(@RequestBody Announcement loanRequest) {
        return ResponseEntity.ok(announcementService.createLoanRequest(loanRequest));
    }

    @PatchMapping("/loans/{id}/approve")
    public ResponseEntity<Announcement> approveLoan(@PathVariable Long id,
                                                    @RequestParam String notes,
                                                    @RequestParam Long approvedBy) {
        Announcement a = announcementService.approveLoanRequest(id, notes, approvedBy);
        return a != null ? ResponseEntity.ok(a) : ResponseEntity.notFound().build();
    }

    @PatchMapping("/loans/{id}/reject")
    public ResponseEntity<Announcement> rejectLoan(@PathVariable Long id,
                                                   @RequestParam String notes,
                                                   @RequestParam Long rejectedBy) {
        Announcement a = announcementService.rejectLoanRequest(id, notes, rejectedBy);
        return a != null ? ResponseEntity.ok(a) : ResponseEntity.notFound().build();
    }

    // ── Targets & employee search ─────────────────────────────────────────────

    @GetMapping("/{id}/targets")
    public ResponseEntity<List<Announcementtarget>> targets(@PathVariable Long id) {
        return ResponseEntity.ok(announcementService.getTargets(id));
    }

    @GetMapping("/targets/roles")
    public ResponseEntity<List<String>> roles() {
        return ResponseEntity.ok(announcementService.getAvailableRoles());
    }

    @GetMapping("/targets/branches")
    public ResponseEntity<List<String>> branches() {
        return ResponseEntity.ok(announcementService.getAvailableBranches());
    }

    @GetMapping("/targets/employees/search")
    public ResponseEntity<List<Map<String, Object>>> searchEmployees(@RequestParam String query) {
        return ResponseEntity.ok(announcementService.searchEmployees(query));
    }
}