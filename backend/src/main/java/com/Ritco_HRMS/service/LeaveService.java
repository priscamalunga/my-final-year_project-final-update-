
// package com.Ritco_HRMS.service;

// import com.Ritco_HRMS.model.Leave;
// import com.Ritco_HRMS.model.Employee;
// import com.Ritco_HRMS.repository.LeaveRepository;
// import com.Ritco_HRMS.repository.EmployeeRepository;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;

// import java.util.List;
// import java.util.Optional;

// @Service
// public class LeaveService {

//     @Autowired
//     private LeaveRepository leaveRepository;

//     @Autowired
//     private EmployeeRepository employeeRepository;

//     @Autowired
//     private EmailService emailService;

//     public List<Leave> getAllLeaves() { 
//         return leaveRepository.findAll(); 
//     }
    
//     public Leave getLeaveById(Long id) { 
//         return leaveRepository.findById(id).orElse(null); 
//     }
    
//     public Leave createLeave(Leave leave) { 
//         // Set initial status
//         leave.setStatus("Pending");
//         leave.setAppliedOn(java.time.LocalDate.now());
//         return leaveRepository.save(leave); 
//     }

//     public Leave approveLeave(Long id, String approverName, String comments) {
//         Optional<Leave> leaveOpt = leaveRepository.findById(id);
//         if (leaveOpt.isPresent()) {
//             Leave leave = leaveOpt.get();
//             leave.setStatus("Approved");
//             leave.setApproverName(approverName);
//             leave.setApproverComments(comments);
            
//             Leave updatedLeave = leaveRepository.save(leave);
            
//             // Send approval email notification
//             sendLeaveNotificationEmail(updatedLeave, "Approved");
            
//             return updatedLeave;
//         }
//         return null;
//     }

//     public Leave rejectLeave(Long id, String approverName, String comments) {
//         Optional<Leave> leaveOpt = leaveRepository.findById(id);
//         if (leaveOpt.isPresent()) {
//             Leave leave = leaveOpt.get();
//             leave.setStatus("Rejected");
//             leave.setApproverName(approverName);
//             leave.setApproverComments(comments);
            
//             Leave updatedLeave = leaveRepository.save(leave);
            
//             // Send rejection email notification
//             sendLeaveNotificationEmail(updatedLeave, "Rejected");
            
//             return updatedLeave;
//         }
//         return null;
//     }

//     public void deleteLeave(Long id) { 
//         leaveRepository.deleteById(id); 
//     }
    
//     public List<Leave> getPendingLeaves() { 
//         return leaveRepository.findByStatus("Pending"); 
//     }

//     // Improved email notification method
//     private void sendLeaveNotificationEmail(Leave leave, String action) {
//         try {
//             String employeeId = leave.getEmployeeId();
            
//             // Try to parse employeeId to Long
//             Long empId;
//             try {
//                 empId = Long.parseLong(employeeId);
//             } catch (NumberFormatException e) {
//                 System.out.println("Invalid employeeId format: " + employeeId);
//                 return;
//             }
            
//             Optional<Employee> employeeOpt = employeeRepository.findByEmployeeId(empId);
            
//             if (employeeOpt.isPresent()) {
//                 Employee employee = employeeOpt.get();
//                 String employeeEmail = employee.getEmail();
//                 String employeeName = leave.getEmployeeName();
//                 String leaveType = leave.getLeaveType();
//                 String startDate = leave.getStartDate().toString();
//                 String endDate = leave.getEndDate().toString();
//                 String approverComments = leave.getApproverComments() != null ? 
//                     "\n\nApprover Comments: " + leave.getApproverComments() : "";
                
//                 String subject = String.format("Leave Request %s - Ritco HRMS", action);
//                 String body;
                
