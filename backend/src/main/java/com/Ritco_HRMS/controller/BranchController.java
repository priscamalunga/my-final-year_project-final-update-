

// // package com.Ritco_HRMS.controller;

// // import com.Ritco_HRMS.dto.BranchWithDetailsDTO;
// // import com.Ritco_HRMS.dto.EmployeeDTO;
// // import com.Ritco_HRMS.dto.VehicleDTO;
// // import com.Ritco_HRMS.model.Branch;
// // import com.Ritco_HRMS.service.BranchService;
// // import org.springframework.beans.factory.annotation.Autowired;
// // import org.springframework.http.ResponseEntity;
// // import org.springframework.web.bind.annotation.*;

// // import java.util.List;

// // @RestController
// // @RequestMapping("/api/branches")
// // @CrossOrigin(origins = "*")
// // public class BranchController {

// //     @Autowired
// //     private BranchService branchService;

// //     // ── READ ──────────────────────────────────────────────────────────────────

// //     /**
// //      * GET /api/branches
// //      * Returns all branches as BranchWithDetailsDTO (includes branchCode).
// //      */
// //     @GetMapping
// //     public ResponseEntity<List<BranchWithDetailsDTO>> getAllBranches() {
// //         return ResponseEntity.ok(branchService.getAllBranchesWithDetails());
// //     }

// //     /**
// //      * GET /api/branches/{id}
// //      * Returns a single branch summary (same DTO for consistency).
// //      */
// //     @GetMapping("/{id}")
// //     public ResponseEntity<BranchWithDetailsDTO> getBranchById(@PathVariable Long id) {
// //         BranchWithDetailsDTO details = branchService.getBranchDetails(id);
// //         return details != null ? ResponseEntity.ok(details) : ResponseEntity.notFound().build();
// //     }

// //     /**
// //      * GET /api/branches/{id}/details
// //      * Returns a branch with its full employee and vehicle lists.
// //      */
// //     @GetMapping("/{id}/details")
// //     public ResponseEntity<BranchWithDetailsDTO> getBranchDetails(@PathVariable Long id) {
// //         return ResponseEntity.ok(branchService.getBranchDetails(id));
// //     }

// //     /**
// //      * GET /api/branches/search?q=keyword
// //      * Searches by branch name, location, or manager.
// //      */
// //     @GetMapping("/search")
// //     public ResponseEntity<List<Branch>> searchBranches(@RequestParam String q) {
// //         return ResponseEntity.ok(branchService.searchBranches(q));
// //     }

// //     // ── AVAILABLE RESOURCES ───────────────────────────────────────────────────

// //     @GetMapping("/available/employees")
// //     public ResponseEntity<List<EmployeeDTO>> getAvailableEmployees() {
// //         return ResponseEntity.ok(branchService.getAvailableEmployees());
// //     }

// //     @GetMapping("/available/vehicles")
// //     public ResponseEntity<List<VehicleDTO>> getAvailableVehicles() {
// //         return ResponseEntity.ok(branchService.getAvailableVehicles());
// //     }

// //     // ── WRITE ─────────────────────────────────────────────────────────────────

// //     /**
// //      * POST /api/branches
// //      * Creates a branch. branchCode is auto-resolved from branchName on the service layer.
// //      */
// //     @PostMapping
// //     public ResponseEntity<Branch> createBranch(@RequestBody Branch branch) {
// //         return ResponseEntity.ok(branchService.createBranch(branch));
// //     }

// //     /**
// //      * PUT /api/branches/{id}
// //      * Updates a branch. branchCode is re-resolved if branchName changes.
// //      */
// //     @PutMapping("/{id}")
// //     public ResponseEntity<Branch> updateBranch(@PathVariable Long id,
// //                                                 @RequestBody Branch branchDetails) {
// //         Branch updated = branchService.updateBranch(id, branchDetails);
// //         return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
// //     }

// //     @DeleteMapping("/{id}")
// //     public ResponseEntity<Void> deleteBranch(@PathVariable Long id) {
// //         branchService.deleteBranch(id);
// //         return ResponseEntity.noContent().build();
// //     }

// //     // ── ASSIGNMENTS ───────────────────────────────────────────────────────────

// //     @PostMapping("/{branchId}/assign-employee/{employeeId}")
// //     public ResponseEntity<String> assignEmployee(@PathVariable Long branchId,
// //                                                   @PathVariable Long employeeId) {
// //         return ResponseEntity.ok(branchService.assignEmployeeToBranch(branchId, employeeId));
// //     }

