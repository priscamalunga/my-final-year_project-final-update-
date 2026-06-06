// // src/main/java/com/Ritco_HRMS/repository/LeaveRepository.java
// package com.Ritco_HRMS.repository;

// import com.Ritco_HRMS.model.Leave;
// import org.springframework.data.jpa.repository.JpaRepository;
// import java.util.List;

// public interface LeaveRepository extends JpaRepository<Leave, Long> {
//     List<Leave> findByStatus(String status);
//     List<Leave> findByEmployeeNameContainingIgnoreCase(String name);
// }

// src/main/java/com/Ritco_HRMS/repository/LeaveRepository.java
package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.Leave;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface LeaveRepository extends JpaRepository<Leave, Long> {
    
    // Basic queries
    List<Leave> findByStatus(String status);
    List<Leave> findByEmployeeNameContainingIgnoreCase(String name);
    List<Leave> findByEmployeeId(String employeeId);
    List<Leave> findByEmployeeIdAndStatus(String employeeId, String status);
    
    // ==================== PAGINATED QUERIES ====================
    
    // Paginated with status filter
    Page<Leave> findByStatus(String status, Pageable pageable);
    
    // Paginated with employee filter
    Page<Leave> findByEmployeeId(String employeeId, Pageable pageable);
    
    // Paginated with employee and status filter
    Page<Leave> findByEmployeeIdAndStatus(String employeeId, String status, Pageable pageable);
    
    // Paginated with search by employee name
    Page<Leave> findByEmployeeNameContainingIgnoreCase(String employeeName, Pageable pageable);
    
    // Paginated with status and search combined
    @Query("SELECT l FROM Leave l WHERE " +
           "(:status IS NULL OR l.status = :status) AND " +
           "(:search IS NULL OR LOWER(l.employeeName) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<Leave> findByStatusAndSearch(@Param("status") String status, 
                                       @Param("search") String search, 
                                       Pageable pageable);
    
    // Paginated with date range filter
    @Query("SELECT l FROM Leave l WHERE " +
           "(:startDate IS NULL OR l.startDate >= :startDate) AND " +
           "(:endDate IS NULL OR l.endDate <= :endDate)")
    Page<Leave> findByDateRange(@Param("startDate") LocalDate startDate,
                                 @Param("endDate") LocalDate endDate,
                                 Pageable pageable);
    
    // Combined filters: status, date range, and search
    @Query("SELECT l FROM Leave l WHERE " +
           "(:status IS NULL OR l.status = :status) AND " +
           "(:search IS NULL OR LOWER(l.employeeName) LIKE LOWER(CONCAT('%', :search, '%'))) AND " +
           "(:startDate IS NULL OR l.startDate >= :startDate) AND " +
           "(:endDate IS NULL OR l.endDate <= :endDate)")
    Page<Leave> findAllWithFilters(@Param("status") String status,
                                    @Param("search") String search,
                                    @Param("startDate") LocalDate startDate,
                                    @Param("endDate") LocalDate endDate,
                                    Pageable pageable);
    
    // Get approved annual leaves for an employee (for balance calculation)
    @Query("SELECT l FROM Leave l WHERE l.employeeId = :employeeId AND l.status = 'Approved' AND l.deductFromAnnualBalance = true")
    List<Leave> findApprovedAnnualLeavesByEmployeeId(@Param("employeeId") String employeeId);
    
    // Count by status
    long countByStatus(String status);
    
    // Count by employee and status
    long countByEmployeeIdAndStatus(String employeeId, String status);
}