// package com.Ritco_HRMS.service;

// import com.Ritco_HRMS.dto.BranchWithDetailsDTO;
// import com.Ritco_HRMS.dto.EmployeeDTO;
// import com.Ritco_HRMS.dto.VehicleDTO;
// import com.Ritco_HRMS.model.Branch;
// import com.Ritco_HRMS.model.Employee;
// import com.Ritco_HRMS.model.Vehicle;
// import com.Ritco_HRMS.repository.BranchRepository;
// import com.Ritco_HRMS.repository.EmployeeRepository;
// import com.Ritco_HRMS.repository.VehicleRepository;
// import lombok.extern.slf4j.Slf4j;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;
// import org.springframework.transaction.annotation.Transactional;

// import java.util.List;
// import java.util.stream.Collectors;

// @Service
// @Slf4j
// public class BranchService {

//     @Autowired
//     private BranchRepository branchRepository;
    
//     @Autowired
//     private EmployeeRepository employeeRepository;
    
//     @Autowired
//     private VehicleRepository vehicleRepository;

//     // ==================== BASIC CRUD METHODS ====================
    
//     @Transactional(readOnly = true)
//     public List<Branch> getAllBranches() {
//         log.info("Fetching all branches");
//         return branchRepository.findAll();
//     }
    
//     @Transactional(readOnly = true)
//     public Branch getBranchById(Long id) {
//         log.info("Fetching branch by id: {}", id);
//         return branchRepository.findById(id).orElse(null);
//     }

//     @Transactional
//     public Branch createBranch(Branch branch) {
//         log.info("Creating new branch: {}", branch.getBranchName());
        
//         // Initialize default values if not provided
//         if (branch.getTotalEmployees() == null) branch.setTotalEmployees(0);
//         if (branch.getTotalVehicles() == null) branch.setTotalVehicles(0);
//         if (branch.getStatus() == null) branch.setStatus("ACTIVE");
        
//         Branch savedBranch = branchRepository.save(branch);
//         log.info("Branch created successfully with id: {}", savedBranch.getBranchId());
//         return savedBranch;
//     }

//     @Transactional
//     public Branch updateBranch(Long id, Branch branchDetails) {
//         log.info("Updating branch with id: {}", id);
        
//         Branch branch = branchRepository.findById(id).orElse(null);
//         if (branch != null) {
//             branch.setBranchName(branchDetails.getBranchName());
//             branch.setLocation(branchDetails.getLocation());
//             branch.setManager(branchDetails.getManager());
//             branch.setReportsOrNotes(branchDetails.getReportsOrNotes());
//             branch.setPhone(branchDetails.getPhone());
//             branch.setEmail(branchDetails.getEmail());
//             branch.setStatus(branchDetails.getStatus());
            
//             // Don't update totalEmployees/totalVehicles here - they're managed by assignments
//             Branch updatedBranch = branchRepository.save(branch);
//             log.info("Branch updated successfully: {}", id);
//             return updatedBranch;
//         }
        
//         log.warn("Branch not found with id: {}", id);
//         return null;
//     }

//     @Transactional
//     public void deleteBranch(Long id) {
//         log.info("Deleting branch with id: {}", id);
        
//         Branch branch = branchRepository.findById(id).orElse(null);
//         if (branch != null) {
//             // Unassign all employees and vehicles before deletion
//             branch.getEmployees().forEach(emp -> emp.setBranch(null));
//             branch.getVehicles().forEach(veh -> veh.setBranch(null));
//             branchRepository.delete(branch);
//             log.info("Branch deleted successfully: {}", id);
//         } else {
//             log.warn("Branch not found for deletion: {}", id);
//         }
//     }

//     @Transactional(readOnly = true)
//     public List<Branch> searchBranches(String keyword) {
//         log.info("Searching branches with keyword: {}", keyword);
//         return branchRepository.findByBranchNameContainingIgnoreCaseOrLocationContainingIgnoreCaseOrManagerContainingIgnoreCase(
//                 keyword, keyword, keyword);
//     }

//     // ==================== DTO METHODS ====================
    
//     @Transactional(readOnly = true)
//     public List<BranchWithDetailsDTO> getAllBranchesWithDetails() {
//         log.info("Fetching all branches with details");
//         List<Branch> branches = branchRepository.findAll();
//         return branches.stream()
//                 .map(this::convertToDTO)
//                 .collect(Collectors.toList());
//     }
    
