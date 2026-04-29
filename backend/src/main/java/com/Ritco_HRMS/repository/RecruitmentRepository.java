
package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.Recruitment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface RecruitmentRepository extends JpaRepository<Recruitment, Long> {

    List<Recruitment> findByCurrentStep(int step);
    List<Recruitment> findByFinalStatus(String status);
    List<Recruitment> findByJobPostingJobId(Long jobId);

    @Query("SELECT COUNT(r) FROM Recruitment r WHERE r.currentStep = :step")
    long countByCurrentStep(@Param("step") int step);

    @Query("SELECT COUNT(r) FROM Recruitment r WHERE r.finalStatus = :status")
    long countByFinalStatus(@Param("status") String status);

    @Query("SELECT COUNT(r) FROM Recruitment r WHERE r.systemPreSelected = true")
    long countBySystemPreSelectedTrue();

    @Query("SELECT r FROM Recruitment r WHERE " +
           "LOWER(r.fullName)        LIKE LOWER(CONCAT('%',:kw,'%')) OR " +
           "LOWER(r.email)           LIKE LOWER(CONCAT('%',:kw,'%')) OR " +
           "LOWER(r.positionApplied) LIKE LOWER(CONCAT('%',:kw,'%')) OR " +
           "LOWER(r.skills)          LIKE LOWER(CONCAT('%',:kw,'%'))")
    List<Recruitment> searchApplications(@Param("kw") String keyword);
}