// //     @PostMapping("/{branchId}/assign-vehicle/{vehicleId}")
// //     public ResponseEntity<String> assignVehicle(@PathVariable Long branchId,
// //                                                  @PathVariable Long vehicleId) {
// //         return ResponseEntity.ok(branchService.assignVehicleToBranch(branchId, vehicleId));
// //     }

// //     @DeleteMapping("/{branchId}/unassign-employee/{employeeId}")
// //     public ResponseEntity<String> unassignEmployee(@PathVariable Long branchId,
// //                                                     @PathVariable Long employeeId) {
// //         return ResponseEntity.ok(branchService.unassignEmployeeFromBranch(branchId, employeeId));
// //     }

// //     @DeleteMapping("/{branchId}/unassign-vehicle/{vehicleId}")
// //     public ResponseEntity<String> unassignVehicle(@PathVariable Long branchId,
// //                                                    @PathVariable Long vehicleId) {
// //         return ResponseEntity.ok(branchService.unassignVehicleFromBranch(branchId, vehicleId));
// //     }
// // }



// package com.Ritco_HRMS.controller;

// import com.Ritco_HRMS.dto.BranchWithDetailsDTO;
// import com.Ritco_HRMS.dto.EmployeeDTO;
// import com.Ritco_HRMS.dto.VehicleDTO;
// import com.Ritco_HRMS.model.Branch;
// import com.Ritco_HRMS.service.BranchService;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;

// @RestController
// @RequestMapping("/api/branches")
// @CrossOrigin(origins = "*")
// public class BranchController {

//     @Autowired
//     private BranchService branchService;

//     @GetMapping
//     @PreAuthorize("permitAll()")
//     public ResponseEntity<List<BranchWithDetailsDTO>> getAllBranches() {
//         return ResponseEntity.ok(branchService.getAllBranchesWithDetails());
//     }

//     @GetMapping("/{id}")
//     @PreAuthorize("permitAll()")
//     public ResponseEntity<BranchWithDetailsDTO> getBranchById(@PathVariable Long id) {
//         BranchWithDetailsDTO details = branchService.getBranchDetails(id);
//         return details != null ? ResponseEntity.ok(details) : ResponseEntity.notFound().build();
//     }

//     @GetMapping("/{id}/details")
//     @PreAuthorize("permitAll()")
//     public ResponseEntity<BranchWithDetailsDTO> getBranchDetails(@PathVariable Long id) {
//         return ResponseEntity.ok(branchService.getBranchDetails(id));
//     }

//     @GetMapping("/search")
//     @PreAuthorize("permitAll()")
//     public ResponseEntity<List<Branch>> searchBranches(@RequestParam String q) {
//         return ResponseEntity.ok(branchService.searchBranches(q));
//     }

//     @GetMapping("/available/employees")
//     @PreAuthorize("isAuthenticated()")
//     public ResponseEntity<List<EmployeeDTO>> getAvailableEmployees() {
//         return ResponseEntity.ok(branchService.getAvailableEmployees());
//     }

//     @GetMapping("/available/vehicles")
//     @PreAuthorize("isAuthenticated()")
//     public ResponseEntity<List<VehicleDTO>> getAvailableVehicles() {
//         return ResponseEntity.ok(branchService.getAvailableVehicles());
//     }

//     @PostMapping
//     @PreAuthorize("hasRole('ADMIN')")
//     public ResponseEntity<Branch> createBranch(@RequestBody Branch branch) {
//         return ResponseEntity.ok(branchService.createBranch(branch));
//     }

//     @PutMapping("/{id}")
//     @PreAuthorize("hasRole('ADMIN')")
//     public ResponseEntity<Branch> updateBranch(@PathVariable Long id,
//                                                 @RequestBody Branch branchDetails) {
//         Branch updated = branchService.updateBranch(id, branchDetails);
//         return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
//     }

//     @DeleteMapping("/{id}")
//     @PreAuthorize("hasRole('ADMIN')")
//     public ResponseEntity<Void> deleteBranch(@PathVariable Long id) {
//         branchService.deleteBranch(id);
//         return ResponseEntity.noContent().build();
//     }

//     @PostMapping("/{branchId}/assign-employee/{employeeId}")
//     @PreAuthorize("hasRole('ADMIN') or hasRole('HR')")
//     public ResponseEntity<String> assignEmployee(@PathVariable Long branchId,
//                                                   @PathVariable Long employeeId) {
//         return ResponseEntity.ok(branchService.assignEmployeeToBranch(branchId, employeeId));
//     }

//     @PostMapping("/{branchId}/assign-vehicle/{vehicleId}")
//     @PreAuthorize("hasRole('ADMIN') or hasRole('HR')")
//     public ResponseEntity<String> assignVehicle(@PathVariable Long branchId,
//                                                  @PathVariable Long vehicleId) {
//         return ResponseEntity.ok(branchService.assignVehicleToBranch(branchId, vehicleId));
//     }