//     @Transactional(readOnly = true)
//     public BranchWithDetailsDTO getBranchDetails(Long branchId) {
//         log.info("Fetching details for branch id: {}", branchId);
        
//         // Using the corrected method name from BranchRepository
//         Branch branch = branchRepository.findBranchWithEmployeesAndVehicles(branchId)
//                 .orElseThrow(() -> new RuntimeException("Branch not found with id: " + branchId));
        
//         return convertToDTO(branch);
//     }
    
//     /**
//      * Converts Branch entity to BranchWithDetailsDTO
//      */
//     private BranchWithDetailsDTO convertToDTO(Branch branch) {
//         BranchWithDetailsDTO dto = new BranchWithDetailsDTO();
//         dto.setBranchId(branch.getBranchId());
//         dto.setBranchName(branch.getBranchName());
//         dto.setLocation(branch.getLocation());
//         dto.setManager(branch.getManager());
//         dto.setTotalEmployees(branch.getEmployees() != null ? branch.getEmployees().size() : 0);
//         dto.setTotalVehicles(branch.getVehicles() != null ? branch.getVehicles().size() : 0);
//         dto.setReportsOrNotes(branch.getReportsOrNotes());
//         dto.setPhone(branch.getPhone());
//         dto.setEmail(branch.getEmail());
//         dto.setStatus(branch.getStatus());
        
//         // Convert employees to DTOs
//         if (branch.getEmployees() != null && !branch.getEmployees().isEmpty()) {
//             List<EmployeeDTO> employeeDTOs = branch.getEmployees().stream()
//                     .map(this::convertEmployeeToDTO)
//                     .collect(Collectors.toList());
//             dto.setEmployees(employeeDTOs);
//         }
        
//         // Convert vehicles to DTOs
//         if (branch.getVehicles() != null && !branch.getVehicles().isEmpty()) {
//             List<VehicleDTO> vehicleDTOs = branch.getVehicles().stream()
//                     .map(this::convertVehicleToDTO)
//                     .collect(Collectors.toList());
//             dto.setVehicles(vehicleDTOs);
//         }
        
//         return dto;
//     }
    
//     /**
//      * Converts Employee entity to EmployeeDTO
//      */
//     private EmployeeDTO convertEmployeeToDTO(Employee emp) {
//         EmployeeDTO empDTO = new EmployeeDTO();
//         empDTO.setEmployeeId(emp.getEmployeeId());
//         empDTO.setFirstName(emp.getFirstName());
//         empDTO.setLastName(emp.getLastName());
//         empDTO.setEmail(emp.getEmail());
//         empDTO.setDepartment(emp.getDepartment());
//         empDTO.setJobTitle(emp.getJobTitle());
//         empDTO.setStatus(emp.getStatus());
//         return empDTO;
//     }
    
//     /**
//      * Converts Vehicle entity to VehicleDTO
//      */
//     private VehicleDTO convertVehicleToDTO(Vehicle vehicle) {
//         VehicleDTO vehicleDTO = new VehicleDTO();
//         vehicleDTO.setVehicleId(vehicle.getVehicleId());
//         vehicleDTO.setRegistrationNumber(vehicle.getRegistrationNumber());
//         vehicleDTO.setMakeModel(vehicle.getMakeModel());
//         vehicleDTO.setDriverName(vehicle.getDriverName());
//         vehicleDTO.setStatus(vehicle.getStatus());
//         return vehicleDTO;
//     }

//     // ==================== AVAILABLE RESOURCES ====================
    
//     @Transactional(readOnly = true)
//     public List<EmployeeDTO> getAvailableEmployees() {
//         log.info("Fetching available employees (without branch assignment)");
//         List<Employee> unassignedEmployees = employeeRepository.findEmployeesWithoutBranch();
        
//         if (unassignedEmployees == null || unassignedEmployees.isEmpty()) {
//             log.info("No available employees found");
//             return List.of();
//         }
        
//         log.info("Found {} available employees", unassignedEmployees.size());
//         return unassignedEmployees.stream()
//                 .map(this::convertEmployeeToDTO)
//                 .collect(Collectors.toList());
//     }

