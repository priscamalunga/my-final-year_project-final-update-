

// package com.Ritco_HRMS.dto;

// import jakarta.validation.constraints.Email;
// import jakarta.validation.constraints.NotBlank;
// import jakarta.validation.constraints.NotNull;
// import lombok.Data;
// import lombok.NoArgsConstructor;
// import lombok.AllArgsConstructor;

// import java.math.BigDecimal;
// import java.time.LocalDate;

// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// public class CreateEmployeeRequest {

//     // ── Personal Information (required) ──────────────────────────────────────
//     @NotBlank(message = "First name is required")
//     private String firstName;

//     @NotBlank(message = "Last name is required")
//     private String lastName;

//     private String middleName;

//     @NotBlank(message = "Email is required")
//     @Email(message = "Invalid email format")
//     private String email;

//     @NotBlank(message = "Phone number is required")
//     private String phoneNumber1;

//     private String phoneNumber2;

//     @NotBlank(message = "Gender is required")
//     private String gender;

//     @NotNull(message = "Date of birth is required")
//     private LocalDate dateOfBirth;

//     // ── Job Information (required) ────────────────────────────────────────────
//     @NotBlank(message = "Job title / position is required")
//     private String jobTitle;

//     @NotBlank(message = "Department is required")
//     private String department;

//     @NotBlank(message = "Employment type is required")
//     private String employmentType;      // Full-time | Part-time | Contract

//     @NotNull(message = "Date of hire is required")
//     private LocalDate startDate;

//     // ── Salary ────────────────────────────────────────────────────────────────
//     private BigDecimal salary;
//     private BigDecimal basicSalary;
//     private BigDecimal allowances;
//     private BigDecimal deductions;

//     // ── Branch (critical) ─────────────────────────────────────────────────────
//     @NotNull(message = "Branch assignment is required")
//     private Long branchId;

//     // ── Identity ──────────────────────────────────────────────────────────────
//     private String nationalId;
//     private String employeeCode;

//     // ── Photo (mandatory – Base64 captured from camera) ───────────────────────
//     @NotBlank(message = "Employee photo is required")
//     private String profilePicture;

//     // ── Address ───────────────────────────────────────────────────────────────
//     private String cityOfResidence;
//     private String residentialAddress;

//     // ── Next of Kin ───────────────────────────────────────────────────────────
//     private String nextOfKinName;
//     private String nextOfKinRelationship;
//     private String nextOfKinPhone;
//     private String nextOfKinAddress;
// }


package com.Ritco_HRMS.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public class CreateEmployeeRequest {
    
    @NotBlank(message = "First name is required")
    private String firstName;
    
    @NotBlank(message = "Last name is required")
    private String lastName;
    
    private String middleName;
    
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;
    
    private String phoneNumber1;
    private String phoneNumber2;
    private String gender;
    private String dateOfBirth;
    private String jobTitle;
    private String department;
    private String employmentType;
    private String startDate;
    private Double basicSalary;
    private Double allowances;
    private Double deductions;
    private String nationalId;
    private String employeeCode;
    private String profilePicture;
    private String cityOfResidence;
    private String residentialAddress;
    private String nextOfKinName;
    private String nextOfKinRelationship;
    private String nextOfKinPhone;
    private String nextOfKinAddress;
    private Long branchId;
    
    // For backward compatibility
    private Double salary;

    // Getters and setters
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    
    public String getMiddleName() { return middleName; }
    public void setMiddleName(String middleName) { this.middleName = middleName; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public String getPhoneNumber1() { return phoneNumber1; }
    public void setPhoneNumber1(String phoneNumber1) { this.phoneNumber1 = phoneNumber1; }
    
    public String getPhoneNumber2() { return phoneNumber2; }
    public void setPhoneNumber2(String phoneNumber2) { this.phoneNumber2 = phoneNumber2; }
    
    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }
    
    public String getDateOfBirth() { return dateOfBirth; }
    public void setDateOfBirth(String dateOfBirth) { this.dateOfBirth = dateOfBirth; }
    
    public String getJobTitle() { return jobTitle; }
    public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }
    
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    
    public String getEmploymentType() { return employmentType; }
    public void setEmploymentType(String employmentType) { this.employmentType = employmentType; }
    
    public String getStartDate() { return startDate; }
    public void setStartDate(String startDate) { this.startDate = startDate; }
    
    public Double getBasicSalary() { return basicSalary; }
    public void setBasicSalary(Double basicSalary) { this.basicSalary = basicSalary; }
    
    public Double getAllowances() { return allowances; }
    public void setAllowances(Double allowances) { this.allowances = allowances; }
    
    public Double getDeductions() { return deductions; }
    public void setDeductions(Double deductions) { this.deductions = deductions; }
    
    public String getNationalId() { return nationalId; }
    public void setNationalId(String nationalId) { this.nationalId = nationalId; }
    
    public String getEmployeeCode() { return employeeCode; }
    public void setEmployeeCode(String employeeCode) { this.employeeCode = employeeCode; }
    
    public String getProfilePicture() { return profilePicture; }
    public void setProfilePicture(String profilePicture) { this.profilePicture = profilePicture; }
    
    public String getCityOfResidence() { return cityOfResidence; }
    public void setCityOfResidence(String cityOfResidence) { this.cityOfResidence = cityOfResidence; }
    
    public String getResidentialAddress() { return residentialAddress; }
    public void setResidentialAddress(String residentialAddress) { this.residentialAddress = residentialAddress; }
    
    public String getNextOfKinName() { return nextOfKinName; }
    public void setNextOfKinName(String nextOfKinName) { this.nextOfKinName = nextOfKinName; }
    
    public String getNextOfKinRelationship() { return nextOfKinRelationship; }
    public void setNextOfKinRelationship(String nextOfKinRelationship) { this.nextOfKinRelationship = nextOfKinRelationship; }
    
    public String getNextOfKinPhone() { return nextOfKinPhone; }
    public void setNextOfKinPhone(String nextOfKinPhone) { this.nextOfKinPhone = nextOfKinPhone; }
    
    public String getNextOfKinAddress() { return nextOfKinAddress; }
    public void setNextOfKinAddress(String nextOfKinAddress) { this.nextOfKinAddress = nextOfKinAddress; }
    
    public Long getBranchId() { return branchId; }
    public void setBranchId(Long branchId) { this.branchId = branchId; }
    
    public Double getSalary() { return salary; }
    public void setSalary(Double salary) { this.salary = salary; }
}