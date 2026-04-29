

// src/main/java/com/Ritco_HRMS/controller/LeaveController.java
package com.Ritco_HRMS.controller;

import com.Ritco_HRMS.model.Leave;
import com.Ritco_HRMS.service.LeaveService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/leaves")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:8081",
    "http://localhost:3000"
})
public class LeaveController {

    @Autowired
    private LeaveService leaveService;

    @GetMapping
    public List<Leave> getAll() {
        return leaveService.getAllLeaves();
    }

    @GetMapping("/pending")
    public List<Leave> getPending() {
        return leaveService.getPendingLeaves();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Leave> getById(@PathVariable Long id) {
        Leave leave = leaveService.getLeaveById(id);
        return leave != null ? ResponseEntity.ok(leave) : ResponseEntity.notFound().build();
    }

    /**
     * Create leave — status defaults to "Pending".
     * Visible to HR immediately via GET /api/leaves.
     */
    @PostMapping
    public ResponseEntity<Leave> create(@RequestBody Leave leave) {
        Leave created = leaveService.createLeave(leave);
        return ResponseEntity.ok(created);
    }

    /**
     * Approve — sends email to the employee automatically.
     */
    @PutMapping("/{id}/approve")
    public ResponseEntity<?> approve(
            @PathVariable Long id,
            @RequestParam(required = false, defaultValue = "HR Team") String approver,
            @RequestParam(required = false) String comments) {
        Leave updated = leaveService.approveLeave(id, approver, comments);
        if (updated == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(Map.of(
            "success", true,
            "message", "Leave approved. Email sent to employee.",
            "leave",   updated
        ));
    }

    /**
     * Reject — sends email to the employee automatically.
     */
    @PutMapping("/{id}/reject")
    public ResponseEntity<?> reject(
            @PathVariable Long id,
            @RequestParam(required = false, defaultValue = "HR Team") String approver,
            @RequestParam(required = false) String comments) {
        Leave updated = leaveService.rejectLeave(id, approver, comments);
        if (updated == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(Map.of(
            "success", true,
            "message", "Leave rejected. Email sent to employee.",
            "leave",   updated
        ));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        leaveService.deleteLeave(id);
        return ResponseEntity.noContent().build();
    }
}