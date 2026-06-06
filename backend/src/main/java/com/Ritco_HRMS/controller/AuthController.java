

// package com.Ritco_HRMS.controller;

// import com.Ritco_HRMS.dto.LoginRequest;
// import com.Ritco_HRMS.dto.RegisterRequest;
// import com.Ritco_HRMS.model.User;
// import com.Ritco_HRMS.security.JwtTokenProvider;
// import com.Ritco_HRMS.security.UserPrincipal;
// import com.Ritco_HRMS.service.*;
// import org.slf4j.Logger;
// import org.slf4j.LoggerFactory;
// import org.springframework.http.HttpStatus;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.authentication.AuthenticationManager;
// import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
// import org.springframework.security.core.Authentication;
// import org.springframework.security.core.context.SecurityContextHolder;
// import org.springframework.security.crypto.password.PasswordEncoder;
// import org.springframework.validation.annotation.Validated;
// import org.springframework.web.bind.annotation.*;

// import java.util.*;

// @RestController
// @RequestMapping("/api/auth")
// @CrossOrigin(origins = {
//     "http://localhost:5173", 
//     "http://localhost:3000", 
//     "http://127.0.0.1:5173",
//     "http://localhost:8081",
//     "http://127.0.0.1:8081"
// }, 
// allowedHeaders = "*", 
// allowCredentials = "true",
// methods = {RequestMethod.POST, RequestMethod.GET, RequestMethod.PUT, 
//           RequestMethod.DELETE, RequestMethod.OPTIONS})
// public class AuthController {

//     private static final Logger logger = LoggerFactory.getLogger(AuthController.class);

//     private final UserService userService;
//     private final AuthenticationManager authenticationManager;
//     private final JwtTokenProvider tokenProvider;
//     private final TwoFactorService twoFactorService;
//     private final CacheService cacheService;
//     private final EmailService emailService;
//     private final PasswordEncoder passwordEncoder;

//     public AuthController(UserService userService,
//                           AuthenticationManager authenticationManager,
//                           JwtTokenProvider tokenProvider,
//                           TwoFactorService twoFactorService,
//                           CacheService cacheService,
//                           EmailService emailService,
//                           PasswordEncoder passwordEncoder) {
//         this.userService = userService;
//         this.authenticationManager = authenticationManager;
//         this.tokenProvider = tokenProvider;
//         this.twoFactorService = twoFactorService;
//         this.cacheService = cacheService;
//         this.emailService = emailService;
//         this.passwordEncoder = passwordEncoder;
//     }

//     // Helper methods
//     private boolean emailExists(String email) {
//         return userService.emailExists(email);
//     }

//     private boolean userExists(String username) {
//         return userService.userExists(username);
//     }

//     // ────────────────────────── CHECK USER EXISTS ──────────────────────────
//     @GetMapping("/check-user")
//     public ResponseEntity<?> checkUserExists(@RequestParam String email) {
//         boolean exists = emailExists(email);
//         logger.info("Checking if user exists: {} -> {}", email, exists);
//         return ResponseEntity.ok(Map.of(
//             "success", true,
//             "exists", exists,
//             "email", email
//         ));
//     }

//     // ────────────────────────── CHECK IF EMPLOYEE EXISTS ────────────────────
//     @GetMapping("/check-employee")
//     public ResponseEntity<?> checkEmployeeExists(@RequestParam String email) {
//         logger.info("Checking if employee exists: {}", email);
        
//         try {
//             // This assumes you have an EmployeeRepository
//             // For now, we'll check if the user exists in the users table
//             // You'll need to inject EmployeeRepository to check the employee table
            
//             boolean employeeExists = checkEmployeeInDatabase(email);
            
//             return ResponseEntity.ok(Map.of(
//                 "success", true,
//                 "exists", employeeExists,
//                 "email", email
//             ));
            
//         } catch (Exception e) {
//             logger.error("Error checking employee", e);
//             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
//                 "success", false,
//                 "message", "Error checking employee status"
//             ));
//         }
//     }
    
