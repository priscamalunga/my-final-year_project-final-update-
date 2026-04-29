package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.JobRequirement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface JobRequirementRepository extends JpaRepository<JobRequirement, Long> {
    List<JobRequirement> findByIsActiveTrue();
    List<JobRequirement> findByJobTitleContainingIgnoreCase(String title);
}