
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

    private static final Map<String, String> BRANCH_CODES = Map.ofEntries(
        Map.entry("Nyabugogo Bus Park", "KGL-001"),
        Map.entry("Nyamirambo",         "KGL-002"),
        Map.entry("Nyanza–Kicukiro",    "KGL-003"),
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

    private String resolveCode(String branchName, String existingCode) {
        if (branchName != null && BRANCH_CODES.containsKey(branchName)) {
            return BRANCH_CODES.get(branchName);
        }
        return existingCode;
    }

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
        branch.setBranchCode(resolveCode(branchDetails.getBranchName(), branchDetails.getBranchCode()));
        branch.setLocation(branchDetails.getLocation());
        branch.setManager(branchDetails.getManager());
        branch.setReportsOrNotes(branchDetails.getReportsOrNotes());
        branch.setPhone(branchDetails.getPhone());
        branch.setEmail(branchDetails.getEmail());
        branch.setStatus(branchDetails.getStatus());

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
        
        // Fetch branch without collections first
        Branch branch = branchRepository.findBranchById(branchId)
                .orElseThrow(() -> new RuntimeException("Branch not found with id: " + branchId));
        
        // Fetch employees and vehicles separately
        branchRepository.findBranchWithEmployees(branchId).ifPresent(b -> {
            branch.setEmployees(b.getEmployees());
        });
        
        branchRepository.findBranchWithVehicles(branchId).ifPresent(b -> {
            branch.setVehicles(b.getVehicles());
        });
        
        return convertToDTO(branch);
    }

    private BranchWithDetailsDTO convertToDTO(Branch branch) {
        BranchWithDetailsDTO dto = new BranchWithDetailsDTO();
        dto.setBranchId(branch.getBranchId());
        dto.setBranchName(branch.getBranchName());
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

    @Transactional
    public String assignEmployeeToBranch(Long branchId, Long employeeId) {
        log.info("Assigning employee {} to branch {}", employeeId, branchId);

        Branch branch = branchRepository.findById(branchId)
                .orElseThrow(() -> new RuntimeException("Branch not found with id: " + branchId));
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + employeeId));

        if (employee.getBranch() != null && employee.getBranch().getBranchId().equals(branchId)) {
            return "Employee is already assigned to this branch";
        }

        if (employee.getBranch() != null) {
            Branch old = employee.getBranch();
            old.getEmployees().remove(employee);
            old.setTotalEmployees(old.getEmployees().size());
            branchRepository.save(old);
        }

        branch.getEmployees().add(employee);
        employee.setBranch(branch);
        branch.setTotalEmployees(branch.getEmployees().size());
        
        branchRepository.save(branch);
        employeeRepository.save(employee);

        log.info("Employee {} assigned to branch {}", employeeId, branchId);
        return String.format("Employee '%s %s' assigned to branch: %s",
                employee.getFirstName(), employee.getLastName(), branch.getBranchName());
    }

    @Transactional
    public String assignVehicleToBranch(Long branchId, Long vehicleId) {
        log.info("Assigning vehicle {} to branch {}", vehicleId, branchId);

        Branch branch = branchRepository.findById(branchId)
                .orElseThrow(() -> new RuntimeException("Branch not found with id: " + branchId));
        Vehicle vehicle = vehicleRepository.findById(vehicleId)
                .orElseThrow(() -> new RuntimeException("Vehicle not found with id: " + vehicleId));

        if (vehicle.getBranch() != null && vehicle.getBranch().getBranchId().equals(branchId)) {
            return "Vehicle is already assigned to this branch";
        }

        if (vehicle.getBranch() != null) {
            Branch old = vehicle.getBranch();
            old.getVehicles().remove(vehicle);
            old.setTotalVehicles(old.getVehicles().size());
            branchRepository.save(old);
        }

        branch.getVehicles().add(vehicle);
        vehicle.setBranch(branch);
        branch.setTotalVehicles(branch.getVehicles().size());
        
        branchRepository.save(branch);
        vehicleRepository.save(vehicle);

        log.info("Vehicle {} assigned to branch {}", vehicleId, branchId);
        return String.format("Vehicle '%s' assigned to branch: %s",
                vehicle.getRegistrationNumber(), branch.getBranchName());
    }

    @Transactional
    public String unassignEmployeeFromBranch(Long branchId, Long employeeId) {
        log.info("Unassigning employee {} from branch {}", employeeId, branchId);

        Branch branch = branchRepository.findById(branchId)
                .orElseThrow(() -> new RuntimeException("Branch not found with id: " + branchId));
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + employeeId));

        if (!branch.getEmployees().contains(employee)) {
            throw new RuntimeException("Employee is not assigned to this branch");
        }

        branch.getEmployees().remove(employee);
        employee.setBranch(null);
        branch.setTotalEmployees(branch.getEmployees().size());
        
        branchRepository.save(branch);
        employeeRepository.save(employee);

        return String.format("Employee '%s %s' unassigned from branch: %s",
                employee.getFirstName(), employee.getLastName(), branch.getBranchName());
    }

    @Transactional
    public String unassignVehicleFromBranch(Long branchId, Long vehicleId) {
        log.info("Unassigning vehicle {} from branch {}", vehicleId, branchId);

        Branch branch = branchRepository.findById(branchId)
                .orElseThrow(() -> new RuntimeException("Branch not found with id: " + branchId));
        Vehicle vehicle = vehicleRepository.findById(vehicleId)
                .orElseThrow(() -> new RuntimeException("Vehicle not found with id: " + vehicleId));

        if (!branch.getVehicles().contains(vehicle)) {
            throw new RuntimeException("Vehicle is not assigned to this branch");
        }

        branch.getVehicles().remove(vehicle);
        vehicle.setBranch(null);
        branch.setTotalVehicles(branch.getVehicles().size());
        
        branchRepository.save(branch);
        vehicleRepository.save(vehicle);

        return String.format("Vehicle '%s' unassigned from branch: %s",
                vehicle.getRegistrationNumber(), branch.getBranchName());
    }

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