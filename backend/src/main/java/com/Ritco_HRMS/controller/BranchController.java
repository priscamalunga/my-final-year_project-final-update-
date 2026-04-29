
// // // package com.Ritco_HRMS.controller;
// // // import com.Ritco_HRMS.dto.BranchWithDetailsDTO;
// // // import com.Ritco_HRMS.dto.EmployeeDTO;
// // // import com.Ritco_HRMS.dto.VehicleDTO;
// // // import com.Ritco_HRMS.model.Branch;
// // // import com.Ritco_HRMS.service.BranchService;
// // // import org.springframework.beans.factory.annotation.Autowired;
// // // import org.springframework.http.ResponseEntity;
// // // import org.springframework.web.bind.annotation.*;

// // // import java.util.List;

// // // @RestController
// // // @RequestMapping("/api/branches")
// // // @CrossOrigin(origins = "http://localhost:5173")
// // // public class BranchController {

// // //     @Autowired
// // //     private BranchService branchService;

// // //     @GetMapping
// // //     public List<Branch> getAllBranches() {
// // //         return branchService.getAllBranches();
// // //     }

// // //     @GetMapping("/{id}")
// // //     public ResponseEntity<Branch> getBranchById(@PathVariable Long id) {
// // //         Branch branch = branchService.getBranchById(id);
// // //         return branch != null ? ResponseEntity.ok(branch) : ResponseEntity.notFound().build();
// // //     }

// // //     // NEW: Get branch details with employees and vehicles
// // //     @GetMapping("/{id}/details")
// // //     public ResponseEntity<BranchWithDetailsDTO> getBranchDetails(@PathVariable Long id) {
// // //         BranchWithDetailsDTO details = branchService.getBranchDetails(id);
// // //         return ResponseEntity.ok(details);
// // //     }

// // //     // NEW: Get available employees (not assigned to any branch)
// // //     @GetMapping("/available/employees")
// // //     public ResponseEntity<List<EmployeeDTO>> getAvailableEmployees() {
// // //         List<EmployeeDTO> employees = branchService.getAvailableEmployees();
// // //         return ResponseEntity.ok(employees);
// // //     }

// // //     // NEW: Get available vehicles (not assigned to any branch)
// // //     @GetMapping("/available/vehicles")
// // //     public ResponseEntity<List<VehicleDTO>> getAvailableVehicles() {
// // //         List<VehicleDTO> vehicles = branchService.getAvailableVehicles();
// // //         return ResponseEntity.ok(vehicles);
// // //     }

// // //     // NEW: Assign employee to branch
// // //     @PostMapping("/{branchId}/assign-employee/{employeeId}")
// // //     public ResponseEntity<String> assignEmployeeToBranch(
// // //             @PathVariable Long branchId,
// // //             @PathVariable Long employeeId) {
// // //         String result = branchService.assignEmployeeToBranch(branchId, employeeId);
// // //         return ResponseEntity.ok(result);
// // //     }

// // //     // NEW: Assign vehicle to branch
// // //     @PostMapping("/{branchId}/assign-vehicle/{vehicleId}")
// // //     public ResponseEntity<String> assignVehicleToBranch(
// // //             @PathVariable Long branchId,
// // //             @PathVariable Long vehicleId) {
// // //         String result = branchService.assignVehicleToBranch(branchId, vehicleId);
// // //         return ResponseEntity.ok(result);
// // //     }

// // //     // NEW: Unassign employee from branch
// // //     @DeleteMapping("/{branchId}/unassign-employee/{employeeId}")
// // //     public ResponseEntity<String> unassignEmployeeFromBranch(
// // //             @PathVariable Long branchId,
// // //             @PathVariable Long employeeId) {
// // //         String result = branchService.unassignEmployeeFromBranch(branchId, employeeId);
// // //         return ResponseEntity.ok(result);
// // //     }

// // //     // NEW: Unassign vehicle from branch
// // //     @DeleteMapping("/{branchId}/unassign-vehicle/{vehicleId}")
// // //     public ResponseEntity<String> unassignVehicleFromBranch(
// // //             @PathVariable Long branchId,
// // //             @PathVariable Long vehicleId) {
// // //         String result = branchService.unassignVehicleFromBranch(branchId, vehicleId);
// // //         return ResponseEntity.ok(result);
// // //     }

// // //     @PostMapping
// // //     public Branch createBranch(@RequestBody Branch branch) {
// // //         return branchService.createBranch(branch);
// // //     }