//     @Transactional(readOnly = true)
//     public List<VehicleDTO> getAvailableVehicles() {
//         log.info("Fetching available vehicles (without branch assignment)");
//         List<Vehicle> unassignedVehicles = vehicleRepository.findVehiclesWithoutBranch();
        
//         if (unassignedVehicles == null || unassignedVehicles.isEmpty()) {
//             log.info("No available vehicles found");
//             return List.of();
//         }
        
//         log.info("Found {} available vehicles", unassignedVehicles.size());
//         return unassignedVehicles.stream()
//                 .map(this::convertVehicleToDTO)
//                 .collect(Collectors.toList());
//     }

//     // ==================== ASSIGNMENT METHODS ====================
    
//     @Transactional
//     public String assignEmployeeToBranch(Long branchId, Long employeeId) {
//         log.info("Assigning employee {} to branch {}", employeeId, branchId);
        
//         Branch branch = branchRepository.findBranchWithEmployeesAndVehicles(branchId)
//                 .orElseThrow(() -> new RuntimeException("Branch not found with id: " + branchId));
        
//         Employee employee = employeeRepository.findById(employeeId)
//                 .orElseThrow(() -> new RuntimeException("Employee not found with id: " + employeeId));
        
//         // Check if employee is already assigned to this branch
//         if (employee.getBranch() != null && employee.getBranch().getBranchId().equals(branchId)) {
//             log.info("Employee {} is already assigned to branch {}", employeeId, branchId);
//             return "Employee is already assigned to this branch";
//         }
        
//         // Remove from old branch if exists
//         if (employee.getBranch() != null) {
//             Branch oldBranch = employee.getBranch();
//             oldBranch.getEmployees().remove(employee);
//             oldBranch.updateCounts();
//             branchRepository.save(oldBranch);
//             log.info("Employee {} removed from old branch {}", employeeId, oldBranch.getBranchId());
//         }
        
//         // Assign to new branch
//         branch.addEmployee(employee);
//         branch.updateCounts();
//         branchRepository.save(branch);
        
//         log.info("Employee {} successfully assigned to branch {}", employeeId, branchId);
//         return String.format("Employee '%s %s' assigned successfully to branch: %s", 
//                 employee.getFirstName(), employee.getLastName(), branch.getBranchName());
//     }

//     @Transactional
//     public String assignVehicleToBranch(Long branchId, Long vehicleId) {
//         log.info("Assigning vehicle {} to branch {}", vehicleId, branchId);
        
//         Branch branch = branchRepository.findBranchWithEmployeesAndVehicles(branchId)
//                 .orElseThrow(() -> new RuntimeException("Branch not found with id: " + branchId));
        
//         Vehicle vehicle = vehicleRepository.findById(vehicleId)
//                 .orElseThrow(() -> new RuntimeException("Vehicle not found with id: " + vehicleId));
        
//         // Check if vehicle is already assigned to this branch
//         if (vehicle.getBranch() != null && vehicle.getBranch().getBranchId().equals(branchId)) {
//             log.info("Vehicle {} is already assigned to branch {}", vehicleId, branchId);
//             return "Vehicle is already assigned to this branch";
//         }
        
//         // Remove from old branch if exists
//         if (vehicle.getBranch() != null) {
//             Branch oldBranch = vehicle.getBranch();
//             oldBranch.getVehicles().remove(vehicle);
//             oldBranch.updateCounts();
//             branchRepository.save(oldBranch);
//             log.info("Vehicle {} removed from old branch {}", vehicleId, oldBranch.getBranchId());
//         }
        
//         // Assign to new branch
//         branch.addVehicle(vehicle);
//         branch.updateCounts();
//         branchRepository.save(branch);
        
//         log.info("Vehicle {} successfully assigned to branch {}", vehicleId, branchId);
//         return String.format("Vehicle '%s' assigned successfully to branch: %s", 
//                 vehicle.getRegistrationNumber(), branch.getBranchName());
//     }

//     @Transactional
//     public String unassignEmployeeFromBranch(Long branchId, Long employeeId) {
//         log.info("Unassigning employee {} from branch {}", employeeId, branchId);
        
//         Branch branch = branchRepository.findBranchWithEmployeesAndVehicles(branchId)
//                 .orElseThrow(() -> new RuntimeException("Branch not found with id: " + branchId));
        
//         Employee employee = employeeRepository.findById(employeeId)
//                 .orElseThrow(() -> new RuntimeException("Employee not found with id: " + employeeId));
        
