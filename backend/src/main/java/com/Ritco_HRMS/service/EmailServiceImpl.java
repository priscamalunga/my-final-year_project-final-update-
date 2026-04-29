

// com/Ritco_HRMS/service/EmailServiceImpl.java
package com.Ritco_HRMS.service;

import com.Ritco_HRMS.model.Employee;
import com.Ritco_HRMS.repository.EmployeeRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.util.Assert;

import java.util.List;

@Service
public class EmailServiceImpl implements EmailService {
    
    private static final Logger logger = LoggerFactory.getLogger(EmailServiceImpl.class);
    
    @Autowired
    private JavaMailSender mailSender;
    
    @Autowired
    private EmployeeRepository employeeRepository;
    
    @Value("${app.email.enabled:true}")
    private boolean emailEnabled;
    
    @Value("${app.email.fallback-to-console:true}")
    private boolean fallbackToConsole;
    
    @Value("${spring.mail.username:priscamalunga18@gmail.com}")
    private String fromEmail;

    @Override
    public void sendEmail(String to, String subject, String body) {
        if (!emailEnabled) {
            logger.info("Email sending is disabled. Would send to: {}", to);
            logToConsole(to, subject, body);
            return;
        }
        
        try {
            Assert.hasText(to, "Recipient email cannot be empty");
            Assert.hasText(subject, "Email subject cannot be empty");
            Assert.hasText(body, "Email body cannot be empty");
            
            logger.info("Sending email to: {}, Subject: {}", to, subject);
            
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject(subject);
            message.setText(body);
            message.setFrom(fromEmail);
            message.setReplyTo(fromEmail);
            
            mailSender.send(message);
            logger.info("Email sent successfully to: {}", to);
            
        } catch (Exception e) {
            logger.error("Failed to send email to {}: {}", to, e.getMessage());
            if (fallbackToConsole) {
                logToConsole(to, subject, body);
            }
        }
    }
    
    private void logToConsole(String to, String subject, String body) {
        System.out.println("\n" + "=".repeat(60));
        System.out.println("📧 EMAIL NOTIFICATION (Console Fallback)");
        System.out.println("=".repeat(60));
        System.out.println("To: " + to);
        System.out.println("Subject: " + subject);
        System.out.println("-".repeat(60));
        System.out.println("Body:\n" + body);
        System.out.println("=".repeat(60) + "\n");
    }

    @Override
    public void sendPasswordResetEmail(String to, String resetLink) {
        String subject = "🔐 Password Reset Request - Ritco HRMS";
        String body = String.format("""
            Dear User,
            
            You requested to reset your password for your Ritco HRMS account.
            
            Click the link below to reset your password:
            %s
            
            ⏰ This link will expire in 15 minutes.
            
            🔒 If you didn't request this, please ignore this email.
            
            Best regards,
            Ritco HRMS Security Team
            """, resetLink);
        sendEmail(to, subject, body);
    }

    @Override
    public void sendVerificationCode(String to, String code) {
        String subject = "🔑 Verification Code - Ritco HRMS";
        String body = String.format("""
            Dear User,
            
            Your verification code is: %s
            
            ⏰ This code will expire in 10 minutes.
            
            If you didn't request this code, please ignore this email.
            
            Best regards,
            Ritco HRMS Team
            """, code);
        sendEmail(to, subject, body);
    }

    @Override
    public void sendEmailToAllEmployees(String subject, String message) {
        List<Employee> employees = employeeRepository.findAll();
        int sentCount = 0;
        for (Employee emp : employees) {
            if (emp.getEmail() != null && !emp.getEmail().isBlank()) {
                String personalizedBody = "Dear " + emp.getFirstName() + ",\n\n" + message + "\n\nBest regards,\nHR Team";
                sendEmail(emp.getEmail(), subject, personalizedBody);
                sentCount++;
            }
        }
        logger.info("Sent announcement to {} employees", sentCount);
    }

   // EmailServiceImpl.java - Ensure this method exists
@Override
public void sendEmailToEmployee(String toEmail, String employeeName, String subject, String message) {
    String personalizedBody = "Dear " + employeeName + ",\n\n" + message;
    sendEmail(toEmail, subject, personalizedBody);
}

    @Override
    public void sendWelcomeEmail(String to, String firstName, String lastName, String employeeCode) {
        String subject = "🎉 Welcome to Ritco HRMS!";
        String body = String.format("""
            Dear %s %s,
            
            Welcome to Ritco HRMS! Your account has been successfully created.
            
            📋 Your Account Details:
            • Employee Code: %s
            • Email: %s
            
            🔑 Please use the password you set during registration to log in.
            
            Login here: http://localhost:8081
            
            Best regards,
            Ritco HRMS Team
            """, firstName, lastName, employeeCode, to);
        sendEmail(to, subject, body);
    }