// // //     @PutMapping("/{id}")
// // //     public ResponseEntity<Branch> updateBranch(@PathVariable Long id, @RequestBody Branch branchDetails) {
// // //         Branch updated = branchService.updateBranch(id, branchDetails);
// // //         return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
// // //     }

// // //     @DeleteMapping("/{id}")
// // //     public ResponseEntity<Void> deleteBranch(@PathVariable Long id) {
// // //         branchService.deleteBranch(id);
// // //         return ResponseEntity.noContent().build();
// // //     }

// // //     @GetMapping("/search")
// // //     public List<Branch> searchBranches(@RequestParam String q) {
// // //         return branchService.searchBranches(q);
// // //     }
// // // }



// // // src/main/java/com/Ritco_HRMS/controller/BranchController.java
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
// // @CrossOrigin(origins = {"http://localhost:5173", "http://localhost:8081", "http://localhost:3000"})
// // public class BranchController {

// //     @Autowired
// //     private BranchService branchService;

// //     @GetMapping
// //     public List<Branch> getAllBranches() {
// //         return branchService.getAllBranches();
// //     }

// //     @GetMapping("/{id}")
// //     public ResponseEntity<Branch> getBranchById(@PathVariable Long id) {
// //         Branch branch = branchService.getBranchById(id);
// //         return branch != null ? ResponseEntity.ok(branch) : ResponseEntity.notFound().build();
// //     }

// //     @GetMapping("/{id}/details")
// //     public ResponseEntity<BranchWithDetailsDTO> getBranchDetails(@PathVariable Long id) {
// //         BranchWithDetailsDTO details = branchService.getBranchDetails(id);
// //         return ResponseEntity.ok(details);
// //     }

// //     @GetMapping("/available/employees")
// //     public ResponseEntity<List<EmployeeDTO>> getAvailableEmployees() {
// //         List<EmployeeDTO> employees = branchService.getAvailableEmployees();
// //         return ResponseEntity.ok(employees);
// //     }

// //     @GetMapping("/available/vehicles")
// //     public ResponseEntity<List<VehicleDTO>> getAvailableVehicles() {
// //         List<VehicleDTO> vehicles = branchService.getAvailableVehicles();
// //         return ResponseEntity.ok(vehicles);
// //     }

// //     @PostMapping("/{branchId}/assign-employee/{employeeId}")
// //     public ResponseEntity<String> assignEmployeeToBranch(
// //             @PathVariable Long branchId,
// //             @PathVariable Long employeeId) {
// //         String result = branchService.assignEmployeeToBranch(branchId, employeeId);
// //         return ResponseEntity.ok(result);
// //     }

// //     @PostMapping("/{branchId}/assign-vehicle/{vehicleId}")
// //     public ResponseEntity<String> assignVehicleToBranch(
// //             @PathVariable Long branchId,
// //             @PathVariable Long vehicleId) {
// //         String result = branchService.assignVehicleToBranch(branchId, vehicleId);
// //         return ResponseEntity.ok(result);
// //     }

// //     @DeleteMapping("/{branchId}/unassign-employee/{employeeId}")
// //     public ResponseEntity<String> unassignEmployeeFromBranch(
// //             @PathVariable Long branchId,
// //             @PathVariable Long employeeId) {
// //         String result = branchService.unassignEmployeeFromBranch(branchId, employeeId);
// //         return ResponseEntity.ok(result);
// //     }

// //     @DeleteMapping("/{branchId}/unassign-vehicle/{vehicleId}")
// //     public ResponseEntity<String> unassignVehicleFromBranch(
// //             @PathVariable Long branchId,
// //             @PathVariable Long vehicleId) {
// //         String result = branchService.unassignVehicleFromBranch(branchId, vehicleId);
// //         return ResponseEntity.ok(result);
// //     }

// //     @PostMapping
// //     public Branch createBranch(@RequestBody Branch branch) {
// //         return branchService.createBranch(branch);
// //     }

// //     @PutMapping("/{id}")
// //     public ResponseEntity<Branch> updateBranch(@PathVariable Long id, @RequestBody Branch branchDetails) {
// //         Branch updated = branchService.updateBranch(id, branchDetails);
// //         return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
// //     }

// //     @DeleteMapping("/{id}")
// //     public ResponseEntity<Void> deleteBranch(@PathVariable Long id) {
// //         branchService.deleteBranch(id);
// //         return ResponseEntity.noContent().build();
// //     }