//         if (!branch.getEmployees().contains(employee)) {
//             throw new RuntimeException("Employee is not assigned to this branch");
//         }
        
//         branch.removeEmployee(employee);
//         branch.updateCounts();
//         branchRepository.save(branch);
        
//         log.info("Employee {} successfully unassigned from branch {}", employeeId, branchId);
//         return String.format("Employee '%s %s' unassigned successfully from branch: %s", 
//                 employee.getFirstName(), employee.getLastName(), branch.getBranchName());
//     }

//     @Transactional
//     public String unassignVehicleFromBranch(Long branchId, Long vehicleId) {
//         log.info("Unassigning vehicle {} from branch {}", vehicleId, branchId);
        
//         Branch branch = branchRepository.findBranchWithEmployeesAndVehicles(branchId)
//                 .orElseThrow(() -> new RuntimeException("Branch not found with id: " + branchId));
        
//         Vehicle vehicle = vehicleRepository.findById(vehicleId)
//                 .orElseThrow(() -> new RuntimeException("Vehicle not found with id: " + vehicleId));
        
//         if (!branch.getVehicles().contains(vehicle)) {
//             throw new RuntimeException("Vehicle is not assigned to this branch");
//         }
        
//         branch.removeVehicle(vehicle);
//         branch.updateCounts();
//         branchRepository.save(branch);
        
//         log.info("Vehicle {} successfully unassigned from branch {}", vehicleId, branchId);
//         return String.format("Vehicle '%s' unassigned successfully from branch: %s", 
//                 vehicle.getRegistrationNumber(), branch.getBranchName());
//     }
    
//     // ==================== ADDITIONAL UTILITY METHODS ====================
    
//     @Transactional(readOnly = true)
//     public List<Branch> getBranchesWithLowResources(int minEmployees, int minVehicles) {
//         log.info("Finding branches with less than {} employees or {} vehicles", minEmployees, minVehicles);
//         return branchRepository.findBranchesWithLowResources(minEmployees, minVehicles);
//     }
    
//     @Transactional(readOnly = true)
//     public List<Branch> getActiveBranches() {
//         log.info("Fetching active branches");
//         return branchRepository.findByStatusIgnoreCase("ACTIVE");
//     }
    
//     @Transactional
//     public Branch updateBranchStatus(Long branchId, String status) {
//         log.info("Updating branch {} status to {}", branchId, status);
//         Branch branch = branchRepository.findById(branchId)
//                 .orElseThrow(() -> new RuntimeException("Branch not found with id: " + branchId));
//         branch.setStatus(status);
//         Branch updatedBranch = branchRepository.save(branch);
//         log.info("Branch {} status updated to {}", branchId, status);
//         return updatedBranch;
//     }
    
//     @Transactional(readOnly = true)
//     public long getTotalBranchesCount() {
//         log.info("Fetching total branches count");
//         return branchRepository.count();
//     }
    
//     @Transactional(readOnly = true)
//     public List<Branch> getBranchesByLocation(String location) {
//         log.info("Fetching branches by location: {}", location);
//         return branchRepository.findByLocationContainingIgnoreCase(location);
//     }
// }


package com.Ritco_HRMS.service;

import com.Ritco_HRMS.dto.BranchWithDetailsDTO;
import com.Ritco_HRMS.dto.EmployeeDTO;
import com.Ritco_HRMS.dto.VehicleDTO;
import com.Ritco_HRMS.model.Branch;
import com.Ritco_HRMS.model.Employee;
import com.Ritco_HRMS.model.Vehicle;
import com.Ritco_HRMS.repository.BranchRepository;
import com.Ritco_HRMS.repository.EmployeeRepository;
import com.Ritco_HRMS.repository.VehicleRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@Slf4j
public class BranchService {

    @Autowired
    private BranchRepository branchRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    // ─── Branch Code Lookup ────────────────────────────────────────────────────
    // Single source of truth for codes. The frontend mirrors this map so the UI
    // can show the code immediately before the server responds.

