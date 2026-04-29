

// EmailService.java
package com.Ritco_HRMS.service;

public interface EmailService {
    void sendEmail(String to, String subject, String body);
    void sendPasswordResetEmail(String to, String resetLink);
    void sendVerificationCode(String to, String code);
    void sendEmailToAllEmployees(String subject, String message);
    void sendEmailToEmployee(String toEmail, String employeeName, String subject, String message);
    void sendWelcomeEmail(String to, String firstName, String lastName, String employeeCode);
    void sendAnnouncementNotification(String to, String title, String message, String priority);
    void sendMeetingInvitation(String to, String meetingTitle, String meetingDate, String meetingLocation, String meetingLink, int duration);
    void sendLoanStatusUpdate(String to, String employeeName, Double amount, String status, String notes);
    void sendAttendanceReminder(String to, String firstName, String type);
    void sendLeaveStatusUpdate(String to, String employeeName, String leaveType, String startDate, String endDate, String status);
    void sendBranchManagerAssignment(String to, String employeeName, String branchName, String managerRole);
    void sendCertificateGenerated(String to, String employeeName, String certificateType, String referenceNumber);
    void sendDailyReport(String to, String employeeName, String date, String summary, String tasks, String challenges);
}