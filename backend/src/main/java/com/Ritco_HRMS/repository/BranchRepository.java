package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.Branch;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BranchRepository extends JpaRepository<Branch, Long> {

    // Search by branch name, location or manager
    List<Branch> findByBranchNameContainingIgnoreCaseOrLocationContainingIgnoreCaseOrManagerContainingIgnoreCase(
            String branchName, String location, String manager);
    
    // Fetch branch with employees and vehicles eagerly to avoid LazyInitializationException
    @Query("SELECT DISTINCT b FROM Branch b " +
           "LEFT JOIN FETCH b.employees " +
           "LEFT JOIN FETCH b.vehicles " +
           "WHERE b.branchId = :id")
    Optional<Branch> findBranchWithEmployeesAndVehicles(@Param("id") Long id);
    
    // Custom query to find branches with low resources
    @Query("SELECT b FROM Branch b WHERE b.totalEmployees < :minEmployees OR b.totalVehicles < :minVehicles")
    List<Branch> findBranchesWithLowResources(@Param("minEmployees") int minEmployees, 
                                               @Param("minVehicles") int minVehicles);
    
    // Find active branches
    List<Branch> findByStatusIgnoreCase(String status);
    
    // Find branches by location
    List<Branch> findByLocationContainingIgnoreCase(String location);
}