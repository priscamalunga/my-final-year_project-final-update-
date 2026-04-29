package com.Ritco_HRMS.controller;

import com.Ritco_HRMS.model.UserProfile;
import com.Ritco_HRMS.service.ProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class ProfileController {
    
    @Autowired
    private ProfileService profileService;
    
    // Get user profile
    @GetMapping("/{userId}/profile")
    public ResponseEntity<?> getProfile(@PathVariable Long userId) {
        try {
            // Verify the authenticated user can access this profile
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            String currentUsername = auth.getName();
            
            UserProfile profile = profileService.getProfileByUserId(userId);
            
            // Simple authorization check (you can enhance this)
            if (!profile.getUser().getEmail().equals(currentUsername)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error", "Access denied"));
            }
            
            return ResponseEntity.ok(profileService.convertToDTO(profile));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("error", e.getMessage()));
        }
    }
    
    // Get current user's profile (for authenticated user)
    @GetMapping("/me/profile")
    public ResponseEntity<?> getMyProfile() {
        try {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            String currentUsername = auth.getName();
            
            // You need to implement a method to get user by email
            // For now, let's assume you have a way to get current user's ID
            // This is a placeholder - adjust based on your User entity
            var currentUser = org.springframework.security.core.userdetails.User.class.cast(auth.getPrincipal());
            
            // Since we don't have userId, let's create an endpoint that works with email
            return ResponseEntity.ok(Map.of(
                "message", "Get current user profile endpoint",
                "username", currentUsername
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("error", "Failed to get profile"));
        }
    }
    
    // Update user profile
    @PutMapping("/{userId}/profile")
    public ResponseEntity<?> updateProfile(
            @PathVariable Long userId,
            @RequestBody Map<String, String> profileData) {
        try {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            String currentUsername = auth.getName();
            
            // Get existing profile to check ownership
            UserProfile existingProfile = profileService.getProfileByUserId(userId);
            
            if (!existingProfile.getUser().getEmail().equals(currentUsername)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error", "Access denied"));
            }
            
            // Create profile object from request data
            UserProfile profileDetails = new UserProfile();
            profileDetails.setPhone(profileData.getOrDefault("phone", ""));
            profileDetails.setLocation(profileData.getOrDefault("location", ""));
            profileDetails.setBio(profileData.getOrDefault("bio", ""));
            profileDetails.setCompany(profileData.getOrDefault("company", ""));
            
            UserProfile updatedProfile = profileService.updateProfile(userId, profileDetails);
            
            return ResponseEntity.ok(profileService.convertToDTO(updatedProfile));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("error", "Failed to update profile"));
        }
    }
    
    // Upload profile image
    @PostMapping("/{userId}/profile-image")
    public ResponseEntity<?> uploadProfileImage(
            @PathVariable Long userId,
            @RequestParam("image") MultipartFile file) {
        try {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            String currentUsername = auth.getName();
            
            // Verify ownership (simplified)
            UserProfile existingProfile = profileService.getProfileByUserId(userId);
            if (!existingProfile.getUser().getEmail().equals(currentUsername)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error", "Access denied"));
            }
            
            String imageUrl = profileService.uploadProfileImage(userId, file);
            
            return ResponseEntity.ok(Map.of(
                "message", "Profile image uploaded successfully",
                "imageUrl", imageUrl
            ));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", e.getMessage()));
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("error", "Failed to upload image"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("error", "Internal server error"));
        }
    }
    
    // Get profile image
    @GetMapping("/{userId}/profile-image")
    public ResponseEntity<byte[]> getProfileImage(@PathVariable Long userId) {
        try {
            UserProfile profile = profileService.getProfileByUserId(userId);
            
            if (profile.getProfileImageUrl() == null) {
                return ResponseEntity.notFound().build();
            }
            
            String filename = profile.getProfileImageUrl().substring(profile.getProfileImageUrl().lastIndexOf("/") + 1);
            byte[] imageBytes = profileService.getProfileImage(filename);
            
            // Determine content type
            String contentType = "image/jpeg"; // default
            if (filename.toLowerCase().endsWith(".png")) {
                contentType = "image/png";
            } else if (filename.toLowerCase().endsWith(".gif")) {
                contentType = "image/gif";
            }
            
            return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .body(imageBytes);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    // Simple endpoint for serving images (if needed)
    @GetMapping("/profile/images/{filename}")
    public ResponseEntity<byte[]> getImage(@PathVariable String filename) {
        try {
            byte[] imageBytes = profileService.getProfileImage(filename);
            
            String contentType = "image/jpeg";
            if (filename.toLowerCase().endsWith(".png")) {
                contentType = "image/png";
            } else if (filename.toLowerCase().endsWith(".gif")) {
                contentType = "image/gif";
            }
            
            return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .body(imageBytes);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
}