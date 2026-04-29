

// package com.Ritco_HRMS.service;

// import com.Ritco_HRMS.dto.CreateEmployeeRequest;
// import com.Ritco_HRMS.model.Branch;
// import com.Ritco_HRMS.model.Employee;
// import com.Ritco_HRMS.repository.BranchRepository;
// import com.Ritco_HRMS.repository.EmployeeRepository;
// import org.slf4j.Logger;
// import org.slf4j.LoggerFactory;
// import org.springframework.stereotype.Service;

// import java.util.List;
// import java.util.Optional;

// @Service
// public class EmployeeService {

//     private static final Logger log = LoggerFactory.getLogger(EmployeeService.class);

//     private final EmployeeRepository employeeRepository;
//     private final BranchRepository   branchRepository;
//     private final EmailService        emailService;

//     public EmployeeService(EmployeeRepository employeeRepository,
//                            BranchRepository branchRepository,
//                            EmailService emailService) {
//         this.employeeRepository = employeeRepository;
//         this.branchRepository   = branchRepository;
//         this.emailService       = emailService;
//     }

//     // ── Reads ─────────────────────────────────────────────────────────────────

//     public List<Employee> getAllEmployees() {
//         return employeeRepository.findAll();
//     }

//     public Employee getEmployeeById(Long id) {
//         return employeeRepository.findById(id).orElse(null);
//     }

//     public Optional<Employee> findByEmployeeId(Long id) {
//         return employeeRepository.findByEmployeeId(id);
//     }

//     public Optional<Employee> findByEmail(String email) {
//         return employeeRepository.findByEmail(email);
//     }

//     public List<Employee> getEmployeesByBranch(Long branchId) {
//         return employeeRepository.findByBranchBranchId(branchId);
//     }

//     public List<Employee> searchEmployees(String keyword) {
//         if (keyword == null || keyword.isBlank()) return employeeRepository.findAll();
//         return employeeRepository
//                 .findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailContainingIgnoreCase(
//                         keyword, keyword, keyword);
//     }

//     // ── Create ────────────────────────────────────────────────────────────────

//     public Employee createEmployee(CreateEmployeeRequest request) {

//         Employee employee = new Employee();

//         // Personal
//         employee.setFirstName(request.getFirstName());
//         employee.setLastName(request.getLastName());
//         employee.setMiddleName(request.getMiddleName());
//         employee.setEmail(request.getEmail());
//         employee.setPhoneNumber1(request.getPhoneNumber1());
//         employee.setPhoneNumber2(request.getPhoneNumber2());
//         employee.setGender(request.getGender());
//         employee.setDateOfBirth(request.getDateOfBirth());

//         // Job
//         employee.setJobTitle(request.getJobTitle());
//         employee.setDepartment(request.getDepartment());
//         employee.setEmploymentType(request.getEmploymentType());
//         employee.setStartDate(request.getStartDate());

//         // Salary
//         employee.setSalary(request.getSalary());
//         employee.setBasicSalary(request.getBasicSalary());
//         employee.setAllowances(request.getAllowances());
//         employee.setDeductions(request.getDeductions());

//         // Identity
//         employee.setNationalId(request.getNationalId());
//         employee.setEmployeeCode(request.getEmployeeCode());

//         // Photo (Base64 captured from camera – mandatory per request validation)
//         employee.setProfilePicture(request.getProfilePicture());

//         // Address
//         employee.setCityOfResidence(request.getCityOfResidence());
//         employee.setResidentialAddress(request.getResidentialAddress());

//         // Next of Kin
//         employee.setNextOfKinName(request.getNextOfKinName());
//         employee.setNextOfKinRelationship(request.getNextOfKinRelationship());
//         employee.setNextOfKinPhone(request.getNextOfKinPhone());
//         employee.setNextOfKinAddress(request.getNextOfKinAddress());

//         // Branch
//         if (request.getBranchId() != null) {
//             branchRepository.findById(request.getBranchId()).ifPresent(employee::setBranch);
//         }

//         employee.setStatus("Active");

//         Employee saved = employeeRepository.save(employee);

