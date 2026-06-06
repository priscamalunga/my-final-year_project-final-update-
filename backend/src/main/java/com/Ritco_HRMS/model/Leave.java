
// package com.Ritco_HRMS.model;

// import jakarta.persistence.*;
// import lombok.*;
// import java.time.LocalDate;

// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Entity
// @Table(name = "leaves")
// public class Leave {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long leaveId;

//     private String employeeName;
//     private String employeeId;
//     private String leaveType;           
//     private LocalDate startDate;
//     private LocalDate endDate;
//     private Integer totalDays;
//     private String reason;
//     private String status = "Pending";  
//     private LocalDate appliedOn = LocalDate.now();
//     private String approverName;
//     private String approverComments;
//     private String attachmentPath;      
//     private Boolean remunerationDuringLeave = true;

//     // Make sure you have getters for all fields
//     public Long getLeaveId() { return leaveId; }
//     public void setLeaveId(Long leaveId) { this.leaveId = leaveId; }
    
//     public String getEmployeeName() { return employeeName; }
//     public void setEmployeeName(String employeeName) { this.employeeName = employeeName; }
    
//     public String getEmployeeId() { return employeeId; }
//     public void setEmployeeId(String employeeId) { this.employeeId = employeeId; }
    
//     public String getLeaveType() { return leaveType; }
//     public void setLeaveType(String leaveType) { this.leaveType = leaveType; }
    
//     public LocalDate getStartDate() { return startDate; }
//     public void setStartDate(LocalDate startDate) { this.startDate = startDate; }
    
//     public LocalDate getEndDate() { return endDate; }
//     public void setEndDate(LocalDate endDate) { this.endDate = endDate; }
    
//     public Integer getTotalDays() { return totalDays; }
//     public void setTotalDays(Integer totalDays) { this.totalDays = totalDays; }
    
//     public String getReason() { return reason; }
//     public void setReason(String reason) { this.reason = reason; }
    
//     public String getStatus() { return status; }
//     public void setStatus(String status) { this.status = status; }
    
//     public LocalDate getAppliedOn() { return appliedOn; }
//     public void setAppliedOn(LocalDate appliedOn) { this.appliedOn = appliedOn; }
    
//     public String getApproverName() { return approverName; }
//     public void setApproverName(String approverName) { this.approverName = approverName; }
    
//     public String getApproverComments() { return approverComments; }
//     public void setApproverComments(String approverComments) { this.approverComments = approverComments; }
    
//     public String getAttachmentPath() { return attachmentPath; }
//     public void setAttachmentPath(String attachmentPath) { this.attachmentPath = attachmentPath; }
    
//     public Boolean getRemunerationDuringLeave() { return remunerationDuringLeave; }
//     public void setRemunerationDuringLeave(Boolean remunerationDuringLeave) { 
//         this.remunerationDuringLeave = remunerationDuringLeave; 
//     }
// }


// src/main/java/com/Ritco_HRMS/model/Leave.java
package com.Ritco_HRMS.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "leaves")
public class Leave {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long leaveId;

    private String employeeName;
    private String employeeId;
    private String leaveType;           
    private LocalDate startDate;
    private LocalDate endDate;
    private Integer totalDays;
    private String reason;
    private String status = "Pending";  
    private LocalDate appliedOn = LocalDate.now();
    private String approverName;
    private String approverComments;
    private String attachmentPath;      
    private Boolean remunerationDuringLeave = true;

    // ADD THIS FIELD - Tracks if leave should deduct from annual balance
    @Column(name = "deduct_from_annual_balance")
    private Boolean deductFromAnnualBalance = false;

    // Getters and Setters
    public Long getLeaveId() { return leaveId; }
    public void setLeaveId(Long leaveId) { this.leaveId = leaveId; }
    
    public String getEmployeeName() { return employeeName; }
    public void setEmployeeName(String employeeName) { this.employeeName = employeeName; }
    
    public String getEmployeeId() { return employeeId; }
    public void setEmployeeId(String employeeId) { this.employeeId = employeeId; }
    
    public String getLeaveType() { return leaveType; }
    public void setLeaveType(String leaveType) { this.leaveType = leaveType; }
    
    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }
    
    public LocalDate getEndDate() { return endDate; }
    public void setEndDate(LocalDate endDate) { this.endDate = endDate; }
    
    public Integer getTotalDays() { return totalDays; }
    public void setTotalDays(Integer totalDays) { this.totalDays = totalDays; }
    
    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }
    
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    
    public LocalDate getAppliedOn() { return appliedOn; }
    public void setAppliedOn(LocalDate appliedOn) { this.appliedOn = appliedOn; }
    
    public String getApproverName() { return approverName; }
    public void setApproverName(String approverName) { this.approverName = approverName; }
    
    public String getApproverComments() { return approverComments; }
    public void setApproverComments(String approverComments) { this.approverComments = approverComments; }
    
    public String getAttachmentPath() { return attachmentPath; }
    public void setAttachmentPath(String attachmentPath) { this.attachmentPath = attachmentPath; }
    
    public Boolean getRemunerationDuringLeave() { return remunerationDuringLeave; }
    public void setRemunerationDuringLeave(Boolean remunerationDuringLeave) { 
        this.remunerationDuringLeave = remunerationDuringLeave; 
    }
    
    public Boolean getDeductFromAnnualBalance() { return deductFromAnnualBalance; }
    public void setDeductFromAnnualBalance(Boolean deductFromAnnualBalance) { 
        this.deductFromAnnualBalance = deductFromAnnualBalance; 
    }
}