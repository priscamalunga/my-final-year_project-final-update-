package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.UserProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserProfileRepository extends JpaRepository<UserProfile, Long> {
    
    Optional<UserProfile> findByUserId(Long userId);
    Optional<UserProfile> findByUser_Email(String email);
    boolean existsByUserId(Long userId);
}