//         // Send welcome / confirmation email
//         sendWelcomeEmail(saved);

//         return saved;
//     }

//     // ── Update ────────────────────────────────────────────────────────────────

//     public Employee updateEmployee(Long id, Employee details) {
//         return employeeRepository.findById(id).map(emp -> {
//             emp.setFirstName(details.getFirstName());
//             emp.setMiddleName(details.getMiddleName());
//             emp.setLastName(details.getLastName());
//             emp.setEmail(details.getEmail());
//             emp.setPhoneNumber1(details.getPhoneNumber1());
//             emp.setPhoneNumber2(details.getPhoneNumber2());
//             emp.setGender(details.getGender());
//             emp.setDateOfBirth(details.getDateOfBirth());
//             emp.setDepartment(details.getDepartment());
//             emp.setJobTitle(details.getJobTitle());
//             emp.setEmploymentType(details.getEmploymentType());
//             emp.setStartDate(details.getStartDate());
//             emp.setSalary(details.getSalary());
//             emp.setBasicSalary(details.getBasicSalary());
//             emp.setAllowances(details.getAllowances());
//             emp.setDeductions(details.getDeductions());
//             emp.setNationalId(details.getNationalId());
//             emp.setEmployeeCode(details.getEmployeeCode());
//             emp.setCityOfResidence(details.getCityOfResidence());
//             emp.setResidentialAddress(details.getResidentialAddress());
//             emp.setNextOfKinName(details.getNextOfKinName());
//             emp.setNextOfKinRelationship(details.getNextOfKinRelationship());
//             emp.setNextOfKinPhone(details.getNextOfKinPhone());
//             emp.setNextOfKinAddress(details.getNextOfKinAddress());
//             if (details.getStatus() != null) emp.setStatus(details.getStatus());
//             if (details.getProfilePicture() != null) emp.setProfilePicture(details.getProfilePicture());
//             return employeeRepository.save(emp);
//         }).orElse(null);
//     }

//     // ── Delete ────────────────────────────────────────────────────────────────

//     public void deleteEmployee(Long id) {
//         employeeRepository.deleteById(id);
//     }

//     // ── Email helper ──────────────────────────────────────────────────────────

//     private void sendWelcomeEmail(Employee emp) {
//         try {
//             String branchName = emp.getBranch() != null ? emp.getBranch().getBranchName() : "Not Assigned";
//             String salaryInfo  = emp.getBasicSalary() != null
//                     ? "Basic Salary: " + emp.getBasicSalary()
//                     : (emp.getSalary() != null ? "Salary: " + emp.getSalary() : "To be confirmed");

//             String subject = "Welcome to Ritco – Your Employee Registration is Confirmed";
//             String body = String.format("""
//                 Dear %s %s,

//                 Welcome to Ritco! Your employee profile has been successfully created.
//                 Below is a summary of your registration details:

//                 ─── PERSONAL INFORMATION ─────────────────────────
//                 Full Name       : %s
//                 Email           : %s
//                 Phone           : %s
//                 Gender          : %s
//                 Date of Birth   : %s

//                 ─── JOB INFORMATION ──────────────────────────────
//                 Employee Code   : %s
//                 Position        : %s
//                 Department      : %s
//                 Employment Type : %s
//                 Date of Hire    : %s
//                 Branch          : %s

//                 ─── SALARY ───────────────────────────────────────
//                 %s

//                 ─── IDENTITY ─────────────────────────────────────
//                 National ID     : %s

//                 If any information above is incorrect, please contact HR immediately.

//                 Best regards,
//                 Ritco HR Team
//                 """,
//                     emp.getFirstName(), emp.getLastName(),
//                     emp.getFullName(),
//                     emp.getEmail(),
//                     emp.getPhoneNumber1() != null ? emp.getPhoneNumber1() : "—",
//                     emp.getGender() != null ? emp.getGender() : "—",
//                     emp.getDateOfBirth() != null ? emp.getDateOfBirth().toString() : "—",
//                     emp.getEmployeeCode() != null ? emp.getEmployeeCode() : "—",
//                     emp.getJobTitle() != null ? emp.getJobTitle() : "—",
//                     emp.getDepartment() != null ? emp.getDepartment() : "—",
//                     emp.getEmploymentType() != null ? emp.getEmploymentType() : "—",
//                     emp.getStartDate() != null ? emp.getStartDate().toString() : "—",
//                     branchName,
//                     salaryInfo,
//                     emp.getNationalId() != null ? emp.getNationalId() : "—"
//             );