    private static final Map<String, String> BRANCH_CODES = Map.ofEntries(
        Map.entry("Nyabugogo Bus Park", "KGL-001"),
        Map.entry("Nyamirambo",         "KGL-002"),
        Map.entry("Nyanza\u2013Kicukiro", "KGL-003"),  // "Nyanza–Kicukiro"
        Map.entry("Musanze",            "NOR-001"),
        Map.entry("Gicumbi",            "NOR-002"),
        Map.entry("Base",               "NOR-003"),
        Map.entry("Mukamira",           "NOR-004"),
        Map.entry("Rubavu",             "WST-001"),
        Map.entry("Karongi",            "WST-002"),
        Map.entry("Ngororero",          "WST-003"),
        Map.entry("Rusizi",             "WST-004"),
        Map.entry("Nyamasheke",         "WST-005"),
        Map.entry("Muhanga",            "STH-001"),
        Map.entry("Ruhango",            "STH-002"),
        Map.entry("Nyanza",             "STH-003"),
        Map.entry("Huye",               "STH-004"),
        Map.entry("Nyamagabe",          "STH-005"),
        Map.entry("Kamembe",            "STH-006"),
        Map.entry("Rwamagana",          "EST-001"),
        Map.entry("Kayonza",            "EST-002"),
        Map.entry("Kagitumba",          "EST-003"),
        Map.entry("Nyagatare",          "EST-004"),
        Map.entry("Rusumo",             "EST-005")
    );

    /**
     * Returns the canonical branch code for a given name, or the code already
     * stored on the branch if not found in the map (handles custom branches).
     */
    private String resolveCode(String branchName, String existingCode) {
        if (branchName != null && BRANCH_CODES.containsKey(branchName)) {
            return BRANCH_CODES.get(branchName);
        }
        return existingCode; // keep whatever the client sent
    }

    // ─── Basic CRUD ────────────────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public List<Branch> getAllBranches() {
        log.info("Fetching all branches");
        return branchRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Branch getBranchById(Long id) {
        log.info("Fetching branch by id: {}", id);
        return branchRepository.findById(id).orElse(null);
    }

    @Transactional
    public Branch createBranch(Branch branch) {
        log.info("Creating new branch: {}", branch.getBranchName());

        // Auto-assign the branch code from the canonical map
        branch.setBranchCode(resolveCode(branch.getBranchName(), branch.getBranchCode()));

        if (branch.getTotalEmployees() == null) branch.setTotalEmployees(0);
        if (branch.getTotalVehicles()  == null) branch.setTotalVehicles(0);
        if (branch.getStatus()         == null) branch.setStatus("Active");

        Branch saved = branchRepository.save(branch);
        log.info("Branch created with id: {}, code: {}", saved.getBranchId(), saved.getBranchCode());
        return saved;
    }

    @Transactional
    public Branch updateBranch(Long id, Branch branchDetails) {
        log.info("Updating branch with id: {}", id);

        Branch branch = branchRepository.findById(id).orElse(null);
        if (branch == null) {
            log.warn("Branch not found with id: {}", id);
            return null;
        }

        branch.setBranchName(branchDetails.getBranchName());
        // Re-resolve code whenever the name changes
        branch.setBranchCode(resolveCode(branchDetails.getBranchName(), branchDetails.getBranchCode()));
        branch.setLocation(branchDetails.getLocation());
        branch.setManager(branchDetails.getManager());
        branch.setReportsOrNotes(branchDetails.getReportsOrNotes());
        branch.setPhone(branchDetails.getPhone());
        branch.setEmail(branchDetails.getEmail());
        branch.setStatus(branchDetails.getStatus());
        // totalEmployees / totalVehicles managed by assignment methods only

        Branch updated = branchRepository.save(branch);
        log.info("Branch updated: id={}, code={}", id, updated.getBranchCode());
        return updated;
    }

    @Transactional
    public void deleteBranch(Long id) {
        log.info("Deleting branch with id: {}", id);
        Branch branch = branchRepository.findById(id).orElse(null);
        if (branch != null) {
            branch.getEmployees().forEach(emp -> emp.setBranch(null));
            branch.getVehicles().forEach(veh -> veh.setBranch(null));
            branchRepository.delete(branch);
            log.info("Branch deleted: {}", id);
        } else {
            log.warn("Branch not found for deletion: {}", id);
        }
    }

    @Transactional(readOnly = true)
    public List<Branch> searchBranches(String keyword) {
        log.info("Searching branches with keyword: {}", keyword);
        return branchRepository
            .findByBranchNameContainingIgnoreCaseOrLocationContainingIgnoreCaseOrManagerContainingIgnoreCase(
                keyword, keyword, keyword);
    }

