

package com.Ritco_HRMS.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateEmployeeRequest {

    // ── Personal Information (required) ──────────────────────────────────────
    @NotBlank(message = "First name is required")
    private String firstName;

    @NotBlank(message = "Last name is required")
    private String lastName;

    private String middleName;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Phone number is required")
    private String phoneNumber1;

    private String phoneNumber2;

    @NotBlank(message = "Gender is required")
    private String gender;

    @NotNull(message = "Date of birth is required")
    private LocalDate dateOfBirth;

    // ── Job Information (required) ────────────────────────────────────────────
    @NotBlank(message = "Job title / position is required")
    private String jobTitle;

    @NotBlank(message = "Department is required")
    private String department;

    @NotBlank(message = "Employment type is required")
    private String employmentType;      // Full-time | Part-time | Contract

    @NotNull(message = "Date of hire is required")
    private LocalDate startDate;

    // ── Salary ────────────────────────────────────────────────────────────────
    private BigDecimal salary;
    private BigDecimal basicSalary;
    private BigDecimal allowances;
    private BigDecimal deductions;

    // ── Branch (critical) ─────────────────────────────────────────────────────
    @NotNull(message = "Branch assignment is required")
    private Long branchId;

    // ── Identity ──────────────────────────────────────────────────────────────
    private String nationalId;
    private String employeeCode;

    // ── Photo (mandatory – Base64 captured from camera) ───────────────────────
    @NotBlank(message = "Employee photo is required")
    private String profilePicture;

    // ── Address ───────────────────────────────────────────────────────────────
    private String cityOfResidence;
    private String residentialAddress;

    // ── Next of Kin ───────────────────────────────────────────────────────────
    private String nextOfKinName;
    private String nextOfKinRelationship;
    private String nextOfKinPhone;
    private String nextOfKinAddress;
}