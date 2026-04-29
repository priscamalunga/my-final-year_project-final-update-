
// package com.Ritco_HRMS.controller;

// import com.Ritco_HRMS.dto.CreateEmployeeRequest;
// import com.Ritco_HRMS.dto.EmployeeSimpleDTO;
// import com.Ritco_HRMS.model.Employee;
// import com.Ritco_HRMS.service.EmployeeService;
// import jakarta.validation.Valid;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;
// import java.util.HashMap;
// import java.util.Map;
// import java.util.stream.Collectors;

// @RestController
// @RequestMapping("/api/employees")
// @CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"}, 
//              allowedHeaders = "*",
//              allowCredentials = "true",
//              methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, 
//                        RequestMethod.DELETE, RequestMethod.OPTIONS})
// public class EmployeeController {

//     private final EmployeeService employeeService;

//     @Autowired
//     public EmployeeController(EmployeeService employeeService) {
//         this.employeeService = employeeService;
//     }

//     @GetMapping
//     public ResponseEntity<Map<String, Object>> getAllEmployees() {
//         try {
//             List<Employee> employees = employeeService.getAllEmployees();
//             List<EmployeeSimpleDTO> dtos = employees.stream().map(emp -> {
//                 EmployeeSimpleDTO dto = new EmployeeSimpleDTO();
//                 dto.setEmployeeId(emp.getEmployeeId());
//                 dto.setFirstName(emp.getFirstName());
//                 dto.setLastName(emp.getLastName());
//                 dto.setMiddleName(emp.getMiddleName());
//                 dto.setEmail(emp.getEmail());
//                 dto.setPhoneNumber1(emp.getPhoneNumber1());
//                 dto.setPhoneNumber2(emp.getPhoneNumber2());
//                 dto.setDepartment(emp.getDepartment());
//                 dto.setJobTitle(emp.getJobTitle());
//                 dto.setStartDate(emp.getStartDate());
//                 dto.setSalary(emp.getSalary());
//                 dto.setEmploymentType(emp.getEmploymentType());
//                 dto.setGender(emp.getGender());
//                 dto.setCityOfResidence(emp.getCityOfResidence());
//                 dto.setResidentialAddress(emp.getResidentialAddress());
//                 dto.setNextOfKinName(emp.getNextOfKinName());
//                 dto.setNextOfKinRelationship(emp.getNextOfKinRelationship());
//                 dto.setNextOfKinPhone(emp.getNextOfKinPhone());
//                 dto.setNextOfKinAddress(emp.getNextOfKinAddress());
//                 dto.setStatus(emp.getStatus() != null ? emp.getStatus() : "Active");
                
//                 if (emp.getBranch() != null) {
//                     dto.setBranchId(emp.getBranch().getBranchId());
//                     dto.setBranchName(emp.getBranch().getBranchName());
//                 }
                
//                 if (emp.getAssignedVehicle() != null) {
//                     dto.setAssignedVehicleId(emp.getAssignedVehicle().getVehicleId());
//                     dto.setVehicleRegistrationNumber(emp.getAssignedVehicle().getRegistrationNumber());
//                 }
                
//                 return dto;
//             }).collect(Collectors.toList());
            
//             Map<String, Object> response = new HashMap<>();
//             response.put("success", true);
//             response.put("data", dtos);
//             response.put("count", dtos.size());
            
//             return ResponseEntity.ok(response);
//         } catch (Exception e) {
//             Map<String, Object> errorResponse = new HashMap<>();
//             errorResponse.put("success", false);
//             errorResponse.put("message", e.getMessage());
//             return ResponseEntity.status(500).body(errorResponse);
//         }
//     }
    
//     @GetMapping("/count")
//     public ResponseEntity<Map<String, Object>> getEmployeeCount() {
//         try {
//             List<Employee> employees = employeeService.getAllEmployees();
//             long activeCount = employees.stream()
//                 .filter(e -> e.getStatus() == null || "Active".equals(e.getStatus()))
//                 .count();
//             long onLeaveCount = employees.stream()
//                 .filter(e -> "On Leave".equals(e.getStatus()))
//                 .count();
            
