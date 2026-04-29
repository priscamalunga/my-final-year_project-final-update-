// src/main/java/com/Ritco_HRMS/repository/LeaveRepository.java
package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.Leave;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LeaveRepository extends JpaRepository<Leave, Long> {
    List<Leave> findByStatus(String status);
    List<Leave> findByEmployeeNameContainingIgnoreCase(String name);
}