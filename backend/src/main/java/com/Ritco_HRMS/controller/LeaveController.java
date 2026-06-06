

// // src/main/java/com/Ritco_HRMS/controller/LeaveController.java
// package com.Ritco_HRMS.controller;

// import com.Ritco_HRMS.model.Leave;
// import com.Ritco_HRMS.service.LeaveService;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;
// import java.util.Map;

// @RestController
// @RequestMapping("/api/leaves")
// @CrossOrigin(origins = {
//     "http://localhost:5173",
//     "http://localhost:5174",
//     "http://localhost:8081",
//     "http://localhost:3000"
// })
// public class LeaveController {

//     @Autowired
//     private LeaveService leaveService;

//     @GetMapping
//     public List<Leave> getAll() {
//         return leaveService.getAllLeaves();
//     }

//     @GetMapping("/pending")
//     public List<Leave> getPending() {
//         return leaveService.getPendingLeaves();
//     }

//     @GetMapping("/{id}")
//     public ResponseEntity<Leave> getById(@PathVariable Long id) {
//         Leave leave = leaveService.getLeaveById(id);
//         return leave != null ? ResponseEntity.ok(leave) : ResponseEntity.notFound().build();
//     }

//     /**
//      * Create leave — status defaults to "Pending".
//      * Visible to HR immediately via GET /api/leaves.
//      */
//     @PostMapping
//     public ResponseEntity<Leave> create(@RequestBody Leave leave) {
//         Leave created = leaveService.createLeave(leave);
//         return ResponseEntity.ok(created);
//     }

//     /**
//      * Approve — sends email to the employee automatically.
//      */
//     @PutMapping("/{id}/approve")
//     public ResponseEntity<?> approve(
//             @PathVariable Long id,
//             @RequestParam(required = false, defaultValue = "HR Team") String approver,
//             @RequestParam(required = false) String comments) {
//         Leave updated = leaveService.approveLeave(id, approver, comments);
//         if (updated == null) return ResponseEntity.notFound().build();
//         return ResponseEntity.ok(Map.of(
//             "success", true,
//             "message", "Leave approved. Email sent to employee.",
//             "leave",   updated
//         ));
//     }

//     /**
//      * Reject — sends email to the employee automatically.
//      */
//     @PutMapping("/{id}/reject")
//     public ResponseEntity<?> reject(
//             @PathVariable Long id,
//             @RequestParam(required = false, defaultValue = "HR Team") String approver,
//             @RequestParam(required = false) String comments) {
//         Leave updated = leaveService.rejectLeave(id, approver, comments);
//         if (updated == null) return ResponseEntity.notFound().build();
//         return ResponseEntity.ok(Map.of(
//             "success", true,
//             "message", "Leave rejected. Email sent to employee.",
//             "leave",   updated
//         ));
//     }

//     @DeleteMapping("/{id}")
//     public ResponseEntity<Void> delete(@PathVariable Long id) {
//         leaveService.deleteLeave(id);
//         return ResponseEntity.noContent().build();
//     }
// }

// src/main/java/com/Ritco_HRMS/controller/LeaveController.java
package com.Ritco_HRMS.controller;

import com.Ritco_HRMS.model.Leave;
import com.Ritco_HRMS.service.LeaveService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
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

    // ==================== BASIC ENDPOINTS ====================
    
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
    
    // ==================== PAGINATED ENDPOINTS ====================
    
    @GetMapping("/paginated")
    public ResponseEntity<Map<String, Object>> getPaginatedLeaves(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        
        String sortField = (sortBy != null && !sortBy.isEmpty()) ? sortBy : "appliedOn";
        Sort sort = sortDir.equalsIgnoreCase("asc") ? Sort.by(sortField).ascending() : Sort.by(sortField).descending();
        Pageable pageable = PageRequest.of(page, size, sort);
        
        Page<Leave> leavePage;
        
        if (status != null && !status.isEmpty() && !status.equals("all")) {
            if (search != null && !search.isEmpty()) {
                leavePage = leaveService.getLeavesByStatusAndSearch(status, search, pageable);
            } else {
                leavePage = leaveService.getLeavesByStatus(status, pageable);
            }
        } else {
            if (search != null && !search.isEmpty()) {
                leavePage = leaveService.searchLeaves(search, pageable);
            } else {
                leavePage = leaveService.getAllLeaves(pageable);
            }
        }
        
        Map<String, Object> response = new HashMap<>();
        response.put("content", leavePage.getContent());
        response.put("currentPage", leavePage.getNumber());
        response.put("totalItems", leavePage.getTotalElements());
        response.put("totalPages", leavePage.getTotalPages());
        response.put("pageSize", leavePage.getSize());
        response.put("hasNext", leavePage.hasNext());
        response.put("hasPrevious", leavePage.hasPrevious());
        
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/employee/{employeeId}/paginated")
    public ResponseEntity<Map<String, Object>> getEmployeeLeavesPaginated(
            @PathVariable String employeeId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String status) {
        
        Pageable pageable = PageRequest.of(page, size, Sort.by("appliedOn").descending());
        Page<Leave> leavePage;
        
        if (status != null && !status.isEmpty() && !status.equals("all")) {
            leavePage = leaveService.getLeavesByEmployeeIdAndStatus(employeeId, status, pageable);
        } else {
            leavePage = leaveService.getLeavesByEmployeeId(employeeId, pageable);
        }
        
        Map<String, Object> response = new HashMap<>();
        response.put("content", leavePage.getContent());
        response.put("currentPage", leavePage.getNumber());
        response.put("totalItems", leavePage.getTotalElements());
        response.put("totalPages", leavePage.getTotalPages());
        response.put("pageSize", leavePage.getSize());
        
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Long>> getLeaveStats() {
        Map<String, Long> stats = new HashMap<>();
        stats.put("pending", leaveService.countByStatus("Pending"));
        stats.put("approved", leaveService.countByStatus("Approved"));
        stats.put("rejected", leaveService.countByStatus("Rejected"));
        stats.put("total", leaveService.countTotal());
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/employee/{employeeId}/stats")
    public ResponseEntity<Map<String, Object>> getEmployeeLeaveStats(@PathVariable String employeeId) {
        Map<String, Object> stats = new HashMap<>();
        stats.put("pending", leaveService.countByEmployeeIdAndStatus(employeeId, "Pending"));
        stats.put("approved", leaveService.countByEmployeeIdAndStatus(employeeId, "Approved"));
        stats.put("rejected", leaveService.countByEmployeeIdAndStatus(employeeId, "Rejected"));
        stats.put("usedAnnualDays", leaveService.getUsedAnnualLeaveDays(employeeId));
        stats.put("remainingAnnualBalance", leaveService.getRemainingAnnualLeaveBalance(employeeId));
        return ResponseEntity.ok(stats);
    }
    
    @PostMapping
    public ResponseEntity<Leave> create(@RequestBody Leave leave) {
        Leave created = leaveService.createLeave(leave);
        return ResponseEntity.ok(created);
    }
    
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
            "leave", updated
        ));
    }
    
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
            "leave", updated
        ));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        leaveService.deleteLeave(id);
        return ResponseEntity.noContent().build();
    }
}