
package com.Ritco_HRMS.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.Ritco_HRMS.model.User;
import com.Ritco_HRMS.model.UserRole;
import com.Ritco_HRMS.repository.UserRepository;
import com.Ritco_HRMS.repository.UserRoleRepository;

import java.time.LocalDateTime;
import java.util.*;

@Service
@Transactional
public class UserService {
    private static final Logger logger = LoggerFactory.getLogger(UserService.class);
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final UserRoleRepository userRoleRepository;

    @Autowired
    public UserService(UserRepository userRepository, 
                       PasswordEncoder passwordEncoder,
                       UserRoleRepository userRoleRepository) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.userRoleRepository = userRoleRepository;
    }

    public User registerUser(String username, String email, String password, 
                             String phoneNumber, 
                             String department, String position, String role) {
        logger.info("registerUser called: username={}, email={}, role={}", username, email, role);
        
        try {
            // Validate inputs
            if (username == null || username.trim().isEmpty()) {
                throw new IllegalArgumentException("Username is required");
            }
            if (email == null || email.trim().isEmpty()) {
                throw new IllegalArgumentException("Email is required");
            }
            if (password == null || password.trim().isEmpty()) {
                throw new IllegalArgumentException("Password is required");
            }
            
            // Check if username already exists
            if (userRepository.findByUsername(username).isPresent()) {
                throw new IllegalArgumentException("Username '" + username + "' is already taken");
            }
            
            // Check if email already exists
            if (userRepository.findByEmail(email).isPresent()) {
                throw new IllegalArgumentException("Email '" + email + "' is already registered");
            }
            
            // Create and save user
            User user = new User();
            user.setUsername(username);
            user.setEmail(email);
            user.setPassword(passwordEncoder.encode(password));
            user.setPhoneNumber(phoneNumber);
            user.setDepartment(department);
            user.setPosition(position);
            user.setHireDate(LocalDateTime.now());
            
            // Generate employee ID
            String employeeId = "EMP" + System.currentTimeMillis() % 10000;
            user.setEmployeeId(employeeId);
            
            // Create UserRole set
            Set<UserRole> userRoles = new HashSet<>();
            
            // Add EMPLOYEE role by default
            UserRole employeeRole = new UserRole();
            employeeRole.setUser(user);
            employeeRole.setRole("EMPLOYEE");
            userRoles.add(employeeRole);
            
            // Add HR role if specified
            if (role != null && (role.equalsIgnoreCase("HR") || role.equalsIgnoreCase("ADMIN"))) {
                UserRole hrRole = new UserRole();
                hrRole.setUser(user);
                hrRole.setRole("HR");
                userRoles.add(hrRole);
                logger.info("✅ Adding HR role to user: {}", email);
            }
            
            user.setUserRoles(userRoles);
            
            User savedUser = userRepository.save(user);
            logger.info("✅ User registered successfully with ID: {}, employeeId: {}, roles: {}", 
                       savedUser.getId(), savedUser.getEmployeeId(), savedUser.getRoles());
            return savedUser;
            
        } catch (Exception e) {
            logger.error("❌ Error saving user to database: ", e);
            throw new RuntimeException("Failed to register user: " + e.getMessage(), e);
        }
    }

    public User registerUser(String username, String email, String password) {
        return registerUser(username, email, password, null, null, null, "EMPLOYEE");
    }

    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("User not found with id: " + id));
    }

    public User getUserByEmail(String email) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            logger.info("🔍 Found user by email: {}, roles: {}", email, user.getRoles());
            return user;
        }
        logger.warn("⚠️ User not found with email: {}", email);
        return null;
    }

    public boolean userExists(String username) {
        return userRepository.findByUsername(username).isPresent();
    }

    public boolean emailExists(String email) {
        return userRepository.findByEmail(email).isPresent();
    }

    public User updateUserPassword(Long id, String newPassword) {
        if (newPassword == null || newPassword.isBlank()) {
            throw new IllegalArgumentException("New password cannot be empty");
        }
        User user = getUserById(id);
        user.setPassword(passwordEncoder.encode(newPassword));
        return userRepository.save(user);
    }

    public User updateUser(Long id, User userDetails) {
        User user = getUserById(id);
        
        if (userDetails.getUsername() != null && !userDetails.getUsername().isBlank()) {
            if (!userDetails.getUsername().equals(user.getUsername()) && userExists(userDetails.getUsername())) {
                throw new IllegalArgumentException("Username already exists");
            }
            user.setUsername(userDetails.getUsername());
        }
        
        if (userDetails.getEmail() != null && !userDetails.getEmail().isBlank()) {
            if (!userDetails.getEmail().equals(user.getEmail()) && emailExists(userDetails.getEmail())) {
                throw new IllegalArgumentException("Email already exists");
            }
            user.setEmail(userDetails.getEmail());
        }
        
        if (userDetails.getPhoneNumber() != null) {
            user.setPhoneNumber(userDetails.getPhoneNumber());
        }
        
        if (userDetails.getDepartment() != null) {
            user.setDepartment(userDetails.getDepartment());
        }
        
        if (userDetails.getPosition() != null) {
            user.setPosition(userDetails.getPosition());
        }
        
        if (userDetails.getPassword() != null && !userDetails.getPassword().isBlank()) {
            user.setPassword(passwordEncoder.encode(userDetails.getPassword()));
        }
        
        return userRepository.save(user);
    }
    
    @Transactional
    public User updateUserRoles(Long userId, Set<String> roles) {
        logger.info("Updating roles for user ID: {}", userId);
        
        User user = getUserById(userId);
        
        // Remove existing roles
        userRoleRepository.deleteAllByUserId(userId);
        
        // Add new roles
        Set<UserRole> newRoles = new HashSet<>();
        for (String role : roles) {
            UserRole userRole = new UserRole();
            userRole.setUser(user);
            userRole.setRole(role.toUpperCase());
            newRoles.add(userRole);
        }
        
        user.setUserRoles(newRoles);
        
        return userRepository.save(user);
    }

    @Transactional
    public User makeUserAdmin(Long userId) {
        logger.info("Making user admin: {}", userId);
        
        User user = getUserById(userId);
        
        // Check if user already has HR role
        if (!user.hasRole("HR")) {
            UserRole hrRole = new UserRole();
            hrRole.setUser(user);
            hrRole.setRole("HR");
            user.getUserRoles().add(hrRole);
            user = userRepository.save(user);
            logger.info("✅ User {} is now an admin", userId);
        }
        
        return user;
    }

    public void resetPassword(String email, String newPassword) {
        logger.info("Resetting password for email: {}", email);
        
        try {
            User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found with email: " + email));
            
            if (newPassword == null || newPassword.trim().isEmpty()) {
                throw new IllegalArgumentException("New password cannot be empty");
            }
            
            if (newPassword.length() < 8) {
                throw new IllegalArgumentException("Password must be at least 8 characters");
            }
            
            user.setPassword(passwordEncoder.encode(newPassword));
            userRepository.save(user);
            
            logger.info("✅ Password reset successfully for user: {}", email);
            
        } catch (Exception e) {
            logger.error("❌ Error resetting password for email: {}", email, e);
            throw new RuntimeException("Failed to reset password: " + e.getMessage());
        }
    }

    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new IllegalArgumentException("User not found with id: " + id);
        }
        userRepository.deleteById(id);
    }

    public List<User> getAllUsers() {
        List<User> users = userRepository.findAll();
        for (User user : users) {
            logger.debug("User: {}, Roles: {}", user.getEmail(), user.getRoles());
        }
        return users;
    }

    public List<User> getUsersByRole(String role) {
        List<User> allUsers = userRepository.findAll();
        List<User> filteredUsers = new ArrayList<>();
        
        for (User user : allUsers) {
            if (user.hasRole(role)) {
                filteredUsers.add(user);
            }
        }
        
        return filteredUsers;
    }

    public List<User> getUsersByDepartment(String department) {
        List<User> allUsers = userRepository.findAll();
        List<User> filteredUsers = new ArrayList<>();
        
        for (User user : allUsers) {
            if (department.equals(user.getDepartment())) {
                filteredUsers.add(user);
            }
        }
        
        return filteredUsers;
    }
}