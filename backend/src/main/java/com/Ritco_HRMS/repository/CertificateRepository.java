

package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.Certificate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CertificateRepository extends JpaRepository<Certificate, Long> {
    List<Certificate> findByEmployeeEmployeeId(Long employeeId);
    List<Certificate> findByRecruitmentRecruitmentId(Long recruitmentId);
    List<Certificate> findByType(String type);
    List<Certificate> findByStatus(String status);
}