//                 if ("Approved".equalsIgnoreCase(action)) {
//                     body = String.format(
//                         "Dear %s,\n\n" +
//                         "Your leave request has been APPROVED.\n\n" +
//                         "Leave Details:\n" +
//                         "• Type: %s\n" +
//                         "• Period: %s to %s\n" +
//                         "• Total Days: %d\n" +
//                         "• Status: Approved\n" +
//                         "• Approved by: %s%s\n\n" +
//                         "You can plan your leave accordingly. If you have any questions, please contact HR.\n\n" +
//                         "Best regards,\n" +
//                         "HR Department\n" +
//                         "Ritco Company",
//                         employeeName, leaveType, startDate, endDate, leave.getTotalDays(),
//                         leave.getApproverName(), approverComments
//                     );
//                 } else {
//                     body = String.format(
//                         "Dear %s,\n\n" +
//                         "Your leave request has been REJECTED.\n\n" +
//                         "Leave Details:\n" +
//                         "• Type: %s\n" +
//                         "• Period: %s to %s\n" +
//                         "• Total Days: %d\n" +
//                         "• Status: Rejected\n" +
//                         "• Rejected by: %s%s\n\n" +
//                         "Please contact your manager or HR department for more information.\n\n" +
//                         "Best regards,\n" +
//                         "HR Department\n" +
//                         "Ritco Company",
//                         employeeName, leaveType, startDate, endDate, leave.getTotalDays(),
//                         leave.getApproverName(), approverComments
//                     );
//                 }
                
//                 // Send email
//                 emailService.sendEmail(employeeEmail, subject, body);
//                 System.out.println("Leave notification email sent to: " + employeeEmail);
//             } else {
//                 System.out.println("Could not find employee for employeeId: " + employeeId);
//             }
//         } catch (Exception e) {
//             System.out.println("Failed to send leave notification email: " + e.getMessage());
//             e.printStackTrace();
//         }
//     }
// }

// src/main/java/com/Ritco_HRMS/service/LeaveService.java
package com.Ritco_HRMS.service;

