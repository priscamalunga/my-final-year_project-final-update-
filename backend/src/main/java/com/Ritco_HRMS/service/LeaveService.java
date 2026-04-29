
package com.Ritco_HRMS.service;

import com.Ritco_HRMS.model.Leave;
import com.Ritco_HRMS.model.Employee;
import com.Ritco_HRMS.repository.LeaveRepository;
import com.Ritco_HRMS.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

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

    public List<Leave> getAllLeaves() { 
        return leaveRepository.findAll(); 
    }
    
    public Leave getLeaveById(Long id) { 
        return leaveRepository.findById(id).orElse(null); 
    }
    
    public Leave createLeave(Leave leave) { 
        // Set initial status
        leave.setStatus("Pending");
        leave.setAppliedOn(java.time.LocalDate.now());
        return leaveRepository.save(leave); 
    }

    public Leave approveLeave(Long id, String approverName, String comments) {
        Optional<Leave> leaveOpt = leaveRepository.findById(id);
        if (leaveOpt.isPresent()) {
            Leave leave = leaveOpt.get();
            leave.setStatus("Approved");
            leave.setApproverName(approverName);
            leave.setApproverComments(comments);
            
            Leave updatedLeave = leaveRepository.save(leave);
            
            // Send approval email notification
            sendLeaveNotificationEmail(updatedLeave, "Approved");
            
            return updatedLeave;
        }
        return null;
    }

    public Leave rejectLeave(Long id, String approverName, String comments) {
        Optional<Leave> leaveOpt = leaveRepository.findById(id);
        if (leaveOpt.isPresent()) {
            Leave leave = leaveOpt.get();
            leave.setStatus("Rejected");
            leave.setApproverName(approverName);
            leave.setApproverComments(comments);
            
            Leave updatedLeave = leaveRepository.save(leave);
            
            // Send rejection email notification
            sendLeaveNotificationEmail(updatedLeave, "Rejected");
            
            return updatedLeave;
        }
        return null;
    }

    public void deleteLeave(Long id) { 
        leaveRepository.deleteById(id); 
    }
    
    public List<Leave> getPendingLeaves() { 
        return leaveRepository.findByStatus("Pending"); 
    }

    // Improved email notification method
    private void sendLeaveNotificationEmail(Leave leave, String action) {
        try {
            String employeeId = leave.getEmployeeId();
            
            // Try to parse employeeId to Long
            Long empId;
            try {
                empId = Long.parseLong(employeeId);
            } catch (NumberFormatException e) {
                System.out.println("Invalid employeeId format: " + employeeId);
                return;
            }
            
            Optional<Employee> employeeOpt = employeeRepository.findByEmployeeId(empId);
            
            if (employeeOpt.isPresent()) {
                Employee employee = employeeOpt.get();
                String employeeEmail = employee.getEmail();
                String employeeName = leave.getEmployeeName();
                String leaveType = leave.getLeaveType();
                String startDate = leave.getStartDate().toString();
                String endDate = leave.getEndDate().toString();
                String approverComments = leave.getApproverComments() != null ? 
                    "\n\nApprover Comments: " + leave.getApproverComments() : "";
                
                String subject = String.format("Leave Request %s - Ritco HRMS", action);
                String body;
                
                if ("Approved".equalsIgnoreCase(action)) {
                    body = String.format(
                        "Dear %s,\n\n" +
                        "Your leave request has been APPROVED.\n\n" +
                        "Leave Details:\n" +
                        "• Type: %s\n" +
                        "• Period: %s to %s\n" +
                        "• Total Days: %d\n" +
                        "• Status: Approved\n" +
                        "• Approved by: %s%s\n\n" +
                        "You can plan your leave accordingly. If you have any questions, please contact HR.\n\n" +
                        "Best regards,\n" +
                        "HR Department\n" +
                        "Ritco Company",
                        employeeName, leaveType, startDate, endDate, leave.getTotalDays(),
                        leave.getApproverName(), approverComments
                    );
                } else {
                    body = String.format(
                        "Dear %s,\n\n" +
                        "Your leave request has been REJECTED.\n\n" +
                        "Leave Details:\n" +
                        "• Type: %s\n" +
                        "• Period: %s to %s\n" +
                        "• Total Days: %d\n" +
                        "• Status: Rejected\n" +
                        "• Rejected by: %s%s\n\n" +
                        "Please contact your manager or HR department for more information.\n\n" +
                        "Best regards,\n" +
                        "HR Department\n" +
                        "Ritco Company",
                        employeeName, leaveType, startDate, endDate, leave.getTotalDays(),
                        leave.getApproverName(), approverComments
                    );
                }
                
                // Send email
                emailService.sendEmail(employeeEmail, subject, body);
                System.out.println("Leave notification email sent to: " + employeeEmail);
            } else {
                System.out.println("Could not find employee for employeeId: " + employeeId);
            }
        } catch (Exception e) {
            System.out.println("Failed to send leave notification email: " + e.getMessage());
            e.printStackTrace();
        }
    }
}