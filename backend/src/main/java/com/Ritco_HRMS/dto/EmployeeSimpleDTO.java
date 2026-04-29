
package com.Ritco_HRMS.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class EmployeeSimpleDTO {

    // ── Identity ──────────────────────────────────────────────────────────────
    private Long   employeeId;
    private String employeeCode;
    private String nationalId;

    // ── Personal ──────────────────────────────────────────────────────────────
    private String    firstName;
    private String    lastName;
    private String    middleName;
    private String    email;
    private String    phoneNumber1;
    private String    phoneNumber2;
    private String    gender;
    private LocalDate dateOfBirth;

    // ── Job ───────────────────────────────────────────────────────────────────
    private String    department;
    private String    jobTitle;
    private String    employmentType;
    private LocalDate startDate;

    // ── Salary ────────────────────────────────────────────────────────────────
    private BigDecimal salary;
    private BigDecimal basicSalary;
    private BigDecimal allowances;
    private BigDecimal deductions;

    // ── Address ───────────────────────────────────────────────────────────────
    private String cityOfResidence;
    private String residentialAddress;

    // ── Emergency ─────────────────────────────────────────────────────────────
    private String nextOfKinName;
    private String nextOfKinRelationship;
    private String nextOfKinPhone;
    private String nextOfKinAddress;

    // ── Status ────────────────────────────────────────────────────────────────
    private String status;

    // ── Photo ─────────────────────────────────────────────────────────────────
    private String profilePicture;   // Base64

    // ── Branch ────────────────────────────────────────────────────────────────
    private Long   branchId;
    private String branchName;

    // ── Vehicle ───────────────────────────────────────────────────────────────
    private Long   assignedVehicleId;
    private String vehicleRegistrationNumber;

    // ── Constructor ───────────────────────────────────────────────────────────
    public EmployeeSimpleDTO() {}

    // ── Getters & Setters ─────────────────────────────────────────────────────
    public Long   getEmployeeId()   { return employeeId; }
    public void   setEmployeeId(Long v)   { this.employeeId = v; }

    public String getEmployeeCode() { return employeeCode; }
    public void   setEmployeeCode(String v) { this.employeeCode = v; }

    public String getNationalId()   { return nationalId; }
    public void   setNationalId(String v) { this.nationalId = v; }

    public String getFirstName()    { return firstName; }
    public void   setFirstName(String v)  { this.firstName = v; }

    public String getLastName()     { return lastName; }
    public void   setLastName(String v)   { this.lastName = v; }

    public String getMiddleName()   { return middleName; }
    public void   setMiddleName(String v) { this.middleName = v; }

    public String getEmail()        { return email; }
    public void   setEmail(String v)      { this.email = v; }

    public String getPhoneNumber1() { return phoneNumber1; }
    public void   setPhoneNumber1(String v) { this.phoneNumber1 = v; }

    public String getPhoneNumber2() { return phoneNumber2; }
    public void   setPhoneNumber2(String v) { this.phoneNumber2 = v; }

    public String    getGender()      { return gender; }
    public void      setGender(String v) { this.gender = v; }

    public LocalDate getDateOfBirth() { return dateOfBirth; }
    public void      setDateOfBirth(LocalDate v) { this.dateOfBirth = v; }

    public String    getDepartment()  { return department; }
    public void      setDepartment(String v) { this.department = v; }

    public String    getJobTitle()    { return jobTitle; }
    public void      setJobTitle(String v) { this.jobTitle = v; }

    public String    getEmploymentType() { return employmentType; }
    public void      setEmploymentType(String v) { this.employmentType = v; }

    public LocalDate getStartDate()   { return startDate; }
    public void      setStartDate(LocalDate v) { this.startDate = v; }

    public BigDecimal getSalary()      { return salary; }
    public void       setSalary(BigDecimal v) { this.salary = v; }

    public BigDecimal getBasicSalary() { return basicSalary; }
    public void       setBasicSalary(BigDecimal v) { this.basicSalary = v; }

    public BigDecimal getAllowances()  { return allowances; }
    public void       setAllowances(BigDecimal v) { this.allowances = v; }

    public BigDecimal getDeductions()  { return deductions; }
    public void       setDeductions(BigDecimal v) { this.deductions = v; }

    public String getCityOfResidence()   { return cityOfResidence; }
    public void   setCityOfResidence(String v) { this.cityOfResidence = v; }

    public String getResidentialAddress()  { return residentialAddress; }
    public void   setResidentialAddress(String v) { this.residentialAddress = v; }

    public String getNextOfKinName()         { return nextOfKinName; }
    public void   setNextOfKinName(String v) { this.nextOfKinName = v; }

    public String getNextOfKinRelationship()         { return nextOfKinRelationship; }
    public void   setNextOfKinRelationship(String v) { this.nextOfKinRelationship = v; }

    public String getNextOfKinPhone()         { return nextOfKinPhone; }
    public void   setNextOfKinPhone(String v) { this.nextOfKinPhone = v; }

    public String getNextOfKinAddress()         { return nextOfKinAddress; }
    public void   setNextOfKinAddress(String v) { this.nextOfKinAddress = v; }

    public String getStatus()  { return status; }
    public void   setStatus(String v) { this.status = v; }

    public String getProfilePicture()  { return profilePicture; }
    public void   setProfilePicture(String v) { this.profilePicture = v; }

    public Long   getBranchId()    { return branchId; }
    public void   setBranchId(Long v) { this.branchId = v; }

    public String getBranchName()  { return branchName; }
    public void   setBranchName(String v) { this.branchName = v; }

    public Long   getAssignedVehicleId() { return assignedVehicleId; }
    public void   setAssignedVehicleId(Long v) { this.assignedVehicleId = v; }

    public String getVehicleRegistrationNumber() { return vehicleRegistrationNumber; }
    public void   setVehicleRegistrationNumber(String v) { this.vehicleRegistrationNumber = v; }
}