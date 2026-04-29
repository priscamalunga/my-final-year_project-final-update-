

package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.Performance;
import com.Ritco_HRMS.model.ReviewStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PerformanceRepository extends JpaRepository<Performance, Long> {
    List<Performance> findByEmployeeEmail(String employeeEmail);
    List<Performance> findByStatus(ReviewStatus status);
    List<Performance> findTop10ByOrderByReviewDateDesc();
}