//             Map<String, Object> response = new HashMap<>();
//             response.put("success", true);
//             response.put("total", employees.size());
//             response.put("active", activeCount);
//             response.put("onLeave", onLeaveCount);
            
//             return ResponseEntity.ok(response);
//         } catch (Exception e) {
//             Map<String, Object> errorResponse = new HashMap<>();
//             errorResponse.put("success", false);
//             errorResponse.put("message", e.getMessage());
//             return ResponseEntity.status(500).body(errorResponse);
//         }
//     }

//     @GetMapping("/{id}")
//     public ResponseEntity<Map<String, Object>> getEmployeeById(@PathVariable Long id) {
//         try {
//             Employee employee = employeeService.getEmployeeById(id);
//             if (employee == null) {
//                 Map<String, Object> errorResponse = new HashMap<>();
//                 errorResponse.put("success", false);
//                 errorResponse.put("message", "Employee not found");
//                 return ResponseEntity.status(404).body(errorResponse);
//             }
            
//             EmployeeSimpleDTO dto = new EmployeeSimpleDTO();
//             dto.setEmployeeId(employee.getEmployeeId());
//             dto.setFirstName(employee.getFirstName());
//             dto.setLastName(employee.getLastName());
//             dto.setMiddleName(employee.getMiddleName());
//             dto.setEmail(employee.getEmail());
//             dto.setPhoneNumber1(employee.getPhoneNumber1());
//             dto.setPhoneNumber2(employee.getPhoneNumber2());
//             dto.setDepartment(employee.getDepartment());
//             dto.setJobTitle(employee.getJobTitle());
//             dto.setStartDate(employee.getStartDate());
//             dto.setSalary(employee.getSalary());
//             dto.setEmploymentType(employee.getEmploymentType());
//             dto.setGender(employee.getGender());
//             dto.setCityOfResidence(employee.getCityOfResidence());
//             dto.setResidentialAddress(employee.getResidentialAddress());
//             dto.setNextOfKinName(employee.getNextOfKinName());
//             dto.setNextOfKinRelationship(employee.getNextOfKinRelationship());
//             dto.setNextOfKinPhone(employee.getNextOfKinPhone());
//             dto.setNextOfKinAddress(employee.getNextOfKinAddress());
//             dto.setStatus(employee.getStatus() != null ? employee.getStatus() : "Active");
            
//             if (employee.getBranch() != null) {
//                 dto.setBranchId(employee.getBranch().getBranchId());
//                 dto.setBranchName(employee.getBranch().getBranchName());
//             }
            
//             if (employee.getAssignedVehicle() != null) {
//                 dto.setAssignedVehicleId(employee.getAssignedVehicle().getVehicleId());
//                 dto.setVehicleRegistrationNumber(employee.getAssignedVehicle().getRegistrationNumber());
//             }
            
//             Map<String, Object> response = new HashMap<>();
//             response.put("success", true);
//             response.put("data", dto);
            
//             return ResponseEntity.ok(response);
//         } catch (Exception e) {
//             Map<String, Object> errorResponse = new HashMap<>();
//             errorResponse.put("success", false);
//             errorResponse.put("message", e.getMessage());
//             return ResponseEntity.status(500).body(errorResponse);
//         }
//     }

//     @PostMapping
//     public ResponseEntity<Map<String, Object>> createEmployee(@Valid @RequestBody CreateEmployeeRequest request) {
//         try {
//             Employee saved = employeeService.createEmployee(request);
            
//             EmployeeSimpleDTO dto = new EmployeeSimpleDTO();
//             dto.setEmployeeId(saved.getEmployeeId());
//             dto.setFirstName(saved.getFirstName());
//             dto.setLastName(saved.getLastName());
//             dto.setEmail(saved.getEmail());
//             dto.setDepartment(saved.getDepartment());
//             dto.setStatus("Active");
            