    // ─── DTO Methods ───────────────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public List<BranchWithDetailsDTO> getAllBranchesWithDetails() {
        log.info("Fetching all branches with details");
        return branchRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public BranchWithDetailsDTO getBranchDetails(Long branchId) {
        log.info("Fetching details for branch id: {}", branchId);
        Branch branch = branchRepository.findBranchWithEmployeesAndVehicles(branchId)
                .orElseThrow(() -> new RuntimeException("Branch not found with id: " + branchId));
        return convertToDTO(branch);
    }

    // ─── Converters ────────────────────────────────────────────────────────────

    private BranchWithDetailsDTO convertToDTO(Branch branch) {
        BranchWithDetailsDTO dto = new BranchWithDetailsDTO();
        dto.setBranchId(branch.getBranchId());
        dto.setBranchName(branch.getBranchName());
        // Always expose the resolved code — fall back to map if DB value is null
        dto.setBranchCode(resolveCode(branch.getBranchName(), branch.getBranchCode()));
        dto.setLocation(branch.getLocation());
        dto.setManager(branch.getManager());
        dto.setTotalEmployees(branch.getEmployees() != null ? branch.getEmployees().size() : 0);
        dto.setTotalVehicles(branch.getVehicles()   != null ? branch.getVehicles().size()  : 0);
        dto.setReportsOrNotes(branch.getReportsOrNotes());
        dto.setPhone(branch.getPhone());
        dto.setEmail(branch.getEmail());
        dto.setStatus(branch.getStatus());

        if (branch.getEmployees() != null && !branch.getEmployees().isEmpty()) {
            dto.setEmployees(branch.getEmployees().stream()
                    .map(this::convertEmployeeToDTO)
                    .collect(Collectors.toList()));
        }

        if (branch.getVehicles() != null && !branch.getVehicles().isEmpty()) {
            dto.setVehicles(branch.getVehicles().stream()
                    .map(this::convertVehicleToDTO)
                    .collect(Collectors.toList()));
        }

        return dto;
    }

    private EmployeeDTO convertEmployeeToDTO(Employee emp) {
        EmployeeDTO dto = new EmployeeDTO();
        dto.setEmployeeId(emp.getEmployeeId());
        dto.setFirstName(emp.getFirstName());
        dto.setLastName(emp.getLastName());
        dto.setEmail(emp.getEmail());
        dto.setDepartment(emp.getDepartment());
        dto.setJobTitle(emp.getJobTitle());
        dto.setStatus(emp.getStatus());
        return dto;
    }

    private VehicleDTO convertVehicleToDTO(Vehicle vehicle) {
        VehicleDTO dto = new VehicleDTO();
        dto.setVehicleId(vehicle.getVehicleId());
        dto.setRegistrationNumber(vehicle.getRegistrationNumber());
        dto.setMakeModel(vehicle.getMakeModel());
        dto.setDriverName(vehicle.getDriverName());
        dto.setStatus(vehicle.getStatus());
        return dto;
    }

    // ─── Available Resources ───────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public List<EmployeeDTO> getAvailableEmployees() {
        log.info("Fetching available employees");
        List<Employee> list = employeeRepository.findEmployeesWithoutBranch();
        if (list == null || list.isEmpty()) return List.of();
        return list.stream().map(this::convertEmployeeToDTO).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<VehicleDTO> getAvailableVehicles() {
        log.info("Fetching available vehicles");
        List<Vehicle> list = vehicleRepository.findVehiclesWithoutBranch();
        if (list == null || list.isEmpty()) return List.of();
        return list.stream().map(this::convertVehicleToDTO).collect(Collectors.toList());
    }

    // ─── Assignment Methods ────────────────────────────────────────────────────

