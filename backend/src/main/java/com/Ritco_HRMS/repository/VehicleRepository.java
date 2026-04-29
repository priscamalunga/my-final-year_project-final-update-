

package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.Vehicle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, Long> {
    
    // Find vehicles without a branch assignment
    @Query("SELECT v FROM Vehicle v WHERE v.branch IS NULL OR v.branch.branchId IS NULL")
    List<Vehicle> findVehiclesWithoutBranch();
    
    // Search vehicles
    List<Vehicle> findByRegistrationNumberContainingIgnoreCaseOrMakeModelContainingIgnoreCase(
        String registrationNumber, String makeModel);
     List<Vehicle> findByRegistrationNumberContainingIgnoreCaseOrDriverNameContainingIgnoreCase(
        String registrationNumber, String driverName);
    // Find vehicles by branch ID
    List<Vehicle> findByBranchBranchId(Long branchId);
}