//             Map<String, Object> response = new HashMap<>();
//             response.put("success", true);
//             response.put("message", "Employee created successfully");
//             response.put("data", dto);
            
//             return ResponseEntity.ok(response);
//         } catch (Exception e) {
//             Map<String, Object> errorResponse = new HashMap<>();
//             errorResponse.put("success", false);
//             errorResponse.put("message", e.getMessage());
//             return ResponseEntity.status(400).body(errorResponse);
//         }
//     }

//     @PutMapping("/{id}")
//     public ResponseEntity<Map<String, Object>> updateEmployee(@PathVariable Long id, @Valid @RequestBody Employee employeeDetails) {
//         try {
//             Employee updated = employeeService.updateEmployee(id, employeeDetails);
//             if (updated == null) {
//                 Map<String, Object> errorResponse = new HashMap<>();
//                 errorResponse.put("success", false);
//                 errorResponse.put("message", "Employee not found");
//                 return ResponseEntity.status(404).body(errorResponse);
//             }
            
//             Map<String, Object> response = new HashMap<>();
//             response.put("success", true);
//             response.put("message", "Employee updated successfully");
            
//             return ResponseEntity.ok(response);
//         } catch (Exception e) {
//             Map<String, Object> errorResponse = new HashMap<>();
//             errorResponse.put("success", false);
//             errorResponse.put("message", e.getMessage());
//             return ResponseEntity.status(400).body(errorResponse);
//         }
//     }

//     @DeleteMapping("/{id}")
//     public ResponseEntity<Map<String, Object>> deleteEmployee(@PathVariable Long id) {
//         try {
//             employeeService.deleteEmployee(id);
//             Map<String, Object> response = new HashMap<>();
//             response.put("success", true);
//             response.put("message", "Employee deleted successfully");
//             return ResponseEntity.ok(response);
//         } catch (Exception e) {
//             Map<String, Object> errorResponse = new HashMap<>();
//             errorResponse.put("success", false);
//             errorResponse.put("message", e.getMessage());
//             return ResponseEntity.status(400).body(errorResponse);
//         }
//     }
// }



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
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"},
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

    // ── Helper: map Employee → EmployeeSimpleDTO (all fields) ─────────────────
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
        dto.setDateOfBirth(emp.getDateOfBirth());           // ← was missing
        dto.setSalary(emp.getSalary());
        dto.setBasicSalary(emp.getBasicSalary());           // ← was missing
        dto.setAllowances(emp.getAllowances());              // ← was missing
        dto.setDeductions(emp.getDeductions());              // ← was missing
        dto.setEmploymentType(emp.getEmploymentType());
        dto.setGender(emp.getGender());
        dto.setNationalId(emp.getNationalId());             // ← was missing
        dto.setEmployeeCode(emp.getEmployeeCode());         // ← was missing
        dto.setProfilePicture(emp.getProfilePicture());     // ← was missing (avatars & edit dialog)
        dto.setCityOfResidence(emp.getCityOfResidence());
        dto.setResidentialAddress(emp.getResidentialAddress());
        dto.setNextOfKinName(emp.getNextOfKinName());
        dto.setNextOfKinRelationship(emp.getNextOfKinRelationship());
        dto.setNextOfKinPhone(emp.getNextOfKinPhone());
        dto.setNextOfKinAddress(emp.getNextOfKinAddress());
        dto.setStatus(emp.getStatus() != null ? emp.getStatus() : "Active");

        if (emp.getBranch() != null) {
            dto.setBranchId(emp.getBranch().getBranchId());
            dto.setBranchName(emp.getBranch().getBranchName());
        }

        if (emp.getAssignedVehicle() != null) {
            dto.setAssignedVehicleId(emp.getAssignedVehicle().getVehicleId());
            dto.setVehicleRegistrationNumber(emp.getAssignedVehicle().getRegistrationNumber());
        }

        return dto;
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
    // Accept CreateEmployeeRequest (same JSON shape the frontend sends) instead
    // of the raw Employee JPA entity, which cannot be cleanly deserialized.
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