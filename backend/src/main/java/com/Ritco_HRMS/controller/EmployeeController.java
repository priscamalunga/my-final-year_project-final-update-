
package com.Ritco_HRMS.controller;

import com.Ritco_HRMS.dto.CreateEmployeeRequest;
import com.Ritco_HRMS.dto.EmployeeSimpleDTO;
import com.Ritco_HRMS.model.Employee;
import com.Ritco_HRMS.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000", "http://localhost:8081"},
             allowedHeaders = "*",
             allowCredentials = "true",
             methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
                       RequestMethod.DELETE, RequestMethod.OPTIONS})
public class EmployeeController {

    private final EmployeeService employeeService;

    @Autowired
    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // ── Helper: map Employee → EmployeeSimpleDTO ─────────────────────────────────
    private EmployeeSimpleDTO toDTO(Employee emp) {
        EmployeeSimpleDTO dto = new EmployeeSimpleDTO();
        dto.setEmployeeId(emp.getEmployeeId());
        dto.setFirstName(emp.getFirstName());
        dto.setLastName(emp.getLastName());
        dto.setMiddleName(emp.getMiddleName());
        dto.setEmail(emp.getEmail());
        dto.setPhoneNumber1(emp.getPhoneNumber1());
        dto.setPhoneNumber2(emp.getPhoneNumber2());
        dto.setDepartment(emp.getDepartment());
        dto.setJobTitle(emp.getJobTitle());
        dto.setStartDate(emp.getStartDate());
        dto.setDateOfBirth(emp.getDateOfBirth());
        dto.setSalary(emp.getSalary());
        dto.setBasicSalary(emp.getBasicSalary());
        dto.setAllowances(emp.getAllowances());
        dto.setDeductions(emp.getDeductions());
        dto.setEmploymentType(emp.getEmploymentType());
        dto.setGender(emp.getGender());
        dto.setNationalId(emp.getNationalId());
        dto.setEmployeeCode(emp.getEmployeeCode());
        dto.setProfilePicture(emp.getProfilePicture());
        dto.setCityOfResidence(emp.getCityOfResidence());
        dto.setResidentialAddress(emp.getResidentialAddress());
        dto.setNextOfKinName(emp.getNextOfKinName());
        dto.setNextOfKinRelationship(emp.getNextOfKinRelationship());
        dto.setNextOfKinPhone(emp.getNextOfKinPhone());
        dto.setNextOfKinAddress(emp.getNextOfKinAddress());
        dto.setStatus(emp.getStatus() != null ? emp.getStatus() : "Active");

        // ✅ FIX: Proper branch mapping
        if (emp.getBranch() != null) {
            dto.setBranchId(emp.getBranch().getBranchId());
            dto.setBranchName(emp.getBranch().getBranchName());
        } else {
            dto.setBranchName("Not Assigned");
        }

        if (emp.getAssignedVehicle() != null) {
            dto.setAssignedVehicleId(emp.getAssignedVehicle().getVehicleId());
            dto.setVehicleRegistrationNumber(emp.getAssignedVehicle().getRegistrationNumber());
        }

        return dto;
    }

    // ── GET /api/employees/check-exists ───────────────────────────────────────
    @GetMapping("/check-exists")
    public ResponseEntity<Map<String, Object>> checkEmployeeExists(@RequestParam String email) {
        try {
            Optional<Employee> employeeOpt = employeeService.findByEmail(email);
            
            Map<String, Object> response = new HashMap<>();
            
            if (employeeOpt.isPresent()) {
                Employee employee = employeeOpt.get();
                Map<String, Object> employeeMap = new HashMap<>();
                employeeMap.put("firstName", employee.getFirstName());
                employeeMap.put("lastName", employee.getLastName());
                employeeMap.put("email", employee.getEmail());
                employeeMap.put("department", employee.getDepartment());
                employeeMap.put("position", employee.getJobTitle());
                employeeMap.put("role", employee.getEmploymentType());
                employeeMap.put("branchId", employee.getBranch() != null ? employee.getBranch().getBranchId() : null);
                employeeMap.put("branchName", employee.getBranch() != null ? employee.getBranch().getBranchName() : null);
                
                response.put("success", true);
                response.put("exists", true);
                response.put("employee", employeeMap);
            } else {
                response.put("success", true);
                response.put("exists", false);
            }
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", e.getMessage());
            return ResponseEntity.status(500).body(errorResponse);
        }
    }

    // ── GET /api/employees ────────────────────────────────────────────────────
    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllEmployees() {
        try {
            List<Employee> employees = employeeService.getAllEmployees();
            List<EmployeeSimpleDTO> dtos = employees.stream()
                    .map(this::toDTO)
                    .collect(Collectors.toList());

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", dtos);
            response.put("count", dtos.size());
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return errorResponse(e.getMessage(), 500);
        }
    }

    // ── GET /api/employees/count ──────────────────────────────────────────────
    @GetMapping("/count")
    public ResponseEntity<Map<String, Object>> getEmployeeCount() {
        try {
            List<Employee> employees = employeeService.getAllEmployees();
            long activeCount  = employees.stream().filter(e -> e.getStatus() == null || "Active".equals(e.getStatus())).count();
            long onLeaveCount = employees.stream().filter(e -> "On Leave".equals(e.getStatus())).count();

            Map<String, Object> response = new HashMap<>();
            response.put("success",  true);
            response.put("total",    employees.size());
            response.put("active",   activeCount);
            response.put("onLeave",  onLeaveCount);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return errorResponse(e.getMessage(), 500);
        }
    }

    // ── GET /api/employees/{id} ───────────────────────────────────────────────
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getEmployeeById(@PathVariable Long id) {
        try {
            Employee employee = employeeService.getEmployeeById(id);
            if (employee == null) {
                return errorResponse("Employee not found", 404);
            }
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", toDTO(employee));
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return errorResponse(e.getMessage(), 500);
        }
    }

    // ── POST /api/employees ───────────────────────────────────────────────────
    @PostMapping
    public ResponseEntity<Map<String, Object>> createEmployee(
            @Valid @RequestBody CreateEmployeeRequest request) {
        try {
            Employee saved = employeeService.createEmployee(request);
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Employee created successfully");
            response.put("data", toDTO(saved));
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return errorResponse(e.getMessage(), 400);
        }
    }

    // ── PUT /api/employees/{id} ───────────────────────────────────────────────
    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateEmployee(
            @PathVariable Long id,
            @RequestBody CreateEmployeeRequest request) {
        try {
            Employee updated = employeeService.updateEmployeeFromRequest(id, request);
            if (updated == null) {
                return errorResponse("Employee not found", 404);
            }
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Employee updated successfully");
            response.put("data", toDTO(updated));
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return errorResponse(e.getMessage(), 400);
        }
    }

    // ── DELETE /api/employees/{id} ────────────────────────────────────────────
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteEmployee(@PathVariable Long id) {
        try {
            employeeService.deleteEmployee(id);
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Employee deleted successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return errorResponse(e.getMessage(), 400);
        }
    }

    // ── Shared error helper ───────────────────────────────────────────────────
    private ResponseEntity<Map<String, Object>> errorResponse(String message, int status) {
        Map<String, Object> err = new HashMap<>();
        err.put("success", false);
        err.put("message", message);
        return ResponseEntity.status(status).body(err);
    }
}