//     @DeleteMapping("/{branchId}/unassign-employee/{employeeId}")
//     @PreAuthorize("hasRole('ADMIN') or hasRole('HR')")
//     public ResponseEntity<String> unassignEmployee(@PathVariable Long branchId,
//                                                     @PathVariable Long employeeId) {
//         return ResponseEntity.ok(branchService.unassignEmployeeFromBranch(branchId, employeeId));
//     }

//     @DeleteMapping("/{branchId}/unassign-vehicle/{vehicleId}")
//     @PreAuthorize("hasRole('ADMIN') or hasRole('HR')")
//     public ResponseEntity<String> unassignVehicle(@PathVariable Long branchId,
//                                                    @PathVariable Long vehicleId) {
//         return ResponseEntity.ok(branchService.unassignVehicleFromBranch(branchId, vehicleId));
//     }
// }


package com.Ritco_HRMS.controller;

import com.Ritco_HRMS.dto.BranchWithDetailsDTO;
import com.Ritco_HRMS.dto.EmployeeDTO;
import com.Ritco_HRMS.dto.VehicleDTO;
import com.Ritco_HRMS.model.Branch;
import com.Ritco_HRMS.service.BranchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/branches")
@CrossOrigin(origins = "*")
public class BranchController {

    @Autowired
    private BranchService branchService;

    // ── Public GET endpoints (no auth required) ────────────────────────────────

    @GetMapping
    public ResponseEntity<List<BranchWithDetailsDTO>> getAllBranches() {
        return ResponseEntity.ok(branchService.getAllBranchesWithDetails());
    }

    @GetMapping("/{id}")
    public ResponseEntity<BranchWithDetailsDTO> getBranchById(@PathVariable Long id) {
        BranchWithDetailsDTO details = branchService.getBranchDetails(id);
        return details != null ? ResponseEntity.ok(details) : ResponseEntity.notFound().build();
    }

    @GetMapping("/{id}/details")
    public ResponseEntity<BranchWithDetailsDTO> getBranchDetails(@PathVariable Long id) {
        return ResponseEntity.ok(branchService.getBranchDetails(id));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Branch>> searchBranches(@RequestParam String q) {
        return ResponseEntity.ok(branchService.searchBranches(q));
    }

    // ── Authenticated GET endpoints ────────────────────────────────────────────

    @GetMapping("/available/employees")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<EmployeeDTO>> getAvailableEmployees() {
        return ResponseEntity.ok(branchService.getAvailableEmployees());
    }

    @GetMapping("/available/vehicles")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<VehicleDTO>> getAvailableVehicles() {
        return ResponseEntity.ok(branchService.getAvailableVehicles());
    }

    // ── Admin-only write endpoints ─────────────────────────────────────────────

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Branch> createBranch(@RequestBody Branch branch) {
        return ResponseEntity.ok(branchService.createBranch(branch));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Branch> updateBranch(@PathVariable Long id,
                                                @RequestBody Branch branchDetails) {
        Branch updated = branchService.updateBranch(id, branchDetails);
        return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteBranch(@PathVariable Long id) {
        branchService.deleteBranch(id);
        return ResponseEntity.noContent().build();
    }

    // ── Admin + HR assignment endpoints ───────────────────────────────────────

    @PostMapping("/{branchId}/assign-employee/{employeeId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('HR')")
    public ResponseEntity<String> assignEmployee(@PathVariable Long branchId,
                                                  @PathVariable Long employeeId) {
        return ResponseEntity.ok(branchService.assignEmployeeToBranch(branchId, employeeId));
    }

    @PostMapping("/{branchId}/assign-vehicle/{vehicleId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('HR')")
    public ResponseEntity<String> assignVehicle(@PathVariable Long branchId,
                                                 @PathVariable Long vehicleId) {
        return ResponseEntity.ok(branchService.assignVehicleToBranch(branchId, vehicleId));
    }

    @DeleteMapping("/{branchId}/unassign-employee/{employeeId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('HR')")
    public ResponseEntity<String> unassignEmployee(@PathVariable Long branchId,
                                                    @PathVariable Long employeeId) {
        return ResponseEntity.ok(branchService.unassignEmployeeFromBranch(branchId, employeeId));
    }

    @DeleteMapping("/{branchId}/unassign-vehicle/{vehicleId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('HR')")
    public ResponseEntity<String> unassignVehicle(@PathVariable Long branchId,
                                                   @PathVariable Long vehicleId) {
        return ResponseEntity.ok(branchService.unassignVehicleFromBranch(branchId, vehicleId));
    }
}