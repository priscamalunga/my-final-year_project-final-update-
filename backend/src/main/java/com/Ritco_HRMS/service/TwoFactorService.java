package com.Ritco_HRMS.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Random;

@Service
public class TwoFactorService {
    private static final Logger logger = LoggerFactory.getLogger(TwoFactorService.class);
    
    private final CacheService cacheService;
    private final EmailService emailService;  // Changed from SimpleEmailService to EmailService
    
    public TwoFactorService(CacheService cacheService, EmailService emailService) {  // Changed parameter type
        this.cacheService = cacheService;
        this.emailService = emailService;
        logger.info("TwoFactorService initialized with EmailService: {}", emailService != null);
    }
    
    public String generateVerificationCode() {
        return String.format("%06d", new Random().nextInt(999999));
    }
    
    public void sendVerificationCode(String email, String code) {
        cacheService.store2FACode(email, code, 300);
        
        // ALWAYS print to console
        System.out.println("\n");
        System.out.println("╔══════════════════════════════════════════════════╗");
        System.out.println("║               YOUR 2FA LOGIN CODE                ║");
        System.out.println("╠══════════════════════════════════════════════════╣");
        System.out.println("║  Email: " + email);
        System.out.println("║  Code : " + code);
        System.out.println("║  Time : " + LocalDateTime.now());
        System.out.println("╚══════════════════════════════════════════════════╝");
        System.out.println("⚠️  Use this code to login!");
        
        // Try to send email, but don't crash if it fails
        try {
            if (emailService != null) {
                emailService.sendEmail(
                    email,
                    "Your Ritco HRMS Login Code",
                    "Your login code is: " + code + "\nExpires in 5 minutes."
                );
                logger.info("Email sent to: {}", email);
            } else {
                logger.warn("EmailService is null! Cannot send email.");
                System.out.println("[WARN] EmailService not available. Using console OTP only.");
            }
        } catch (Exception e) {
            logger.error("Email sending failed: {}", e.getMessage());
            System.out.println("[INFO] Email sending failed, but OTP is in console above.");
            // Continue - user can see OTP in console
        }
    }
}