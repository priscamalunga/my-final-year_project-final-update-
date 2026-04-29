

package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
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
}