    @Override
    public void sendAnnouncementNotification(String to, String title, String message, String priority) {
        String priorityEmoji = switch (priority != null ? priority.toLowerCase() : "normal") {
            case "high", "urgent" -> "🔴 HIGH PRIORITY";
            case "medium" -> "🟠 MEDIUM PRIORITY";
            default -> "📢";
        };
        
        String subject = String.format("%s: %s", priorityEmoji, title);
        String body = String.format("""
            Dear Employee,
            
            %s
            
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            %s
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            
            Best regards,
            Ritco HRMS Team
            """, title, message);
        sendEmail(to, subject, body);
    }

    @Override
    public void sendMeetingInvitation(String to, String meetingTitle, String meetingDate, 
                                      String meetingLocation, String meetingLink, int duration) {
        String subject = "📅 Meeting Invitation: " + meetingTitle;
        String body = String.format("""
            Dear Employee,
            
            You are invited to: %s
            
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            📅 Date: %s
            ⏱️ Duration: %d minutes
            📍 Location: %s
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            
            %s
            
            Best regards,
            Ritco HRMS Team
            """, meetingTitle, meetingDate, duration, meetingLocation, 
            meetingLink != null ? "🔗 Join link: " + meetingLink : "📍 Physical Meeting");
        sendEmail(to, subject, body);
    }

    @Override
    public void sendLoanStatusUpdate(String to, String employeeName, Double amount, String status, String notes) {
        String statusEmoji = switch (status.toLowerCase()) {
            case "approved" -> "✅ APPROVED";
            case "rejected" -> "❌ REJECTED";
            default -> "⏳ PENDING";
        };
        
        String subject = String.format("💰 Loan Request %s - Ritco HRMS", statusEmoji);
        String body = String.format("""
            Dear %s,
            
            Your loan request has been %s.
            
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            📊 Loan Details:
            • Amount: RWF %.0f
            • Status: %s
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            
            %s
            
            Best regards,
            Ritco HRMS Finance Team
            """, employeeName, status.toLowerCase(), amount, status.toUpperCase(),
            notes != null ? "📝 Notes: " + notes : "");
        sendEmail(to, subject, body);
    }

    @Override
    public void sendAttendanceReminder(String to, String firstName, String type) {
        String subject = type.equals("checkin") ? "⏰ Time to Check In!" : "⏰ Time to Check Out!";
        String body = String.format("""
            Dear %s,
            
            This is a friendly reminder to %s for today.
            
            Please ensure you complete your %s using the HR Portal.
            
            Best regards,
            Ritco HRMS Team
            """, firstName, type.equals("checkin") ? "check in" : "check out",
            type.equals("checkin") ? "check-in" : "check-out");
        sendEmail(to, subject, body);
    }

    @Override
    public void sendLeaveStatusUpdate(String to, String employeeName, String leaveType, 
                                      String startDate, String endDate, String status) {
        String statusText = status.equals("APPROVED") ? "✅ APPROVED" : 
                           status.equals("REJECTED") ? "❌ REJECTED" : "⏳ PENDING";
        String subject = String.format("📋 Leave Request %s - Ritco HRMS", statusText);
        
        String body = String.format("""
            Dear %s,
            
            Your leave request has been %s.
            
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            📅 Leave Details:
            • Type: %s
            • Start Date: %s
            • End Date: %s
            • Status: %s
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            
            Best regards,
            Ritco HRMS Team
            """, employeeName, status.toLowerCase(), leaveType, startDate, endDate, status);
        sendEmail(to, subject, body);
    }

    @Override
    public void sendBranchManagerAssignment(String to, String employeeName, String branchName, String managerRole) {
        String subject = "🎯 Branch Manager Assignment - " + branchName;
        String body = String.format("""
            Dear %s,
            
            Congratulations! You have been appointed as the %s at %s branch.
            
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            📋 Your Responsibilities:
            • Oversee branch operations and performance
            • Manage and support branch employees
            • Review attendance and leave requests
            • Submit branch reports to HR
            • Handle employee concerns at branch level
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            
            You now have access to manager-specific features in the HR Portal.
            
            Best regards,
            HR Team
            """, employeeName, managerRole, branchName);
        sendEmail(to, subject, body);
    }

    @Override
    public void sendCertificateGenerated(String to, String employeeName, String certificateType, String referenceNumber) {
        String subject = "📄 Certificate Generated - " + certificateType;
        String body = String.format("""
            Dear %s,
            
            A new certificate has been generated for you.
            
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            📄 Certificate Details:
            • Type: %s
            • Reference: %s
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            
            You can download your certificate from the HR Portal.
            
            Best regards,
            HR Team
            """, employeeName, certificateType, referenceNumber);
        sendEmail(to, subject, body);
    }

    @Override
    public void sendDailyReport(String to, String employeeName, String date, String summary, String tasks, String challenges) {
        String subject = "📝 Daily Work Report - " + date;
        String body = String.format("""
            Dear %s,
            
            Your daily work report for %s has been submitted.
            
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            📋 REPORT SUMMARY
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            
            📌 Summary:
            %s
            
            ✅ Tasks Completed:
            %s
            
            ⚠️ Challenges:
            %s
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            
            Best regards,
            HR Team
            """, employeeName, date, summary, tasks, challenges != null ? challenges : "None reported");
        sendEmail(to, subject, body);
    }
}