//     private boolean checkEmployeeInDatabase(String email) {
//         // TODO: Implement this method to check your Employee table
//         // For now, return true to allow registration
//         // You need to inject EmployeeRepository and check:
//         // return employeeRepository.findByEmail(email).isPresent();
        
//         logger.warn("Employee check not fully implemented - allowing registration");
//         return true; // Temporary - you must implement this!
//     }

//     // ────────────────────────── REGISTER ───────────────────────────────────
//     @PostMapping("/register")
//     public ResponseEntity<?> createUser(@Validated @RequestBody RegisterRequest request) {
//         logger.info("Register request received for email: {}", request.getEmail());
        
//         try {
//             // Validate required fields
//             if (request.getEmail() == null || request.getEmail().trim().isEmpty()) {
//                 return ResponseEntity.badRequest().body(Map.of(
//                     "success", false,
//                     "message", "Email is required"
//                 ));
//             }
            
//             if (request.getPassword() == null || request.getPassword().trim().isEmpty()) {
//                 return ResponseEntity.badRequest().body(Map.of(
//                     "success", false,
//                     "message", "Password is required"
//                 ));
//             }
            
//             if (request.getName() == null || request.getName().trim().isEmpty()) {
//                 return ResponseEntity.badRequest().body(Map.of(
//                     "success", false,
//                     "message", "Name is required"
//                 ));
//             }
            
//             // Check if email already exists in USERS table
//             if (emailExists(request.getEmail())) {
//                 logger.warn("Email already registered: {}", request.getEmail());
//                 return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of(
//                     "success", false,
//                     "message", "Email already registered. Please login instead.",
//                     "code", "ALREADY_REGISTERED"
//                 ));
//             }
            
//             // NEW USER REGISTRATION
//             // Use name as username if username is not provided
//             String username = request.getUsername();
//             if (username == null || username.trim().isEmpty()) {
//                 username = request.getName().toLowerCase().replace(" ", ".");
//             }
            
//             // Determine role
//             String role = "EMPLOYEE";
//             if (request.getRole() != null) {
//                 String inputRole = request.getRole().toUpperCase();
//                 if (inputRole.equals("ADMIN") || inputRole.equals("HR") || 
//                     inputRole.equals("ROLE_ADMIN") || inputRole.equals("ROLE_HR")) {
//                     role = "HR";
//                     logger.info("Setting role to HR for user: {}", request.getEmail());
//                 }
//             }
            
//             // Check if username already exists and make it unique
//             String finalUsername = username;
//             int counter = 0;
//             while (userExists(finalUsername)) {
//                 finalUsername = username + (++counter);
//                 logger.info("Username exists, trying alternative: {}", finalUsername);
//             }
            
//             // Register user using your existing service method
//             User user = userService.registerUser(
//                 finalUsername, 
//                 request.getEmail(), 
//                 request.getPassword(),
//                 request.getPhoneNumber(),
//                 request.getDepartment() != null ? request.getDepartment() : 
//                     (role.equals("HR") ? "Human Resources" : "General"),
//                 request.getPosition(),
//                 role
//             );
            
//             logger.info("User registered successfully with ID: {}, Role: {}", user.getId(), role);
            
//             return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
//                 "success", true,
//                 "message", "Registration successful! Please login to continue.",
//                 "user", Map.of(
//                     "id", user.getId(),
//                     "username", user.getUsername(),
//                     "email", user.getEmail(),
//                     "roles", user.getRoles()
//                 )
//             ));
            
//         } catch (IllegalArgumentException e) {
//             logger.error("Registration validation error", e);
//             return ResponseEntity.badRequest().body(Map.of(
//                 "success", false,
//                 "message", e.getMessage()
//             ));
//         } catch (Exception e) {
//             logger.error("Registration failed", e);
//             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
//                 "success", false,
//                 "message", "Registration failed: " + e.getMessage()
//             ));
//         }
//     }

