
package com.Ritco_HRMS.controller;

import com.Ritco_HRMS.dto.LoginRequest;
import com.Ritco_HRMS.dto.RegisterRequest;
import com.Ritco_HRMS.model.User;
import com.Ritco_HRMS.security.JwtTokenProvider;
import com.Ritco_HRMS.security.UserPrincipal;
import com.Ritco_HRMS.service.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173", methods = {RequestMethod.POST, RequestMethod.GET, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS})
public class AuthController {

    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);

    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;
    private final TwoFactorService twoFactorService;
    private final CacheService cacheService;
    private final EmailService emailService;

    public AuthController(UserService userService,
                          AuthenticationManager authenticationManager,
                          JwtTokenProvider tokenProvider,
                          TwoFactorService twoFactorService,
                          CacheService cacheService,
                          EmailService emailService) {
        this.userService = userService;
        this.authenticationManager = authenticationManager;
        this.tokenProvider = tokenProvider;
        this.twoFactorService = twoFactorService;
        this.cacheService = cacheService;
        this.emailService = emailService;
    }

    // Helper methods
    private boolean emailExists(String email) {
        return userService.emailExists(email);
    }

    private boolean userExists(String username) {
        return userService.userExists(username);
    }

    // ────────────────────────── REGISTER ──────────────────────────
    @PostMapping("/register")
    public ResponseEntity<?> createUser(@Validated @RequestBody RegisterRequest request) {
        logger.info("Register request received: {}", request);
        logger.info("Username: {}, Email: {}, Role: {}, Name: {}", 
                   request.getUsername(), request.getEmail(), request.getRole(), request.getName());
        
        try {
            // Validate required fields
            if (request.getEmail() == null || request.getEmail().trim().isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "Email is required"
                ));
            }
            
            if (request.getPassword() == null || request.getPassword().trim().isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "Password is required"
                ));
            }
            
            if (request.getName() == null || request.getName().trim().isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "Name is required"
                ));
            }
            
            // Use name as username if username is not provided
            String username = request.getUsername();
            if (username == null || username.trim().isEmpty()) {
                username = request.getName().toLowerCase().replace(" ", ".");
            }
            
            // Determine role - convert from frontend role format to backend role format
            String role = "EMPLOYEE"; // Default
            if (request.getRole() != null) {
                String inputRole = request.getRole().toUpperCase();
                if (inputRole.equals("ADMIN") || inputRole.equals("HR") || 
                    inputRole.equals("ROLE_ADMIN") || inputRole.equals("ROLE_HR")) {
                    role = "HR";
                    logger.info("Setting role to HR for user: {}", request.getEmail());
                }
            }
            
            // Check if email already exists
            if (emailExists(request.getEmail())) {
                logger.warn("Email already exists: {}", request.getEmail());
                return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "Email already registered"
                ));
            }
            
            // Check if username already exists
            if (userExists(username)) {
                logger.warn("Username already exists: {}", username);
                // Try alternative username
                username = username + System.currentTimeMillis() % 1000;
                logger.info("Using alternative username: {}", username);
            }
            
            logger.info("Registering user with username: {}, email: {}, role: {}", username, request.getEmail(), role);
            
            // Register user with all fields
            User user = userService.registerUser(
                username,                    // username
                request.getEmail(),          // email
                request.getPassword(),       // password
                request.getPhoneNumber(),    // phoneNumber (can be null)
                request.getDepartment() != null ? request.getDepartment() : 
                    (role.equals("HR") ? "Human Resources" : "General"),
                request.getPosition(),       // position (can be null)
                role                         // role
            );
            
            logger.info("User registered successfully with ID: {}, Role: {}", user.getId(), role);
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Registration successful! Please login to continue.",
                "user", Map.of(
                    "id", user.getId(),
                    "username", user.getUsername(),
                    "email", user.getEmail(),
                    "roles", user.getRoles()
                )
            ));
            
        } catch (IllegalArgumentException e) {
            logger.error("Registration validation error", e);
            return ResponseEntity.badRequest().body(Map.of(
                "success", false,
                "message", e.getMessage()
            ));
        } catch (Exception e) {
            logger.error("Registration failed", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                "success", false,
                "message", "Registration failed: " + e.getMessage()
            ));
        }
    }

    // ────────────────────────── LOGIN (Step 1) ──────────────────────────
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        logger.info("Login attempt: {}", loginRequest.getEmail());

        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword())
            );

            User user = userService.getUserById(((UserPrincipal) authentication.getPrincipal()).getId());
            String code = twoFactorService.generateVerificationCode();

            logger.info("OTP for {}: {}", user.getEmail(), code);
            twoFactorService.sendVerificationCode(user.getEmail(), code);
            cacheService.store2FACode(user.getEmail(), code, 300); // 5 min

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "2FA code sent");
            response.put("email", user.getEmail());
            response.put("needsOtp", true);
            response.put("debug_mode", true);
            response.put("otp", code); // Remove in production!

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            logger.error("Login failed", e);
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "Invalid email or password"
            ));
        }
    }

    // ────────────────────────── DEBUG USERS ──────────────────────────
    @GetMapping("/debug-users")
    public ResponseEntity<?> debugUsers() {
        List<User> users = userService.getAllUsers();
        List<Map<String, Object>> userList = new ArrayList<>();
        
        for (User user : users) {
            Map<String, Object> userInfo = new HashMap<>();
            userInfo.put("id", user.getId());
            userInfo.put("email", user.getEmail());
            userInfo.put("username", user.getUsername());
            userInfo.put("roles", user.getRoles());
            userList.add(userInfo);
        }
        
        return ResponseEntity.ok(Map.of(
            "success", true,
            "users", userList
        ));
    }

    // ────────────────────────── VERIFY OTP (Step 2) ──────────────────────────
    @PostMapping("/verify-otp")
    public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        String otp = body.get("otp");

        logger.info("Verify OTP request → email: {}, otp: {}", email, otp);

        if (email == null || otp == null || email.isBlank() || otp.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "Email and OTP required"
            ));
        }

        String storedOtp = cacheService.get2FACode(email);

        if (storedOtp != null && storedOtp.equals(otp)) {
            User user = userService.getUserByEmail(email);
            if (user == null) {
                return ResponseEntity.badRequest().body(Map.of(
                        "success", false,
                        "message", "User not found"
                ));
            }

            // Log user roles for debugging
            logger.info("User {} has roles: {}", user.getEmail(), user.getRoles());

            // Authenticate user
            Authentication auth = new UsernamePasswordAuthenticationToken(
                    UserPrincipal.create(user), null, UserPrincipal.create(user).getAuthorities());
            SecurityContextHolder.getContext().setAuthentication(auth);

            String jwt = tokenProvider.generateToken(auth);

            // Clean up OTP after success
            cacheService.remove2FACode(email);

            Map<String, Object> userMap = new HashMap<>();
            userMap.put("id", user.getId());
            userMap.put("username", user.getUsername());
            userMap.put("email", user.getEmail());
            userMap.put("roles", user.getRoles());
            userMap.put("name", user.getUsername()); // For frontend compatibility

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Login successful");
            response.put("success", true);
            response.put("token", jwt);
            response.put("user", userMap);

            return ResponseEntity.ok(response);
        }

        return ResponseEntity.badRequest().body(Map.of(
                "success", false,
                "message", "Invalid or expired OTP"
        ));
    }

    // Keep old endpoint for backward compatibility (optional)
    @PostMapping("/2fa")
    public ResponseEntity<?> verify2fa(@RequestBody Map<String, String> body) {
        return verifyOtp(body);
    }

    // ────────────────────────── FORGOT PASSWORD ──────────────────────────
    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        logger.info("Forgot password request for email: {}", email);
        
        try {
            User user = userService.getUserByEmail(email);
            if (user == null) {
                // For security, don't reveal if user exists
                logger.warn("Password reset requested for non-existent email: {}", email);
                return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "If an account exists with this email, you will receive a reset link"
                ));
            }
            
            // Generate reset token
            String resetToken = UUID.randomUUID().toString();
            
            // Store token in cache (valid for 15 minutes)
            cacheService.storeResetToken(email, resetToken, 900);
            
            // Create reset link - Point to our frontend reset page
            String resetLink = "http://localhost:5173/reset-password?token=" + resetToken;
            
            // Send email
            emailService.sendPasswordResetEmail(user.getEmail(), resetLink);
            
            logger.info("Reset token generated for {}: {}", email, resetToken);
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Password reset link sent to your email"
            ));
            
        } catch (Exception e) {
            logger.error("Error processing forgot password request", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("success", false, "message", "Error processing request"));
        }
    }

    // ────────────────────────── VALIDATE RESET TOKEN ──────────────────────────
    @PostMapping("/validate-reset-token")
    public ResponseEntity<?> validateResetToken(@RequestBody Map<String, String> body) {
        String token = body.get("token");
        
        if (token == null || token.isBlank()) {
            return ResponseEntity.badRequest()
                .body(Map.of("success", false, "message", "Token is required"));
        }
        
        try {
            String email = cacheService.getEmailByResetToken(token);
            
            if (email == null) {
                return ResponseEntity.ok(Map.of(
                    "success", false,
                    "message", "Invalid or expired reset token"
                ));
            }
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Token is valid",
                "email", email
            ));
            
        } catch (Exception e) {
            logger.error("Error validating reset token", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("success", false, "message", "Error validating token"));
        }
    }

    // ────────────────────────── RESET PASSWORD ──────────────────────────
    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> body) {
        String token = body.get("token");
        String newPassword = body.get("newPassword");
        
        logger.info("Reset password request with token: {}", token);
        
        if (token == null || token.isBlank() || newPassword == null || newPassword.isBlank()) {
            return ResponseEntity.badRequest()
                .body(Map.of(
                    "success", false,
                    "message", "Token and new password are required"
                ));
        }
        
        if (newPassword.length() < 8) {
            return ResponseEntity.badRequest()
                .body(Map.of(
                    "success", false,
                    "message", "Password must be at least 8 characters"
                ));
        }
        
        try {
            // Get email from token
            String email = cacheService.getEmailByResetToken(token);
            
            if (email == null) {
                return ResponseEntity.badRequest()
                    .body(Map.of(
                        "success", false,
                        "message", "Invalid or expired reset token"
                    ));
            }
            
            // Reset password
            userService.resetPassword(email, newPassword);
            
            // Remove used token
            cacheService.removeResetToken(token);
            
            logger.info("Password reset successfully for: {}", email);
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Password has been reset successfully"
            ));
            
        } catch (Exception e) {
            logger.error("Error resetting password", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of(
                    "success", false,
                    "message", "Error resetting password: " + e.getMessage()
                ));
        }
    }

    // ────────────────────────── GET CURRENT USER ──────────────────────────
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(Authentication auth) {
        if (auth == null || !(auth.getPrincipal() instanceof UserPrincipal)) {
            return ResponseEntity.status(401).body(Map.of(
                "success", false,
                "message", "Unauthorized"
            ));
        }
        UserPrincipal principal = (UserPrincipal) auth.getPrincipal();
        User user = userService.getUserById(principal.getId());

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("id", user.getId());
        response.put("username", user.getUsername());
        response.put("email", user.getEmail());
        response.put("roles", user.getRoles());
        return ResponseEntity.ok(response);
    }

    // ────────────────────────── TEST EMAIL ENDPOINT ──────────────────────────
    @PostMapping("/test-email")
    public ResponseEntity<?> testEmail(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        
        if (email == null || email.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of(
                "success", false,
                "message", "Email is required"
            ));
        }
        
        try {
            String resetLink = "http://localhost:5173/reset-password?token=test-token-123";
            emailService.sendPasswordResetEmail(email, resetLink);
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Test email sent to " + email
            ));
        } catch (Exception e) {
            logger.error("Error sending test email", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of(
                    "success", false,
                    "message", "Error sending test email: " + e.getMessage()
                ));
        }
    }
}