//             emailService.sendEmail(emp.getEmail(), subject, body);
//             log.info("Welcome email sent to {}", emp.getEmail());

//         } catch (Exception e) {
//             // Never let email failure block registration
//             log.warn("Could not send welcome email to {}: {}", emp.getEmail(), e.getMessage());
//         }
//     }
// }


package com.Ritco_HRMS.service;

import com.Ritco_HRMS.dto.CreateEmployeeRequest;
import com.Ritco_HRMS.model.Branch;
import com.Ritco_HRMS.model.Employee;
import com.Ritco_HRMS.repository.BranchRepository;
import com.Ritco_HRMS.repository.EmployeeRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EmployeeService {

    private static final Logger log = LoggerFactory.getLogger(EmployeeService.class);

    private final EmployeeRepository employeeRepository;
    private final BranchRepository   branchRepository;
    private final EmailService        emailService;

    public EmployeeService(EmployeeRepository employeeRepository,
                           BranchRepository branchRepository,
                           EmailService emailService) {
        this.employeeRepository = employeeRepository;
        this.branchRepository   = branchRepository;
        this.emailService       = emailService;
    }

    // ── Reads ─────────────────────────────────────────────────────────────────

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    public Employee getEmployeeById(Long id) {
        return employeeRepository.findById(id).orElse(null);
    }

    public Optional<Employee> findByEmployeeId(Long id) {
        return employeeRepository.findByEmployeeId(id);
    }

    public Optional<Employee> findByEmail(String email) {
        return employeeRepository.findByEmail(email);
    }

    public List<Employee> getEmployeesByBranch(Long branchId) {
        return employeeRepository.findByBranchBranchId(branchId);
    }

    public List<Employee> searchEmployees(String keyword) {
        if (keyword == null || keyword.isBlank()) return employeeRepository.findAll();
        return employeeRepository
                .findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailContainingIgnoreCase(
                        keyword, keyword, keyword);
    }

    // ── Create ────────────────────────────────────────────────────────────────

    public Employee createEmployee(CreateEmployeeRequest request) {

        Employee employee = new Employee();

        // Personal
        employee.setFirstName(request.getFirstName());
        employee.setLastName(request.getLastName());
        employee.setMiddleName(request.getMiddleName());
        employee.setEmail(request.getEmail());
        employee.setPhoneNumber1(request.getPhoneNumber1());
        employee.setPhoneNumber2(request.getPhoneNumber2());
        employee.setGender(request.getGender());
        employee.setDateOfBirth(request.getDateOfBirth());

        // Job
        employee.setJobTitle(request.getJobTitle());
        employee.setDepartment(request.getDepartment());
        employee.setEmploymentType(request.getEmploymentType());
        employee.setStartDate(request.getStartDate());

        // Salary
        employee.setSalary(request.getSalary());
        employee.setBasicSalary(request.getBasicSalary());
        employee.setAllowances(request.getAllowances());
        employee.setDeductions(request.getDeductions());

        // Identity
        employee.setNationalId(request.getNationalId());
        employee.setEmployeeCode(request.getEmployeeCode());

        // Photo
        employee.setProfilePicture(request.getProfilePicture());

        // Address
        employee.setCityOfResidence(request.getCityOfResidence());
        employee.setResidentialAddress(request.getResidentialAddress());

        // Next of Kin
        employee.setNextOfKinName(request.getNextOfKinName());
        employee.setNextOfKinRelationship(request.getNextOfKinRelationship());
        employee.setNextOfKinPhone(request.getNextOfKinPhone());
        employee.setNextOfKinAddress(request.getNextOfKinAddress());

        // Branch
        if (request.getBranchId() != null) {
            branchRepository.findById(request.getBranchId()).ifPresent(employee::setBranch);
        }

        employee.setStatus("Active");

        Employee saved = employeeRepository.save(employee);

        // Send welcome / confirmation email
        sendWelcomeEmail(saved);

        return saved;
    }

    // ── Update from DTO (used by PUT /api/employees/{id}) ────────────────────
    // Accepts CreateEmployeeRequest — the same JSON shape the frontend sends.
    // This avoids Spring failing to deserialize the raw Employee JPA entity
    // (which contains @ManyToOne Branch, AssignedVehicle, etc.).

    public Employee updateEmployeeFromRequest(Long id, CreateEmployeeRequest request) {
        return employeeRepository.findById(id).map(emp -> {

            // Personal
            if (request.getFirstName()    != null) emp.setFirstName(request.getFirstName());
            if (request.getLastName()     != null) emp.setLastName(request.getLastName());
            if (request.getMiddleName()   != null) emp.setMiddleName(request.getMiddleName());
            if (request.getEmail()        != null) emp.setEmail(request.getEmail());
            if (request.getPhoneNumber1() != null) emp.setPhoneNumber1(request.getPhoneNumber1());
            if (request.getPhoneNumber2() != null) emp.setPhoneNumber2(request.getPhoneNumber2());
            if (request.getGender()       != null) emp.setGender(request.getGender());
            if (request.getDateOfBirth()  != null) emp.setDateOfBirth(request.getDateOfBirth());

            // Job
            if (request.getJobTitle()        != null) emp.setJobTitle(request.getJobTitle());
            if (request.getDepartment()      != null) emp.setDepartment(request.getDepartment());
            if (request.getEmploymentType()  != null) emp.setEmploymentType(request.getEmploymentType());
            if (request.getStartDate()       != null) emp.setStartDate(request.getStartDate());

            // Salary
            if (request.getSalary()      != null) emp.setSalary(request.getSalary());
            if (request.getBasicSalary() != null) emp.setBasicSalary(request.getBasicSalary());
            if (request.getAllowances()   != null) emp.setAllowances(request.getAllowances());
            if (request.getDeductions()  != null) emp.setDeductions(request.getDeductions());

            // Identity
            if (request.getNationalId()   != null) emp.setNationalId(request.getNationalId());
            if (request.getEmployeeCode() != null) emp.setEmployeeCode(request.getEmployeeCode());

            // Photo — only overwrite when a new photo is provided
            if (request.getProfilePicture() != null && !request.getProfilePicture().isBlank()) {
                emp.setProfilePicture(request.getProfilePicture());
            }

            // Address
            if (request.getCityOfResidence()    != null) emp.setCityOfResidence(request.getCityOfResidence());
            if (request.getResidentialAddress() != null) emp.setResidentialAddress(request.getResidentialAddress());

            // Next of Kin
            if (request.getNextOfKinName()         != null) emp.setNextOfKinName(request.getNextOfKinName());
            if (request.getNextOfKinRelationship() != null) emp.setNextOfKinRelationship(request.getNextOfKinRelationship());
            if (request.getNextOfKinPhone()        != null) emp.setNextOfKinPhone(request.getNextOfKinPhone());
            if (request.getNextOfKinAddress()      != null) emp.setNextOfKinAddress(request.getNextOfKinAddress());

            // Branch — resolve from ID so we never touch the JPA relationship directly
            if (request.getBranchId() != null) {
                branchRepository.findById(request.getBranchId())
                        .ifPresent(emp::setBranch);
            }

            return employeeRepository.save(emp);
        }).orElse(null);
    }

    // ── Update from Entity (kept for any internal callers) ───────────────────

    public Employee updateEmployee(Long id, Employee details) {
        return employeeRepository.findById(id).map(emp -> {
            emp.setFirstName(details.getFirstName());
            emp.setMiddleName(details.getMiddleName());
            emp.setLastName(details.getLastName());
            emp.setEmail(details.getEmail());
            emp.setPhoneNumber1(details.getPhoneNumber1());
            emp.setPhoneNumber2(details.getPhoneNumber2());
            emp.setGender(details.getGender());
            emp.setDateOfBirth(details.getDateOfBirth());
            emp.setDepartment(details.getDepartment());
            emp.setJobTitle(details.getJobTitle());
            emp.setEmploymentType(details.getEmploymentType());
            emp.setStartDate(details.getStartDate());
            emp.setSalary(details.getSalary());
            emp.setBasicSalary(details.getBasicSalary());
            emp.setAllowances(details.getAllowances());
            emp.setDeductions(details.getDeductions());
            emp.setNationalId(details.getNationalId());
            emp.setEmployeeCode(details.getEmployeeCode());
            emp.setCityOfResidence(details.getCityOfResidence());
            emp.setResidentialAddress(details.getResidentialAddress());
            emp.setNextOfKinName(details.getNextOfKinName());
            emp.setNextOfKinRelationship(details.getNextOfKinRelationship());
            emp.setNextOfKinPhone(details.getNextOfKinPhone());
            emp.setNextOfKinAddress(details.getNextOfKinAddress());
            if (details.getStatus()         != null) emp.setStatus(details.getStatus());
            if (details.getProfilePicture() != null) emp.setProfilePicture(details.getProfilePicture());
            return employeeRepository.save(emp);
        }).orElse(null);
    }

    // ── Delete ────────────────────────────────────────────────────────────────

    public void deleteEmployee(Long id) {
        employeeRepository.deleteById(id);
    }

    // ── Email helper ──────────────────────────────────────────────────────────

    private void sendWelcomeEmail(Employee emp) {
        try {
            String branchName = emp.getBranch() != null ? emp.getBranch().getBranchName() : "Not Assigned";
            String salaryInfo = emp.getBasicSalary() != null
                    ? "Basic Salary: " + emp.getBasicSalary()
                    : (emp.getSalary() != null ? "Salary: " + emp.getSalary() : "To be confirmed");

            String subject = "Welcome to Ritco – Your Employee Registration is Confirmed";
            String body = String.format("""
                    Dear %s %s,

                    Welcome to Ritco! Your employee profile has been successfully created.
                    Below is a summary of your registration details:

                    ─── PERSONAL INFORMATION ─────────────────────────
                    Full Name       : %s
                    Email           : %s
                    Phone           : %s
                    Gender          : %s
                    Date of Birth   : %s

                    ─── JOB INFORMATION ──────────────────────────────
                    Employee Code   : %s
                    Position        : %s
                    Department      : %s
                    Employment Type : %s
                    Date of Hire    : %s
                    Branch          : %s

                    ─── SALARY ───────────────────────────────────────
                    %s

                    ─── IDENTITY ─────────────────────────────────────
                    National ID     : %s

                    If any information above is incorrect, please contact HR immediately.

                    Best regards,
                    Ritco HR Team
                    """,
                    emp.getFirstName(), emp.getLastName(),
                    emp.getFullName(),
                    emp.getEmail(),
                    emp.getPhoneNumber1()   != null ? emp.getPhoneNumber1()             : "—",
                    emp.getGender()         != null ? emp.getGender()                   : "—",
                    emp.getDateOfBirth()    != null ? emp.getDateOfBirth().toString()   : "—",
                    emp.getEmployeeCode()   != null ? emp.getEmployeeCode()             : "—",
                    emp.getJobTitle()       != null ? emp.getJobTitle()                 : "—",
                    emp.getDepartment()     != null ? emp.getDepartment()               : "—",
                    emp.getEmploymentType() != null ? emp.getEmploymentType()           : "—",
                    emp.getStartDate()      != null ? emp.getStartDate().toString()     : "—",
                    branchName,
                    salaryInfo,
                    emp.getNationalId()     != null ? emp.getNationalId()               : "—"
            );

            emailService.sendEmail(emp.getEmail(), subject, body);
            log.info("Welcome email sent to {}", emp.getEmail());

        } catch (Exception e) {
            // Never let email failure block registration
            log.warn("Could not send welcome email to {}: {}", emp.getEmail(), e.getMessage());
        }
    }
}