//     // ────────────────────────── LOGIN ──────────────────────────────────────
//     @PostMapping("/login")
//     public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
//         logger.info("Login attempt for email: {}", loginRequest.getEmail());

//         try {
//             // Check if user exists first
//             if (!emailExists(loginRequest.getEmail())) {
//                 logger.warn("Login failed - user not found: {}", loginRequest.getEmail());
//                 return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
//                     "success", false,
//                     "message", "Invalid email or password"
//                 ));
//             }

//             User user = userService.getUserByEmail(loginRequest.getEmail());
            
//             // Check if user has a password set
//             if (user.getPassword() == null || user.getPassword().isEmpty()) {
//                 logger.warn("Login failed - user has no password set: {}", loginRequest.getEmail());
//                 return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
//                     "success", false,
//                     "message", "Account exists but no password set. Please use 'Forgot Password' to set one.",
//                     "code", "NO_PASSWORD_SET"
//                 ));
//             }

//             Authentication authentication = authenticationManager.authenticate(
//                     new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword())
//             );

//             User authenticatedUser = userService.getUserByEmail(loginRequest.getEmail());
//             String code = twoFactorService.generateVerificationCode();

//             logger.info("OTP for {}: {}", authenticatedUser.getEmail(), code);
//             twoFactorService.sendVerificationCode(authenticatedUser.getEmail(), code);
//             cacheService.store2FACode(authenticatedUser.getEmail(), code, 300);

//             Map<String, Object> response = new HashMap<>();
//             response.put("success", true);
//             response.put("message", "2FA code sent");
//             response.put("email", authenticatedUser.getEmail());
//             response.put("needsOtp", true);
//             response.put("debug_mode", true);
//             response.put("otp", code); // Remove in production!

//             return ResponseEntity.ok(response);

//         } catch (Exception e) {
//             logger.error("Login failed for email: {}", loginRequest.getEmail(), e);
//             return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
//                 "success", false,
//                 "message", "Invalid email or password"
//             ));
//         }
//     }

//     // ────────────────────────── VERIFY OTP ─────────────────────────────────
//     @PostMapping("/verify-otp")
//     public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> body) {
//         String email = body.get("email");
//         String otp = body.get("otp");

//         logger.info("Verify OTP request for email: {}", email);

//         if (email == null || otp == null || email.isBlank() || otp.isBlank()) {
//             return ResponseEntity.badRequest().body(Map.of(
//                     "success", false,
//                     "message", "Email and OTP required"
//             ));
//         }

//         String storedOtp = cacheService.get2FACode(email);

//         if (storedOtp != null && storedOtp.equals(otp)) {
//             User user = userService.getUserByEmail(email);
//             if (user == null) {
//                 return ResponseEntity.badRequest().body(Map.of(
//                         "success", false,
//                         "message", "User not found"
//                 ));
//             }

//             Authentication auth = new UsernamePasswordAuthenticationToken(
//                     UserPrincipal.create(user), null, UserPrincipal.create(user).getAuthorities());
//             SecurityContextHolder.getContext().setAuthentication(auth);

//             String jwt = tokenProvider.generateToken(auth);
//             cacheService.remove2FACode(email);

//             Map<String, Object> userMap = new HashMap<>();
//             userMap.put("id", user.getId());
//             userMap.put("username", user.getUsername());
//             userMap.put("email", user.getEmail());
//             userMap.put("roles", user.getRoles());
//             userMap.put("name", user.getUsername());

//             Map<String, Object> response = new HashMap<>();
//             response.put("message", "Login successful");
//             response.put("success", true);
//             response.put("token", jwt);
//             response.put("user", userMap);

//             return ResponseEntity.ok(response);
//         }

//         return ResponseEntity.badRequest().body(Map.of(
//                 "success", false,
//                 "message", "Invalid or expired OTP"
//         ));
//     }

