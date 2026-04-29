

// package com.Ritco_HRMS.dto;

// import lombok.AllArgsConstructor;
// import lombok.Data;
// import lombok.NoArgsConstructor;
// import java.util.List;

// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// public class BranchWithDetailsDTO {
//     private Long branchId;
//     private String branchName;
//     private String location;
//     private String manager;
//     private Integer totalEmployees;
//     private Integer totalVehicles;
//     private String reportsOrNotes;
//     private String phone;
//     private String email;
//     private String status;
//     private List<EmployeeDTO> employees;
//     private List<VehicleDTO> vehicles;

//     // ==================== EXPLICIT GETTERS & SETTERS ====================
    
//     public Long getBranchId() { return branchId; }
//     public void setBranchId(Long branchId) { this.branchId = branchId; }

//     public String getBranchName() { return branchName; }
//     public void setBranchName(String branchName) { this.branchName = branchName; }

//     public String getLocation() { return location; }
//     public void setLocation(String location) { this.location = location; }

//     public String getManager() { return manager; }
//     public void setManager(String manager) { this.manager = manager; }

//     public Integer getTotalEmployees() { return totalEmployees; }
//     public void setTotalEmployees(Integer totalEmployees) { this.totalEmployees = totalEmployees; }

//     public Integer getTotalVehicles() { return totalVehicles; }
//     public void setTotalVehicles(Integer totalVehicles) { this.totalVehicles = totalVehicles; }

//     public String getReportsOrNotes() { return reportsOrNotes; }
//     public void setReportsOrNotes(String reportsOrNotes) { this.reportsOrNotes = reportsOrNotes; }

//     public String getPhone() { return phone; }
//     public void setPhone(String phone) { this.phone = phone; }

//     public String getEmail() { return email; }
//     public void setEmail(String email) { this.email = email; }

//     public String getStatus() { return status; }
//     public void setStatus(String status) { this.status = status; }

//     public List<EmployeeDTO> getEmployees() { return employees; }
//     public void setEmployees(List<EmployeeDTO> employees) { this.employees = employees; }

//     public List<VehicleDTO> getVehicles() { return vehicles; }
//     public void setVehicles(List<VehicleDTO> vehicles) { this.vehicles = vehicles; }
// }

package com.Ritco_HRMS.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BranchWithDetailsDTO {

    private Long branchId;
    private String branchName;
    private String branchCode;       // e.g. "KGL-001", "NOR-002"
    private String location;
    private String manager;
    private Integer totalEmployees;
    private Integer totalVehicles;
    private String reportsOrNotes;
    private String phone;
    private String email;
    private String status;

    private List<EmployeeDTO> employees;
    private List<VehicleDTO>  vehicles;
}