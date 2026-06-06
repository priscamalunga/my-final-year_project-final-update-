

// package com.Ritco_HRMS.model;

// import jakarta.persistence.*;
// import lombok.*;
// import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
// import com.fasterxml.jackson.annotation.JsonInclude;

// import java.math.BigDecimal;
// import java.time.LocalDate;

// @Entity
// @Table(name = "employees")
// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @JsonInclude(JsonInclude.Include.NON_NULL)
// public class Employee {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     @Column(name = "employee_id")
//     private Long employeeId;

//     @ManyToOne(fetch = FetchType.LAZY)
//     @JoinColumn(name = "branch_id")
//     @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "employees", "vehicles"})
//     private Branch branch;

//     @OneToOne(fetch = FetchType.LAZY)
//     @JoinColumn(name = "assigned_vehicle_id")
//     @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "assignedTo", "branch"})
//     private Vehicle assignedVehicle;

//     // ── Personal Information ──────────────────────────────────────────────────
//     private String firstName;
//     private String lastName;
//     private String middleName;
//     private String email;
//     private String phoneNumber1;
//     private String phoneNumber2;
//     private String gender;
//     private LocalDate dateOfBirth;

//     // ── Job Information ───────────────────────────────────────────────────────
//     private String department;
//     private String jobTitle;
    
//     // ADD THESE FIELDS - For compatibility with repository queries
//     private String position;  // Same as jobTitle
//     private String role;      // For role-based targeting
    
//     private LocalDate startDate;
//     private BigDecimal salary;
//     private String employmentType;

//     // ── Financial ─────────────────────────────────────────────────────────────
//     @Column(precision = 15, scale = 2)
//     private BigDecimal basicSalary;
//     @Column(precision = 15, scale = 2)
//     private BigDecimal allowances;
//     @Column(precision = 15, scale = 2)
//     private BigDecimal deductions;

//     // ── Address ───────────────────────────────────────────────────────────────
//     private String cityOfResidence;
//     private String residentialAddress;

//     // ── Emergency / Next of Kin ────────────────────────────────────────────────
//     private String nextOfKinName;
//     private String nextOfKinRelationship;
//     private String nextOfKinPhone;
//     private String nextOfKinAddress;

//     // ── Identity ──────────────────────────────────────────────────────────────
//     private String nationalId;
//     private String employeeCode;

//     // ── Photo ───────────────────────────────────────────────────────────────
//     @Column(columnDefinition = "TEXT")
//     private String profilePicture;

//     // ── Status ────────────────────────────────────────────────────────────────
//     private String status = "Active";

//     // ==================== ADDED METHOD ====================
//     /**
//      * Get primary phone number (returns phoneNumber1 if available, otherwise phoneNumber2)
//      */
//     public String getPhone() {
//         return (phoneNumber1 != null && !phoneNumber1.isEmpty()) ? phoneNumber1 : phoneNumber2;
//     }

//     // ── Custom helpers ────────────────────────────────────────────────────────
//     public String getFullName() {
//         StringBuilder sb = new StringBuilder();
//         if (firstName != null) sb.append(firstName);
//         if (middleName != null && !middleName.isBlank()) sb.append(" ").append(middleName);
//         if (lastName != null) sb.append(" ").append(lastName);
//         return sb.toString().trim();
//     }

//     public Long getBranchId()   { return branch != null ? branch.getBranchId() : null; }
//     public Long getVehicleId()  { return assignedVehicle != null ? assignedVehicle.getVehicleId() : null; }
//     public boolean hasVehicleAssigned() { return assignedVehicle != null; }
//     public boolean hasBranchAssigned()  { return branch != null; }

//     public String getStatusBadge() {
//         if (status == null) return "bg-gray-100 text-gray-800";
//         return switch (status.toLowerCase()) {
//             case "active"     -> "bg-green-100 text-green-800";
//             case "inactive"   -> "bg-gray-100 text-gray-800";
//             case "on leave"   -> "bg-yellow-100 text-yellow-800";
//             case "terminated" -> "bg-red-100 text-red-800";
//             default           -> "bg-blue-100 text-blue-800";
//         };
//     }