//     // ────────────────────────── FORGOT PASSWORD ────────────────────────────
//     @PostMapping("/forgot-password")
//     public ResponseEntity<?> forgotPassword(@RequestBody Map<String, String> body) {
//         String email = body.get("email");
//         logger.info("Forgot password request for email: {}", email);
        
//         try {
//             User user = userService.getUserByEmail(email);
//             if (user == null) {
//                 logger.warn("Password reset requested for non-existent email: {}", email);
//                 return ResponseEntity.ok(Map.of(
//                     "success", true,
//                     "message", "If an account exists with this email, you will receive a reset link"
//                 ));
//             }
            
//             String resetToken = UUID.randomUUID().toString();
//             cacheService.storeResetToken(email, resetToken, 900);
//             String resetLink = "http://localhost:8081/reset-password?token=" + resetToken;
//             emailService.sendPasswordResetEmail(user.getEmail(), resetLink);
            
//             logger.info("Reset token generated for {}: {}", email, resetToken);
            
//             return ResponseEntity.ok(Map.of(
//                 "success", true,
//                 "message", "Password reset link sent to your email"
//             ));
            
//         } catch (Exception e) {
//             logger.error("Error processing forgot password request", e);
//             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//                 .body(Map.of("success", false, "message", "Error processing request"));
//         }
//     }

//     // ────────────────────────── VALIDATE RESET TOKEN ────────────────────────
//     @PostMapping("/validate-reset-token")
//     public ResponseEntity<?> validateResetToken(@RequestBody Map<String, String> body) {
//         String token = body.get("token");
        
//         if (token == null || token.isBlank()) {
//             return ResponseEntity.badRequest()
//                 .body(Map.of("success", false, "message", "Token is required"));
//         }
        
//         try {
//             String email = cacheService.getEmailByResetToken(token);
            
//             if (email == null) {
//                 return ResponseEntity.ok(Map.of(
//                     "success", false,
//                     "message", "Invalid or expired reset token"
//                 ));
//             }
            
//             return ResponseEntity.ok(Map.of(
//                 "success", true,
//                 "message", "Token is valid",
//                 "email", email
//             ));
            
//         } catch (Exception e) {
//             logger.error("Error validating reset token", e);
//             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//                 .body(Map.of("success", false, "message", "Error validating token"));
//         }
//     }

//     // ────────────────────────── RESET PASSWORD ─────────────────────────────
//     @PostMapping("/reset-password")
//     public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> body) {
//         String token = body.get("token");
//         String newPassword = body.get("newPassword");
        
//         logger.info("Reset password request with token: {}", token);
        
//         if (token == null || token.isBlank() || newPassword == null || newPassword.isBlank()) {
//             return ResponseEntity.badRequest()
//                 .body(Map.of("success", false, "message", "Token and new password are required"));
//         }
        
//         if (newPassword.length() < 6) {
//             return ResponseEntity.badRequest()
//                 .body(Map.of("success", false, "message", "Password must be at least 6 characters"));
//         }
        
//         try {
//             String email = cacheService.getEmailByResetToken(token);
            
//             if (email == null) {
//                 return ResponseEntity.badRequest()
//                     .body(Map.of("success", false, "message", "Invalid or expired reset token"));
//             }
            
//             userService.resetPassword(email, newPassword);
//             cacheService.removeResetToken(token);
            
//             logger.info("Password reset successfully for: {}", email);
            
//             return ResponseEntity.ok(Map.of(
//                 "success", true,
//                 "message", "Password has been reset successfully. Please login."
//             ));
            
//         } catch (Exception e) {
//             logger.error("Error resetting password", e);
//             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//                 .body(Map.of("success", false, "message", "Error resetting password: " + e.getMessage()));
//         }
//     }

//     // ────────────────────────── GET CURRENT USER ───────────────────────────
//     @GetMapping("/me")
//     public ResponseEntity<?> getCurrentUser(Authentication auth) {
//         if (auth == null || !(auth.getPrincipal() instanceof UserPrincipal)) {
//             return ResponseEntity.status(401).body(Map.of(
//                 "success", false,
//                 "message", "Unauthorized"
//             ));
//         }
//         UserPrincipal principal = (UserPrincipal) auth.getPrincipal();
//         User user = userService.getUserById(principal.getId());