// //     @GetMapping("/search")
// //     public List<Branch> searchBranches(@RequestParam String q) {
// //         return branchService.searchBranches(q);
// //     }
// // }


// // src/main/java/com/Ritco_HRMS/controller/BranchController.java
// package com.Ritco_HRMS.controller;

// import com.Ritco_HRMS.dto.BranchWithDetailsDTO;
// import com.Ritco_HRMS.dto.EmployeeDTO;
// import com.Ritco_HRMS.dto.VehicleDTO;
// import com.Ritco_HRMS.model.Branch;
// import com.Ritco_HRMS.service.BranchService;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;

// @RestController
// @RequestMapping("/api/branches")
// @CrossOrigin(origins = "*")   // Open for all origins in dev; restrict in prod
// public class BranchController {

//     @Autowired
//     private BranchService branchService;

//     // ── READ ──────────────────────────────────────────────────────────────────

//     /**
//      * Returns all branches as safe summary DTOs (no lazy collections exposed).
//      * Previously returned raw Branch entities which caused LazyInitializationException
//      * or Jackson infinite recursion when employees/vehicles were fetched.
//      */
//     @GetMapping
//     public ResponseEntity<List<BranchWithDetailsDTO>> getAllBranches() {
//         List<BranchWithDetailsDTO> branches = branchService.getAllBranchesWithDetails();
//         return ResponseEntity.ok(branches);
//     }

//     @GetMapping("/{id}")
//     public ResponseEntity<BranchWithDetailsDTO> getBranchById(@PathVariable Long id) {
//         BranchWithDetailsDTO details = branchService.getBranchDetails(id);
//         return details != null ? ResponseEntity.ok(details) : ResponseEntity.notFound().build();
//     }

//     @GetMapping("/{id}/details")
//     public ResponseEntity<BranchWithDetailsDTO> getBranchDetails(@PathVariable Long id) {
//         BranchWithDetailsDTO details = branchService.getBranchDetails(id);
//         return ResponseEntity.ok(details);
//     }

//     @GetMapping("/search")
//     public ResponseEntity<List<Branch>> searchBranches(@RequestParam String q) {
//         return ResponseEntity.ok(branchService.searchBranches(q));
//     }

//     // ── AVAILABLE RESOURCES ───────────────────────────────────────────────────

//     @GetMapping("/available/employees")
//     public ResponseEntity<List<EmployeeDTO>> getAvailableEmployees() {
//         List<EmployeeDTO> employees = branchService.getAvailableEmployees();
//         return ResponseEntity.ok(employees);
//     }

//     @GetMapping("/available/vehicles")
//     public ResponseEntity<List<VehicleDTO>> getAvailableVehicles() {
//         List<VehicleDTO> vehicles = branchService.getAvailableVehicles();
//         return ResponseEntity.ok(vehicles);
//     }

//     // ── WRITE ─────────────────────────────────────────────────────────────────

//     @PostMapping
//     public ResponseEntity<Branch> createBranch(@RequestBody Branch branch) {
//         Branch created = branchService.createBranch(branch);
//         return ResponseEntity.ok(created);
//     }

//     @PutMapping("/{id}")
//     public ResponseEntity<Branch> updateBranch(@PathVariable Long id,
//                                                 @RequestBody Branch branchDetails) {
//         Branch updated = branchService.updateBranch(id, branchDetails);
//         return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
//     }

//     @DeleteMapping("/{id}")
//     public ResponseEntity<Void> deleteBranch(@PathVariable Long id) {
//         branchService.deleteBranch(id);
//         return ResponseEntity.noContent().build();
//     }

//     // ── ASSIGNMENTS ───────────────────────────────────────────────────────────

//     @PostMapping("/{branchId}/assign-employee/{employeeId}")
//     public ResponseEntity<String> assignEmployee(@PathVariable Long branchId,
//                                                   @PathVariable Long employeeId) {
//         return ResponseEntity.ok(branchService.assignEmployeeToBranch(branchId, employeeId));
//     }

//     @PostMapping("/{branchId}/assign-vehicle/{vehicleId}")
//     public ResponseEntity<String> assignVehicle(@PathVariable Long branchId,
//                                                  @PathVariable Long vehicleId) {
//         return ResponseEntity.ok(branchService.assignVehicleToBranch(branchId, vehicleId));
//     }