import com.Ritco_HRMS.model.Leave;
import com.Ritco_HRMS.model.Employee;
import com.Ritco_HRMS.repository.LeaveRepository;
import com.Ritco_HRMS.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class LeaveService {

    @Autowired
    private LeaveRepository leaveRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private EmailService emailService;

    // Leave types that should NOT deduct from annual balance
    private static final List<String> NON_DEDUCTIBLE_LEAVE_TYPES = List.of(
        "Sick", "Maternity", "Compassionate", "Circumstantial", "Unpaid"
    );
    
    private static final String ANNUAL_LEAVE_TYPE = "Annual";

    // ==================== BASIC QUERIES ====================
    
    public List<Leave> getAllLeaves() { 
        return leaveRepository.findAll(); 
    }
    
    public Leave getLeaveById(Long id) { 
        return leaveRepository.findById(id).orElse(null); 
    }
    
    @Transactional
    public Leave createLeave(Leave leave) { 
        leave.setStatus("Pending");
        leave.setAppliedOn(LocalDate.now());
        
        // Determine if this leave should deduct from annual balance
        boolean shouldDeduct = ANNUAL_LEAVE_TYPE.equalsIgnoreCase(leave.getLeaveType());
        leave.setDeductFromAnnualBalance(shouldDeduct);
        
        return leaveRepository.save(leave); 
    }

    @Transactional
    public Leave approveLeave(Long id, String approverName, String comments) {
        Optional<Leave> leaveOpt = leaveRepository.findById(id);
        if (leaveOpt.isPresent()) {
            Leave leave = leaveOpt.get();
            
            if (!"Pending".equals(leave.getStatus())) {
                throw new IllegalStateException("Leave request already " + leave.getStatus());
            }
            
            leave.setStatus("Approved");
            leave.setApproverName(approverName);
            leave.setApproverComments(comments);
            
            // DEDUCT from annual balance if this is Annual leave
            if (Boolean.TRUE.equals(leave.getDeductFromAnnualBalance())) {
                boolean deducted = deductAnnualBalance(leave);
                if (!deducted) {
                    throw new IllegalStateException("Insufficient annual leave balance");
                }
            }
            
            Leave updatedLeave = leaveRepository.save(leave);
            sendLeaveNotificationEmail(updatedLeave, "Approved");
            
            return updatedLeave;
        }
        return null;
    }

    @Transactional
    public Leave rejectLeave(Long id, String approverName, String comments) {
        Optional<Leave> leaveOpt = leaveRepository.findById(id);
        if (leaveOpt.isPresent()) {
            Leave leave = leaveOpt.get();
            
            if ("Approved".equals(leave.getStatus()) && 
                Boolean.TRUE.equals(leave.getDeductFromAnnualBalance())) {
                restoreAnnualBalance(leave);
            }
            
            leave.setStatus("Rejected");
            leave.setApproverName(approverName);
            leave.setApproverComments(comments);
            
            Leave updatedLeave = leaveRepository.save(leave);
            sendLeaveNotificationEmail(updatedLeave, "Rejected");
            
            return updatedLeave;
        }
        return null;
    }
    
    // ==================== PAGINATION METHODS ====================
    
    public Page<Leave> getAllLeaves(Pageable pageable) {
        return leaveRepository.findAll(pageable);
    }
    
    public Page<Leave> getLeavesByStatus(String status, Pageable pageable) {
        return leaveRepository.findByStatus(status, pageable);
    }
    
    public Page<Leave> getLeavesByEmployeeId(String employeeId, Pageable pageable) {
        return leaveRepository.findByEmployeeId(employeeId, pageable);
    }
    
    public Page<Leave> getLeavesByEmployeeIdAndStatus(String employeeId, String status, Pageable pageable) {
        return leaveRepository.findByEmployeeIdAndStatus(employeeId, status, pageable);
    }
    
    public Page<Leave> searchLeaves(String searchTerm, Pageable pageable) {
        return leaveRepository.findByEmployeeNameContainingIgnoreCase(searchTerm, pageable);
    }
    
    public Page<Leave> getLeavesByStatusAndSearch(String status, String searchTerm, Pageable pageable) {
        return leaveRepository.findByStatusAndSearch(status, searchTerm, pageable);
    }
    
    // ==================== BALANCE MANAGEMENT METHODS ====================
    
    private boolean deductAnnualBalance(Leave leave) {
        try {
            Long empId = Long.parseLong(leave.getEmployeeId());
            int days = leave.getTotalDays();
            
            Optional<Employee> employeeOpt = employeeRepository.findByEmployeeId(empId);
            if (employeeOpt.isPresent()) {
                Employee employee = employeeOpt.get();
                int currentBalance = employee.getAnnualLeaveBalance() != null ? employee.getAnnualLeaveBalance() : 30;
                
                if (currentBalance >= days) {
                    employee.setAnnualLeaveBalance(currentBalance - days);
                    employeeRepository.save(employee);
                    System.out.println("✅ Deducted " + days + " days from " + employee.getFullName());
                    return true;
                } else {
                    System.out.println("❌ Insufficient balance for " + employee.getFullName());
                    return false;
                }
            }
            return false;
        } catch (NumberFormatException e) {
            System.err.println("Invalid employeeId format: " + leave.getEmployeeId());
            return false;
        }
    }
    
    private void restoreAnnualBalance(Leave leave) {
        try {
            Long empId = Long.parseLong(leave.getEmployeeId());
            int days = leave.getTotalDays();
            
            Optional<Employee> employeeOpt = employeeRepository.findByEmployeeId(empId);
            if (employeeOpt.isPresent()) {
                Employee employee = employeeOpt.get();
                int currentBalance = employee.getAnnualLeaveBalance() != null ? employee.getAnnualLeaveBalance() : 30;
                employee.setAnnualLeaveBalance(currentBalance + days);
                employeeRepository.save(employee);
                System.out.println("🔄 Restored " + days + " days to " + employee.getFullName());
            }
        } catch (NumberFormatException e) {
            System.err.println("Invalid employeeId format for restore: " + leave.getEmployeeId());
        }
    }
    
    public int getUsedAnnualLeaveDays(String employeeId) {
        List<Leave> approvedAnnualLeaves = leaveRepository.findApprovedAnnualLeavesByEmployeeId(employeeId);
        return approvedAnnualLeaves.stream()
            .filter(l -> Boolean.TRUE.equals(l.getDeductFromAnnualBalance()))
            .mapToInt(Leave::getTotalDays)
            .sum();
    }
    
    public int getRemainingAnnualLeaveBalance(String employeeId) {
        try {
            Long empId = Long.parseLong(employeeId);
            Optional<Employee> employeeOpt = employeeRepository.findByEmployeeId(empId);
            if (employeeOpt.isPresent()) {
                int used = getUsedAnnualLeaveDays(employeeId);
                int total = employeeOpt.get().getAnnualLeaveBalance() != null ? 
                            employeeOpt.get().getAnnualLeaveBalance() + used : 30;
                return total - used;
            }
            return 0;
        } catch (NumberFormatException e) {
            return 0;
        }
    }
    
    // ==================== COUNT METHODS ====================
    
    public long countByStatus(String status) {
        return leaveRepository.countByStatus(status);
    }
    
    public long countTotal() {
        return leaveRepository.count();
    }
    
    public long countByEmployeeIdAndStatus(String employeeId, String status) {
        return leaveRepository.countByEmployeeIdAndStatus(employeeId, status);
    }

    public List<Leave> getPendingLeaves() { 
        return leaveRepository.findByStatus("Pending"); 
    }
    
    public List<Leave> getLeavesByEmployeeId(String employeeId) {
        return leaveRepository.findByEmployeeId(employeeId);
    }

    public void deleteLeave(Long id) { 
        leaveRepository.deleteById(id); 
    }
    
    // ==================== EMAIL NOTIFICATION ====================
    
    private void sendLeaveNotificationEmail(Leave leave, String action) {
        try {
            String employeeId = leave.getEmployeeId();
            Long empId = Long.parseLong(employeeId);
            
            Optional<Employee> employeeOpt = employeeRepository.findByEmployeeId(empId);
            
            if (employeeOpt.isPresent()) {
                Employee employee = employeeOpt.get();
                String employeeEmail = employee.getEmail();
                String employeeName = leave.getEmployeeName();
                String leaveType = leave.getLeaveType();
                String startDate = leave.getStartDate().toString();
                String endDate = leave.getEndDate().toString();
                String approverComments = leave.getApproverComments() != null ? 
                    "\n\n📝 Approver Comments: " + leave.getApproverComments() : "";
                
                String balanceInfo = "";
                if ("Approved".equalsIgnoreCase(action) && Boolean.TRUE.equals(leave.getDeductFromAnnualBalance())) {
                    int remaining = getRemainingAnnualLeaveBalance(employeeId);
                    balanceInfo = String.format(
                        "\n\n⚠️ ANNUAL LEAVE DEDUCTION: %d day(s) deducted.\n📊 Remaining Balance: %d days",
                        leave.getTotalDays(), remaining
                    );
                }
                
                String subject = String.format("Leave Request %s - Ritco HRMS", action);
                String body = String.format(
                    "Dear %s,\n\n✅ Your leave request has been %s.\n\n📋 Leave Details:\n   • Type: %s\n   • Period: %s to %s\n   • Total Days: %d\n   • %s by: %s%s%s\n\nBest regards,\nHR Department\nRitco Company",
                    employeeName, action.toUpperCase(), leaveType, startDate, endDate, leave.getTotalDays(),
                    action, leave.getApproverName(), approverComments, balanceInfo
                );
                
                emailService.sendEmail(employeeEmail, subject, body);
                System.out.println("📧 Email sent to: " + employeeEmail);
            }
        } catch (Exception e) {
            System.err.println("❌ Failed to send email: " + e.getMessage());
        }
    }
}