//         Map<String, Object> response = new HashMap<>();
//         response.put("success", true);
//         response.put("id", user.getId());
//         response.put("username", user.getUsername());
//         response.put("email", user.getEmail());
//         response.put("roles", user.getRoles());
//         response.put("name", user.getUsername());
//         return ResponseEntity.ok(response);
//     }
// }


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
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {
    "http://localhost:5173", 
    "http://localhost:3000", 
    "http://127.0.0.1:5173",
    "http://localhost:8081",
    "http://127.0.0.1:8081"
}, 
allowedHeaders = "*", 
allowCredentials = "true",
methods = {RequestMethod.POST, RequestMethod.GET, RequestMethod.PUT, 
          RequestMethod.DELETE, RequestMethod.OPTIONS})
public class AuthController {

    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);

    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;
    private final TwoFactorService twoFactorService;
    private final CacheService cacheService;
    private final EmailService emailService;
    private final PasswordEncoder passwordEncoder;

    public AuthController(UserService userService,
                          AuthenticationManager authenticationManager,
                          JwtTokenProvider tokenProvider,
                          TwoFactorService twoFactorService,
                          CacheService cacheService,
                          EmailService emailService,
                          PasswordEncoder passwordEncoder) {
        this.userService = userService;
        this.authenticationManager = authenticationManager;
        this.tokenProvider = tokenProvider;
        this.twoFactorService = twoFactorService;
        this.cacheService = cacheService;
        this.emailService = emailService;
        this.passwordEncoder = passwordEncoder;
    }

    // Helper methods
    private boolean emailExists(String email) {
        return userService.emailExists(email);
    }

    private boolean userExists(String username) {
        return userService.userExists(username);
    }

    // ────────────────────────── TEST CONNECTION ──────────────────────────────
    @GetMapping("/test")
    public ResponseEntity<?> testConnection() {
        logger.info("✅ Test connection endpoint called");
        return ResponseEntity.ok(Map.of(
            "success", true,
            "message", "Backend is running!",
            "timestamp", System.currentTimeMillis()
        ));
    }

    // ────────────────────────── CHECK USER EXISTS ──────────────────────────
    @GetMapping("/check-user")
    public ResponseEntity<?> checkUserExists(@RequestParam String email) {
        boolean exists = emailExists(email);
        logger.info("Checking if user exists: {} -> {}", email, exists);
        return ResponseEntity.ok(Map.of(
            "success", true,
            "exists", exists,
            "email", email
        ));
    }

    // ────────────────────────── CHECK EMAIL AVAILABILITY ────────────────────
    @GetMapping("/check-email")
    public ResponseEntity<?> checkEmail(@RequestParam String email) {
        logger.info("Checking email availability: {}", email);
        
        boolean exists = emailExists(email);
        
        return ResponseEntity.ok(Map.of(
            "success", true,
            "available", !exists,
            "exists", exists,
            "message", exists ? "Email is already registered" : "Email is available"
        ));
    }

    // ────────────────────────── CHECK IF EMPLOYEE EXISTS ────────────────────
    @GetMapping("/check-employee")
    public ResponseEntity<?> checkEmployeeExists(@RequestParam String email) {
        logger.info("Checking if employee exists: {}", email);
        
        try {
            boolean employeeExists = checkEmployeeInDatabase(email);
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "exists", employeeExists,
                "email", email
            ));
            
        } catch (Exception e) {
            logger.error("Error checking employee", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                "success", false,
                "message", "Error checking employee status"
            ));
        }
    }
    
    private boolean checkEmployeeInDatabase(String email) {
        // TODO: Implement this method to check your Employee table
        // For now, return true to allow registration
        logger.warn("Employee check not fully implemented - allowing registration");
        return true;
    }

    // ────────────────────────── REGISTER ───────────────────────────────────
    @PostMapping("/register")
    public ResponseEntity<?> createUser(@Validated @RequestBody RegisterRequest request) {
        logger.info("📝 Register request received for email: {}", request.getEmail());
        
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
            
            // Check if email already exists in USERS table
            if (emailExists(request.getEmail())) {
                logger.warn("Email already registered: {}", request.getEmail());
                return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of(
                    "success", false,
                    "message", "Email already registered. Please login instead.",
                    "code", "ALREADY_REGISTERED"
                ));
            }
            
            String username = request.getUsername();
            if (username == null || username.trim().isEmpty()) {
                username = request.getName().toLowerCase().replace(" ", ".");
            }
            
            String role = "EMPLOYEE";
            if (request.getRole() != null) {
                String inputRole = request.getRole().toUpperCase();
                if (inputRole.equals("ADMIN") || inputRole.equals("HR") || 
                    inputRole.equals("ROLE_ADMIN") || inputRole.equals("ROLE_HR")) {
                    role = "HR";
                    logger.info("Setting role to HR for user: {}", request.getEmail());
                }
            }
            
            String finalUsername = username;
            int counter = 0;
            while (userExists(finalUsername)) {
                finalUsername = username + (++counter);
                logger.info("Username exists, trying alternative: {}", finalUsername);
            }
            
            User user = userService.registerUser(
                finalUsername, 
                request.getEmail(), 
                request.getPassword(),
                request.getPhoneNumber(),
                request.getDepartment() != null ? request.getDepartment() : 
                    (role.equals("HR") ? "Human Resources" : "General"),
                request.getPosition(),
                role
            );
            
            logger.info("✅ User registered successfully with ID: {}, Role: {}", user.getId(), role);
            
            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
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

    // ────────────────────────── LOGIN ──────────────────────────────────────
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        logger.info("🔐 Login attempt for email: {}", loginRequest.getEmail());

        try {
            if (!emailExists(loginRequest.getEmail())) {
                logger.warn("Login failed - user not found: {}", loginRequest.getEmail());
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                    "success", false,
                    "message", "Invalid email or password"
                ));
            }

            User user = userService.getUserByEmail(loginRequest.getEmail());
            
            if (user.getPassword() == null || user.getPassword().isEmpty()) {
                logger.warn("Login failed - user has no password set: {}", loginRequest.getEmail());
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                    "success", false,
                    "message", "Account exists but no password set. Please use 'Forgot Password' to set one.",
                    "code", "NO_PASSWORD_SET"
                ));
            }

            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword())
            );

            User authenticatedUser = userService.getUserByEmail(loginRequest.getEmail());
            String code = twoFactorService.generateVerificationCode();

            logger.info("📧 OTP for {}: {}", authenticatedUser.getEmail(), code);
            twoFactorService.sendVerificationCode(authenticatedUser.getEmail(), code);
            cacheService.store2FACode(authenticatedUser.getEmail(), code, 300);

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "2FA code sent");
            response.put("email", authenticatedUser.getEmail());
            response.put("needsOtp", true);
            response.put("debug_mode", true);
            response.put("otp", code); // For development only!

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            logger.error("Login failed for email: {}", loginRequest.getEmail(), e);
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                "success", false,
                "message", "Invalid email or password"
            ));
        }
    }

    // ────────────────────────── VERIFY OTP ─────────────────────────────────
    @PostMapping("/verify-otp")
    public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        String otp = body.get("otp");

        logger.info("🔐 Verify OTP request for email: {}", email);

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

            Authentication auth = new UsernamePasswordAuthenticationToken(
                    UserPrincipal.create(user), null, UserPrincipal.create(user).getAuthorities());
            SecurityContextHolder.getContext().setAuthentication(auth);

            String jwt = tokenProvider.generateToken(auth);
            cacheService.remove2FACode(email);

            Map<String, Object> userMap = new HashMap<>();
            userMap.put("id", user.getId());
            userMap.put("username", user.getUsername());
            userMap.put("email", user.getEmail());
            userMap.put("roles", user.getRoles());
            userMap.put("name", user.getUsername());

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Login successful");
            response.put("success", true);
            response.put("token", jwt);
            response.put("user", userMap);
            
            logger.info("✅ OTP verified successfully for: {}", email);
            logger.info("🔑 JWT Token generated (first 50 chars): {}", jwt.substring(0, Math.min(50, jwt.length())));

            return ResponseEntity.ok(response);
        }

        logger.warn("❌ Invalid OTP for: {}", email);
        return ResponseEntity.badRequest().body(Map.of(
                "success", false,
                "message", "Invalid or expired OTP"
        ));
    }

    // ────────────────────────── VERIFY TOKEN (CRITICAL ADDITION!) ────────────
    @GetMapping("/verify-token")
    public ResponseEntity<?> verifyToken(@RequestHeader(value = "Authorization", required = false) String authHeader) {
        logger.info("🔑 Verify token request received");
        
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            logger.warn("No valid Authorization header found");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                "valid", false,
                "message", "No token provided"
            ));
        }
        
        String token = authHeader.substring(7);
        boolean isValid = tokenProvider.validateToken(token);
        
        if (isValid) {
            try {
                Long userId = tokenProvider.getUserIdFromJWT(token);
                logger.info("✅ Token is valid for user ID: {}", userId);
                
                User user = userService.getUserById(userId);
                
                return ResponseEntity.ok(Map.of(
                    "valid", true,
                    "userId", userId,
                    "email", user != null ? user.getEmail() : null,
                    "message", "Token is valid"
                ));
            } catch (Exception e) {
                logger.error("Error extracting user ID from token", e);
                return ResponseEntity.ok(Map.of(
                    "valid", true,
                    "message", "Token is valid but user details unavailable"
                ));
            }
        } else {
            logger.warn("❌ Token validation failed");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                "valid", false,
                "message", "Token is invalid or expired"
            ));
        }
    }

    // ────────────────────────── FORGOT PASSWORD ────────────────────────────
    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        logger.info("Forgot password request for email: {}", email);
        
        try {
            User user = userService.getUserByEmail(email);
            if (user == null) {
                logger.warn("Password reset requested for non-existent email: {}", email);
                return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "If an account exists with this email, you will receive a reset link"
                ));
            }
            
            String resetToken = UUID.randomUUID().toString();
            cacheService.storeResetToken(email, resetToken, 900);
            String resetLink = "http://localhost:8081/reset-password?token=" + resetToken;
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

    // ────────────────────────── VALIDATE RESET TOKEN ────────────────────────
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

    // ────────────────────────── RESET PASSWORD ─────────────────────────────
    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> body) {
        String token = body.get("token");
        String newPassword = body.get("newPassword");
        
        logger.info("Reset password request with token: {}", token);
        
        if (token == null || token.isBlank() || newPassword == null || newPassword.isBlank()) {
            return ResponseEntity.badRequest()
                .body(Map.of("success", false, "message", "Token and new password are required"));
        }
        
        if (newPassword.length() < 6) {
            return ResponseEntity.badRequest()
                .body(Map.of("success", false, "message", "Password must be at least 6 characters"));
        }
        
        try {
            String email = cacheService.getEmailByResetToken(token);
            
            if (email == null) {
                return ResponseEntity.badRequest()
                    .body(Map.of("success", false, "message", "Invalid or expired reset token"));
            }
            
            userService.resetPassword(email, newPassword);
            cacheService.removeResetToken(token);
            
            logger.info("Password reset successfully for: {}", email);
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Password has been reset successfully. Please login."
            ));
            
        } catch (Exception e) {
            logger.error("Error resetting password", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("success", false, "message", "Error resetting password: " + e.getMessage()));
        }
    }

    // ────────────────────────── GET CURRENT USER ───────────────────────────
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
        response.put("name", user.getUsername());
        return ResponseEntity.ok(response);
    }
}