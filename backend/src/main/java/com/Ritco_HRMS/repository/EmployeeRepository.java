

// package com.Ritco_HRMS.repository;

// import com.Ritco_HRMS.model.Employee;
// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.data.jpa.repository.Query;
// import org.springframework.data.repository.query.Param;
// import org.springframework.stereotype.Repository;
// import java.util.List;
// import java.util.Optional;
// @Repository
// public interface EmployeeRepository extends JpaRepository<Employee, Long> {

//     @Query("SELECT e FROM Employee e WHERE e.branch IS NULL OR e.branch.branchId IS NULL")
//     List<Employee> findEmployeesWithoutBranch();

//     List<Employee> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailContainingIgnoreCase(
//         String firstName, String lastName, String email);

//     Optional<Employee> findByEmployeeId(Long employeeId);
//     Optional<Employee> findByEmail(String email);

//     List<Employee> findByBranchBranchId(Long branchId);

//     @Query("SELECT e FROM Employee e WHERE e.status = 'Active'")
//     List<Employee> findAllActive();

//     @Query("SELECT e FROM Employee e WHERE e.status = 'Active' " +
//            "AND (LOWER(e.position) = LOWER(:role) OR LOWER(e.jobTitle) = LOWER(:role))")
//     List<Employee> findActiveByRole(@Param("role") String role);

//     @Query("SELECT e FROM Employee e WHERE e.status = 'Active' " +
//            "AND LOWER(e.department) = LOWER(:branch)")
//     List<Employee> findActiveByBranch(@Param("branch") String branch);

//     @Query("SELECT DISTINCT e.jobTitle FROM Employee e WHERE e.jobTitle IS NOT NULL AND e.status = 'Active'")
//     List<String> findDistinctRoles();

//     @Query("SELECT DISTINCT e.department FROM Employee e WHERE e.department IS NOT NULL AND e.status = 'Active'")
//     List<String> findDistinctBranches();

//     @Query("SELECT e FROM Employee e WHERE e.status = 'Active' AND " +
//            "(LOWER(e.firstName) LIKE LOWER(CONCAT('%', :q, '%')) " +
//            " OR LOWER(e.lastName) LIKE LOWER(CONCAT('%', :q, '%')) " +
//            " OR LOWER(e.email) LIKE LOWER(CONCAT('%', :q, '%')) " +
//            " OR CAST(e.employeeId AS string) LIKE CONCAT('%', :q, '%'))")
//     List<Employee> searchEmployees(@Param("q") String query);
// }


package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    @Query("SELECT e FROM Employee e WHERE e.branch IS NULL OR e.branch.branchId IS NULL")
    List<Employee> findEmployeesWithoutBranch();

    List<Employee> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailContainingIgnoreCase(
        String firstName, String lastName, String email);

    Optional<Employee> findByEmployeeId(Long employeeId);
    Optional<Employee> findByEmail(String email);

    List<Employee> findByBranchBranchId(Long branchId);

    @Query("SELECT e FROM Employee e WHERE e.status = 'Active'")
    List<Employee> findAllActive();

    @Query("SELECT e FROM Employee e WHERE e.status = 'Active' " +
           "AND (LOWER(e.position) = LOWER(:role) OR LOWER(e.jobTitle) = LOWER(:role))")
    List<Employee> findActiveByRole(@Param("role") String role);

    @Query("SELECT e FROM Employee e WHERE e.status = 'Active' " +
           "AND LOWER(e.department) = LOWER(:branch)")
    List<Employee> findActiveByBranch(@Param("branch") String branch);

    @Query("SELECT DISTINCT e.jobTitle FROM Employee e WHERE e.jobTitle IS NOT NULL AND e.status = 'Active'")
    List<String> findDistinctRoles();

    @Query("SELECT DISTINCT e.department FROM Employee e WHERE e.department IS NOT NULL AND e.status = 'Active'")
    List<String> findDistinctBranches();

    @Query("SELECT e FROM Employee e WHERE e.status = 'Active' AND " +
           "(LOWER(e.firstName) LIKE LOWER(CONCAT('%', :q, '%')) " +
           " OR LOWER(e.lastName) LIKE LOWER(CONCAT('%', :q, '%')) " +
           " OR LOWER(e.email) LIKE LOWER(CONCAT('%', :q, '%')) " +
           " OR CAST(e.employeeId AS string) LIKE CONCAT('%', :q, '%'))")
    List<Employee> searchEmployees(@Param("q") String query);

    // ==================== ANNUAL LEAVE BALANCE METHODS ====================
    
    /**
     * Deduct days from employee's annual leave balance
     * Returns number of rows affected (1 if successful, 0 if failed or insufficient balance)
     */
    @Modifying
    @Transactional
    @Query("UPDATE Employee e SET e.annualLeaveBalance = e.annualLeaveBalance - :days " +
           "WHERE e.employeeId = :employeeId AND e.annualLeaveBalance >= :days")
    int deductAnnualBalance(@Param("employeeId") Long employeeId, @Param("days") int days);
    
    /**
     * Restore days to employee's annual leave balance (when leave is rejected after approval)
     */
    @Modifying
    @Transactional
    @Query("UPDATE Employee e SET e.annualLeaveBalance = e.annualLeaveBalance + :days " +
           "WHERE e.employeeId = :employeeId")
    int restoreAnnualBalance(@Param("employeeId") Long employeeId, @Param("days") int days);
    
    /**
     * Get employee's current annual leave balance
     */
    @Query("SELECT e.annualLeaveBalance FROM Employee e WHERE e.employeeId = :employeeId")
    Integer getAnnualLeaveBalance(@Param("employeeId") Long employeeId);
    
    /**
     * Find employees with low annual leave balance (less than specified days)
     */
    @Query("SELECT e FROM Employee e WHERE e.status = 'Active' AND e.annualLeaveBalance < :threshold")
    List<Employee> findEmployeesWithLowBalance(@Param("threshold") int threshold);
    
    /**
     * Find employees who have used more than specified percentage of their annual leave
     * (assuming total annual entitlement is 30 days)
     */
    @Query("SELECT e FROM Employee e WHERE e.status = 'Active' " +
           "AND (30 - e.annualLeaveBalance) > :usedDays")
    List<Employee> findEmployeesWithHighLeaveUsage(@Param("usedDays") int usedDays);
    
    /**
     * Reset annual leave balance for new year (sets all active employees to 30 days)
     */
    @Modifying
    @Transactional
    @Query("UPDATE Employee e SET e.annualLeaveBalance = 30 WHERE e.status = 'Active'")
    int resetAnnualBalanceForNewYear();
    
    /**
     * Set custom annual leave balance for a specific employee
     */
    @Modifying
    @Transactional
    @Query("UPDATE Employee e SET e.annualLeaveBalance = :newBalance WHERE e.employeeId = :employeeId")
    int setAnnualBalance(@Param("employeeId") Long employeeId, @Param("newBalance") int newBalance);
}