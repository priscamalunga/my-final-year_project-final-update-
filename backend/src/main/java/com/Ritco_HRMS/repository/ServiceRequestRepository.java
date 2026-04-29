package com.Ritco_HRMS.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Ritco_HRMS.model.Announcement;

public interface ServiceRequestRepository extends JpaRepository<Announcement, Long> {
}