//     /** Convenience constructor used in tests */
//     public Employee(String firstName, String lastName, String email, String department) {
//         this.firstName  = firstName;
//         this.lastName   = lastName;
//         this.email      = email;
//         this.department = department;
//     }
// }



// src/main/java/com/Ritco_HRMS/model/Employee.java
package com.Ritco_HRMS.model;

import jakarta.persistence.*;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "employees")
@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "employee_id")
    private Long employeeId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "branch_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "employees", "vehicles"})
    private Branch branch;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assigned_vehicle_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "assignedTo", "branch"})
    private Vehicle assignedVehicle;

    // ── Personal Information ──────────────────────────────────────────────────
    private String firstName;
    private String lastName;
    private String middleName;
    private String email;
    private String phoneNumber1;
    private String phoneNumber2;
    private String gender;
    private LocalDate dateOfBirth;

    // ── Job Information ───────────────────────────────────────────────────────
    private String department;
    private String jobTitle;
    private String position;  // Same as jobTitle
    private String role;      // For role-based targeting
    private LocalDate startDate;
    private BigDecimal salary;
    private String employmentType;

    // ── Financial ─────────────────────────────────────────────────────────────
    @Column(precision = 15, scale = 2)
    private BigDecimal basicSalary;
    @Column(precision = 15, scale = 2)
    private BigDecimal allowances;
    @Column(precision = 15, scale = 2)
    private BigDecimal deductions;

    // ── Address ───────────────────────────────────────────────────────────────
    private String cityOfResidence;
    private String residentialAddress;

    // ── Emergency / Next of Kin ────────────────────────────────────────────────
    private String nextOfKinName;
    private String nextOfKinRelationship;
    private String nextOfKinPhone;
    private String nextOfKinAddress;

    // ── Identity ──────────────────────────────────────────────────────────────
    private String nationalId;
    private String employeeCode;

    // ── Photo ───────────────────────────────────────────────────────────────
    @Column(columnDefinition = "TEXT")
    private String profilePicture;

    // ── Status ────────────────────────────────────────────────────────────────
    private String status = "Active";

    // ── ANNUAL LEAVE BALANCE (ADD THIS FIELD) ─────────────────────────────────
    @Column(name = "annual_leave_balance", columnDefinition = "INT DEFAULT 30")
    private Integer annualLeaveBalance = 30;

    // ==================== GETTERS / SETTERS ====================
    public String getPhone() {
        return (phoneNumber1 != null && !phoneNumber1.isEmpty()) ? phoneNumber1 : phoneNumber2;
    }

    public String getFullName() {
        StringBuilder sb = new StringBuilder();
        if (firstName != null) sb.append(firstName);
        if (middleName != null && !middleName.isBlank()) sb.append(" ").append(middleName);
        if (lastName != null) sb.append(" ").append(lastName);
        return sb.toString().trim();
    }

    public Long getBranchId()   { return branch != null ? branch.getBranchId() : null; }
    public Long getVehicleId()  { return assignedVehicle != null ? assignedVehicle.getVehicleId() : null; }
    public boolean hasVehicleAssigned() { return assignedVehicle != null; }
    public boolean hasBranchAssigned()  { return branch != null; }

    public String getStatusBadge() {
        if (status == null) return "bg-gray-100 text-gray-800";
        return switch (status.toLowerCase()) {
            case "active"     -> "bg-green-100 text-green-800";
            case "inactive"   -> "bg-gray-100 text-gray-800";
            case "on leave"   -> "bg-yellow-100 text-yellow-800";
            case "terminated" -> "bg-red-100 text-red-800";
            default           -> "bg-blue-100 text-blue-800";
        };
    }

    public Employee(String firstName, String lastName, String email, String department) {
        this.firstName  = firstName;
        this.lastName   = lastName;
        this.email      = email;
        this.department = department;
    }
}