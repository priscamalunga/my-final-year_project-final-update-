package com.Ritco_HRMS.service;

import com.Ritco_HRMS.model.User;
import com.Ritco_HRMS.model.UserProfile;
import com.Ritco_HRMS.repository.UserProfileRepository;
import com.Ritco_HRMS.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.Base64;
import java.util.UUID;

@Service
@Transactional
public class ProfileService {
    
    @Autowired
    private UserProfileRepository profileRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Value("${profile.image.upload.dir:./uploads/profile-images}")
    private String uploadDir;
    
    public UserProfile getProfileByUserId(Long userId) {
        return profileRepository.findByUserId(userId)
                .orElseGet(() -> {
                    // Create default profile if not exists
                    User user = userRepository.findById(userId)
                            .orElseThrow(() -> new RuntimeException("User not found"));
                    
                    UserProfile newProfile = new UserProfile();
                    newProfile.setUser(user);
                    newProfile.setPhone("");
                    newProfile.setLocation("");
                    newProfile.setBio("");
                    newProfile.setCompany("");
                    
                    return profileRepository.save(newProfile);
                });
    }
    
    public UserProfile updateProfile(Long userId, UserProfile profileDetails) {
        UserProfile existingProfile = getProfileByUserId(userId);
        
        if (profileDetails.getPhone() != null) {
            existingProfile.setPhone(profileDetails.getPhone());
        }
        if (profileDetails.getLocation() != null) {
            existingProfile.setLocation(profileDetails.getLocation());
        }
        if (profileDetails.getBio() != null) {
            existingProfile.setBio(profileDetails.getBio());
        }
        if (profileDetails.getCompany() != null) {
            existingProfile.setCompany(profileDetails.getCompany());
        }
        
        return profileRepository.save(existingProfile);
    }
    
    public String uploadProfileImage(Long userId, MultipartFile file) throws IOException {
        // Validate file
        if (file.isEmpty()) {
            throw new RuntimeException("File is empty");
        }
        
        // Validate file type
        String contentType = file.getContentType();
        if (!contentType.startsWith("image/")) {
            throw new RuntimeException("Only image files are allowed");
        }
        
        // Validate file size (max 5MB)
        if (file.getSize() > 5 * 1024 * 1024) {
            throw new RuntimeException("File size must be less than 5MB");
        }
        
        // Create upload directory if it doesn't exist
        Path uploadPath = Paths.get(uploadDir);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }
        
        // Generate unique filename
        String originalFilename = file.getOriginalFilename();
        String fileExtension = originalFilename.substring(originalFilename.lastIndexOf("."));
        String uniqueFilename = UUID.randomUUID().toString() + fileExtension;
        
        // Save file
        Path filePath = uploadPath.resolve(uniqueFilename);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
        
        // Get or create profile
        UserProfile profile = getProfileByUserId(userId);
        String imageUrl = "/api/profile/images/" + uniqueFilename;
        profile.setProfileImageUrl(imageUrl);
        profileRepository.save(profile);
        
        return imageUrl;
    }
    
    public byte[] getProfileImage(String filename) throws IOException {
        Path filePath = Paths.get(uploadDir).resolve(filename).normalize();
        
        if (!Files.exists(filePath)) {
            throw new RuntimeException("Image not found");
        }
        
        return Files.readAllBytes(filePath);
    }
    
    public void deleteProfileImage(Long userId) {
        UserProfile profile = getProfileByUserId(userId);
        
        if (profile.getProfileImageUrl() != null) {
            try {
                String filename = profile.getProfileImageUrl().substring(profile.getProfileImageUrl().lastIndexOf("/") + 1);
                Path filePath = Paths.get(uploadDir).resolve(filename);
                Files.deleteIfExists(filePath);
            } catch (IOException e) {
                // Log error but continue
                System.err.println("Failed to delete image file: " + e.getMessage());
            }
            
            profile.setProfileImageUrl(null);
            profileRepository.save(profile);
        }
    }
    
    // Helper method to convert to DTO
    public com.Ritco_HRMS.dto.ProfileDTO convertToDTO(UserProfile profile) {
        com.Ritco_HRMS.dto.ProfileDTO dto = new com.Ritco_HRMS.dto.ProfileDTO();
        dto.setUserId(profile.getUser().getId());
        dto.setUsername(profile.getUser().getUsername());
        dto.setEmail(profile.getUser().getEmail());
        dto.setPhone(profile.getPhone());
        dto.setLocation(profile.getLocation());
        dto.setBio(profile.getBio());
        dto.setCompany(profile.getCompany());
        dto.setProfileImageUrl(profile.getProfileImageUrl());
        dto.setCreatedAt(profile.getCreatedAt());
        dto.setUpdatedAt(profile.getUpdatedAt());
        return dto;
    }
}