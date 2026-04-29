package com.Ritco_HRMS.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import jakarta.mail.*;
import jakarta.mail.internet.*;

import java.util.Properties;

@Service
public class SimpleEmailService {
    private static final Logger logger = LoggerFactory.getLogger(SimpleEmailService.class);
    
    @Value("${spring.mail.host:smtp.gmail.com}")
    private String smtpHost;
    
    @Value("${spring.mail.port:587}")
    private int smtpPort;
    
    @Value("${app.email.sender:priscamalunga18@gmail.com}")
    private String senderEmail;
    
    @Value("${app.email.password:}")
    private String senderPassword;
    
    // Always send from priscamalunga18@gmail.com to any recipient
    public boolean sendEmail(String recipientEmail, String subject, String body) {
        logger.info("Sending email from {} to {}", senderEmail, recipientEmail);
        
        Properties props = new Properties();
        props.put("mail.smtp.auth", "true");
        props.put("mail.smtp.starttls.enable", "true");
        props.put("mail.smtp.host", smtpHost);
        props.put("mail.smtp.port", smtpPort);
        props.put("mail.smtp.connectiontimeout", "5000");
        props.put("mail.smtp.timeout", "5000");
        
        Session session = Session.getInstance(props, new Authenticator() {
            @Override
            protected PasswordAuthentication getPasswordAuthentication() {
                return new PasswordAuthentication(senderEmail, senderPassword);
            }
        });
        
        try {
            Message message = new MimeMessage(session);
            message.setFrom(new InternetAddress(senderEmail));
            message.setRecipients(Message.RecipientType.TO, InternetAddress.parse(recipientEmail));
            message.setSubject(subject);
            
            // For simple text (no HTML)
            message.setText(body);
            
            Transport.send(message);
            logger.info("Email sent successfully to {}", recipientEmail);
            return true;
            
        } catch (Exception e) {
            logger.error("Failed to send email: {}", e.getMessage());
            // Print OTP to console as fallback
            System.out.println("\n[FALLBACK] Email failed. OTP would be: " + 
                extractOtpFromBody(body) + " for " + recipientEmail);
            return false;
        }
    }
    
    private String extractOtpFromBody(String body) {
        // Extract OTP from email body for console display
        if (body.contains("code is:")) {
            String[] parts = body.split("code is:");
            if (parts.length > 1) {
                return parts[1].trim().replaceAll("[^0-9]", "");
            }
        }
        return "N/A";
    }
}