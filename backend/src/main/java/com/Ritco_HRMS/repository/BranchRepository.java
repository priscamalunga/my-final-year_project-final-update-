

// package com.Ritco_HRMS.repository;

// import com.Ritco_HRMS.model.Branch;
// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.data.jpa.repository.Query;
// import org.springframework.data.repository.query.Param;
// import org.springframework.stereotype.Repository;

// import java.util.List;
// import java.util.Optional;

// @Repository
// public interface BranchRepository extends JpaRepository<Branch, Long> {

//     List<Branch> findByBranchNameContainingIgnoreCaseOrLocationContainingIgnoreCaseOrManagerContainingIgnoreCase(
//             String branchName, String location, String manager);
    
//     // Fix: Use separate queries or JOIN FETCH only one collection
//     @Query("SELECT DISTINCT b FROM Branch b LEFT JOIN FETCH b.employees WHERE b.branchId = :id")
//     Optional<Branch> findBranchWithEmployees(@Param("id") Long id);
    
//     @Query("SELECT DISTINCT b FROM Branch b LEFT JOIN FETCH b.vehicles WHERE b.branchId = :id")
//     Optional<Branch> findBranchWithVehicles(@Param("id") Long id);
    
//     @Query("SELECT b FROM Branch b WHERE b.totalEmployees < :minEmployees OR b.totalVehicles < :minVehicles")
//     List<Branch> findBranchesWithLowResources(@Param("minEmployees") int minEmployees, 
//                                                @Param("minVehicles") int minVehicles);
    
//     List<Branch> findByStatusIgnoreCase(String status);
    
//     List<Branch> findByLocationContainingIgnoreCase(String location);
// }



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

    List<Branch> findByBranchNameContainingIgnoreCaseOrLocationContainingIgnoreCaseOrManagerContainingIgnoreCase(
            String branchName, String location, String manager);
    
    // Fetch branch with employees only (not vehicles)
    @Query("SELECT DISTINCT b FROM Branch b LEFT JOIN FETCH b.employees WHERE b.branchId = :id")
    Optional<Branch> findBranchWithEmployees(@Param("id") Long id);
    
    // Fetch branch with vehicles only (not employees)
    @Query("SELECT DISTINCT b FROM Branch b LEFT JOIN FETCH b.vehicles WHERE b.branchId = :id")
    Optional<Branch> findBranchWithVehicles(@Param("id") Long id);
    
    // For detailed view - fetch separately to avoid cartesian product
    @Query("SELECT b FROM Branch b WHERE b.branchId = :id")
    Optional<Branch> findBranchById(@Param("id") Long id);
    
    @Query("SELECT b FROM Branch b WHERE b.totalEmployees < :minEmployees OR b.totalVehicles < :minVehicles")
    List<Branch> findBranchesWithLowResources(@Param("minEmployees") int minEmployees, 
                                               @Param("minVehicles") int minVehicles);
    
    List<Branch> findByStatusIgnoreCase(String status);
    
    List<Branch> findByLocationContainingIgnoreCase(String location);
}