    @Transactional
    public String assignEmployeeToBranch(Long branchId, Long employeeId) {
        log.info("Assigning employee {} to branch {}", employeeId, branchId);

        Branch branch = branchRepository.findBranchWithEmployeesAndVehicles(branchId)
                .orElseThrow(() -> new RuntimeException("Branch not found with id: " + branchId));
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + employeeId));

        if (employee.getBranch() != null && employee.getBranch().getBranchId().equals(branchId)) {
            return "Employee is already assigned to this branch";
        }

        if (employee.getBranch() != null) {
            Branch old = employee.getBranch();
            old.getEmployees().remove(employee);
            old.updateCounts();
            branchRepository.save(old);
        }

        branch.addEmployee(employee);
        branch.updateCounts();
        branchRepository.save(branch);

        log.info("Employee {} assigned to branch {}", employeeId, branchId);
        return String.format("Employee '%s %s' assigned to branch: %s",
                employee.getFirstName(), employee.getLastName(), branch.getBranchName());
    }

    @Transactional
    public String assignVehicleToBranch(Long branchId, Long vehicleId) {
        log.info("Assigning vehicle {} to branch {}", vehicleId, branchId);

        Branch branch = branchRepository.findBranchWithEmployeesAndVehicles(branchId)
                .orElseThrow(() -> new RuntimeException("Branch not found with id: " + branchId));
        Vehicle vehicle = vehicleRepository.findById(vehicleId)
                .orElseThrow(() -> new RuntimeException("Vehicle not found with id: " + vehicleId));

        if (vehicle.getBranch() != null && vehicle.getBranch().getBranchId().equals(branchId)) {
            return "Vehicle is already assigned to this branch";
        }

        if (vehicle.getBranch() != null) {
            Branch old = vehicle.getBranch();
            old.getVehicles().remove(vehicle);
            old.updateCounts();
            branchRepository.save(old);
        }

        branch.addVehicle(vehicle);
        branch.updateCounts();
        branchRepository.save(branch);

        log.info("Vehicle {} assigned to branch {}", vehicleId, branchId);
        return String.format("Vehicle '%s' assigned to branch: %s",
                vehicle.getRegistrationNumber(), branch.getBranchName());
    }

    @Transactional
    public String unassignEmployeeFromBranch(Long branchId, Long employeeId) {
        log.info("Unassigning employee {} from branch {}", employeeId, branchId);

        Branch branch = branchRepository.findBranchWithEmployeesAndVehicles(branchId)
                .orElseThrow(() -> new RuntimeException("Branch not found with id: " + branchId));
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + employeeId));

        if (!branch.getEmployees().contains(employee)) {
            throw new RuntimeException("Employee is not assigned to this branch");
        }

        branch.removeEmployee(employee);
        branch.updateCounts();
        branchRepository.save(branch);

        return String.format("Employee '%s %s' unassigned from branch: %s",
                employee.getFirstName(), employee.getLastName(), branch.getBranchName());
    }

    @Transactional
    public String unassignVehicleFromBranch(Long branchId, Long vehicleId) {
        log.info("Unassigning vehicle {} from branch {}", vehicleId, branchId);

        Branch branch = branchRepository.findBranchWithEmployeesAndVehicles(branchId)
                .orElseThrow(() -> new RuntimeException("Branch not found with id: " + branchId));
        Vehicle vehicle = vehicleRepository.findById(vehicleId)
                .orElseThrow(() -> new RuntimeException("Vehicle not found with id: " + vehicleId));

        if (!branch.getVehicles().contains(vehicle)) {
            throw new RuntimeException("Vehicle is not assigned to this branch");
        }

        branch.removeVehicle(vehicle);
        branch.updateCounts();
        branchRepository.save(branch);

        return String.format("Vehicle '%s' unassigned from branch: %s",
                vehicle.getRegistrationNumber(), branch.getBranchName());
    }

    // ─── Utility Methods ───────────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public List<Branch> getBranchesWithLowResources(int minEmployees, int minVehicles) {
        return branchRepository.findBranchesWithLowResources(minEmployees, minVehicles);
    }

    @Transactional(readOnly = true)
    public List<Branch> getActiveBranches() {
        return branchRepository.findByStatusIgnoreCase("Active");
    }

    @Transactional
    public Branch updateBranchStatus(Long branchId, String status) {
        Branch branch = branchRepository.findById(branchId)
                .orElseThrow(() -> new RuntimeException("Branch not found with id: " + branchId));
        branch.setStatus(status);
        return branchRepository.save(branch);
    }

    @Transactional(readOnly = true)
    public long getTotalBranchesCount() {
        return branchRepository.count();
    }

    @Transactional(readOnly = true)
    public List<Branch> getBranchesByLocation(String location) {
        return branchRepository.findByLocationContainingIgnoreCase(location);
    }
}