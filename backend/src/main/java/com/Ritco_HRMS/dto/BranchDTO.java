package com.Ritco_HRMS.dto;

import lombok.Data;

@Data
public class BranchDTO {
    private Long branchId;
    private String branchName;
    private String location;
    private String manager;
    private Integer totalEmployees;
    private Integer totalVehicles;
    private String reportsOrNotes;
    private String phone;
    private String email;
    private String status;
}