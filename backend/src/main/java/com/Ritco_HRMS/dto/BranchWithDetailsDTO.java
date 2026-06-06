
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