//     @DeleteMapping("/{branchId}/unassign-employee/{employeeId}")
//     public ResponseEntity<String> unassignEmployee(@PathVariable Long branchId,
//                                                     @PathVariable Long employeeId) {
//         return ResponseEntity.ok(branchService.unassignEmployeeFromBranch(branchId, employeeId));
//     }

//     @DeleteMapping("/{branchId}/unassign-vehicle/{vehicleId}")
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
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/branches")
@CrossOrigin(origins = "*")
public class BranchController {

    @Autowired
    private BranchService branchService;

    // ── READ ──────────────────────────────────────────────────────────────────

    /**
     * GET /api/branches
     * Returns all branches as BranchWithDetailsDTO (includes branchCode).
     */
    @GetMapping
    public ResponseEntity<List<BranchWithDetailsDTO>> getAllBranches() {
        return ResponseEntity.ok(branchService.getAllBranchesWithDetails());
    }

    /**
     * GET /api/branches/{id}
     * Returns a single branch summary (same DTO for consistency).
     */
    @GetMapping("/{id}")
    public ResponseEntity<BranchWithDetailsDTO> getBranchById(@PathVariable Long id) {
        BranchWithDetailsDTO details = branchService.getBranchDetails(id);
        return details != null ? ResponseEntity.ok(details) : ResponseEntity.notFound().build();
    }

    /**
     * GET /api/branches/{id}/details
     * Returns a branch with its full employee and vehicle lists.
     */
    @GetMapping("/{id}/details")
    public ResponseEntity<BranchWithDetailsDTO> getBranchDetails(@PathVariable Long id) {
        return ResponseEntity.ok(branchService.getBranchDetails(id));
    }

    /**
     * GET /api/branches/search?q=keyword
     * Searches by branch name, location, or manager.
     */
    @GetMapping("/search")
    public ResponseEntity<List<Branch>> searchBranches(@RequestParam String q) {
        return ResponseEntity.ok(branchService.searchBranches(q));
    }

    // ── AVAILABLE RESOURCES ───────────────────────────────────────────────────

    @GetMapping("/available/employees")
    public ResponseEntity<List<EmployeeDTO>> getAvailableEmployees() {
        return ResponseEntity.ok(branchService.getAvailableEmployees());
    }

    @GetMapping("/available/vehicles")
    public ResponseEntity<List<VehicleDTO>> getAvailableVehicles() {
        return ResponseEntity.ok(branchService.getAvailableVehicles());
    }

    // ── WRITE ─────────────────────────────────────────────────────────────────

    /**
     * POST /api/branches
     * Creates a branch. branchCode is auto-resolved from branchName on the service layer.
     */
    @PostMapping
    public ResponseEntity<Branch> createBranch(@RequestBody Branch branch) {
        return ResponseEntity.ok(branchService.createBranch(branch));
    }

    /**
     * PUT /api/branches/{id}
     * Updates a branch. branchCode is re-resolved if branchName changes.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Branch> updateBranch(@PathVariable Long id,
                                                @RequestBody Branch branchDetails) {
        Branch updated = branchService.updateBranch(id, branchDetails);
        return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBranch(@PathVariable Long id) {
        branchService.deleteBranch(id);
        return ResponseEntity.noContent().build();
    }

    // ── ASSIGNMENTS ───────────────────────────────────────────────────────────

    @PostMapping("/{branchId}/assign-employee/{employeeId}")
    public ResponseEntity<String> assignEmployee(@PathVariable Long branchId,
                                                  @PathVariable Long employeeId) {
        return ResponseEntity.ok(branchService.assignEmployeeToBranch(branchId, employeeId));
    }

    @PostMapping("/{branchId}/assign-vehicle/{vehicleId}")
    public ResponseEntity<String> assignVehicle(@PathVariable Long branchId,
                                                 @PathVariable Long vehicleId) {
        return ResponseEntity.ok(branchService.assignVehicleToBranch(branchId, vehicleId));
    }

    @DeleteMapping("/{branchId}/unassign-employee/{employeeId}")
    public ResponseEntity<String> unassignEmployee(@PathVariable Long branchId,
                                                    @PathVariable Long employeeId) {
        return ResponseEntity.ok(branchService.unassignEmployeeFromBranch(branchId, employeeId));
    }

    @DeleteMapping("/{branchId}/unassign-vehicle/{vehicleId}")
    public ResponseEntity<String> unassignVehicle(@PathVariable Long branchId,
                                                   @PathVariable Long vehicleId) {
        return ResponseEntity.ok(branchService.unassignVehicleFromBranch(branchId, vehicleId));
    }
}