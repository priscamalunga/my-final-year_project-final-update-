package com.Ritco_HRMS.controller;

import com.Ritco_HRMS.dto.AssignmentRequestDTO;
import com.Ritco_HRMS.dto.BranchWithDetailsDTO;
import com.Ritco_HRMS.dto.EmployeeDTO;
import com.Ritco_HRMS.dto.VehicleDTO;
import com.Ritco_HRMS.service.BranchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assignments")
@CrossOrigin(origins = "*")
public class AssignmentController {
    
    @Autowired
    private BranchService branchService;
    
    // Assign employee to branch
    @PostMapping("/assign-employee")
    public ResponseEntity<?> assignEmployee(@RequestBody AssignmentRequestDTO request) {
        try {
            String result = branchService.assignEmployeeToBranch(
                request.getBranchId(), 
                request.getEmployeeId()
            );
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    // Assign vehicle to branch
    @PostMapping("/assign-vehicle")
    public ResponseEntity<?> assignVehicle(@RequestBody AssignmentRequestDTO request) {
        try {
            String result = branchService.assignVehicleToBranch(
                request.getBranchId(), 
                request.getVehicleId()
            );
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    // Unassign employee from branch
    @PostMapping("/unassign-employee")
    public ResponseEntity<?> unassignEmployee(@RequestBody AssignmentRequestDTO request) {
        try {
            String result = branchService.unassignEmployeeFromBranch(
                request.getBranchId(), 
                request.getEmployeeId()
            );
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    // Unassign vehicle from branch
    @PostMapping("/unassign-vehicle")
    public ResponseEntity<?> unassignVehicle(@RequestBody AssignmentRequestDTO request) {
        try {
            String result = branchService.unassignVehicleFromBranch(
                request.getBranchId(), 
                request.getVehicleId()
            );
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    // Get available employees (not assigned to any branch)
    @GetMapping("/available-employees")
    public ResponseEntity<List<EmployeeDTO>> getAvailableEmployees() {
        List<EmployeeDTO> employees = branchService.getAvailableEmployees();
        return ResponseEntity.ok(employees);
    }
    
    // Get available vehicles (not assigned to any branch)
    @GetMapping("/available-vehicles")
    public ResponseEntity<List<VehicleDTO>> getAvailableVehicles() {
        List<VehicleDTO> vehicles = branchService.getAvailableVehicles();
        return ResponseEntity.ok(vehicles);
    }
    
    // Get branch details with assigned employees and vehicles
    @GetMapping("/branch/{branchId}/details")
    public ResponseEntity<BranchWithDetailsDTO> getBranchDetails(@PathVariable Long branchId) {
        BranchWithDetailsDTO details = branchService.getBranchDetails(branchId);
        return ResponseEntity.ok(details);
    }
}