package com.Ritco_HRMS.dto;

import lombok.Data;

@Data
public class AssignmentRequestDTO {
    private Long branchId;
    private Long employeeId;
    private Long vehicleId;
    private String action;
    
    // In your AssignmentRequestDTO class, ensure these getters exist
public Long getBranchId() {
    return branchId;
}

public Long getEmployeeId() {
    return employeeId;
}

public Long getVehicleId() {
    return vehicleId;
}// "ASSIGN" or "UNASSIGN"

}