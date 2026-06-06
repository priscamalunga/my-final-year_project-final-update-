

// // // package com.Ritco_HRMS.service;

// // // import com.Ritco_HRMS.dto.CreateEmployeeRequest;
// // // import com.Ritco_HRMS.model.Branch;
// // // import com.Ritco_HRMS.model.Employee;
// // // import com.Ritco_HRMS.repository.BranchRepository;
// // // import com.Ritco_HRMS.repository.EmployeeRepository;
// // // import org.slf4j.Logger;
// // // import org.slf4j.LoggerFactory;
// // // import org.springframework.stereotype.Service;

// // // import java.util.List;
// // // import java.util.Optional;

// // // @Service
// // // public class EmployeeService {

// // //     private static final Logger log = LoggerFactory.getLogger(EmployeeService.class);

// // //     private final EmployeeRepository employeeRepository;
// // //     private final BranchRepository   branchRepository;
// // //     private final EmailService        emailService;

// // //     public EmployeeService(EmployeeRepository employeeRepository,
// // //                            BranchRepository branchRepository,
// // //                            EmailService emailService) {
// // //         this.employeeRepository = employeeRepository;
// // //         this.branchRepository   = branchRepository;
// // //         this.emailService       = emailService;
// // //     }

// // //     // ── Reads ─────────────────────────────────────────────────────────────────

// // //     public List<Employee> getAllEmployees() {
// // //         return employeeRepository.findAll();
// // //     }

// // //     public Employee getEmployeeById(Long id) {
// // //         return employeeRepository.findById(id).orElse(null);
// // //     }

// // //     public Optional<Employee> findByEmployeeId(Long id) {
// // //         return employeeRepository.findByEmployeeId(id);
// // //     }

// // //     public Optional<Employee> findByEmail(String email) {
// // //         return employeeRepository.findByEmail(email);
// // //     }

// // //     public List<Employee> getEmployeesByBranch(Long branchId) {
// // //         return employeeRepository.findByBranchBranchId(branchId);
// // //     }

// // //     public List<Employee> searchEmployees(String keyword) {
// // //         if (keyword == null || keyword.isBlank()) return employeeRepository.findAll();
// // //         return employeeRepository
// // //                 .findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailContainingIgnoreCase(
// // //                         keyword, keyword, keyword);
// // //     }

// // //     // ── Create ────────────────────────────────────────────────────────────────

// // //     public Employee createEmployee(CreateEmployeeRequest request) {

// // //         Employee employee = new Employee();

// // //         // Personal
// // //         employee.setFirstName(request.getFirstName());
// // //         employee.setLastName(request.getLastName());
// // //         employee.setMiddleName(request.getMiddleName());
// // //         employee.setEmail(request.getEmail());
// // //         employee.setPhoneNumber1(request.getPhoneNumber1());
// // //         employee.setPhoneNumber2(request.getPhoneNumber2());
// // //         employee.setGender(request.getGender());
// // //         employee.setDateOfBirth(request.getDateOfBirth());

// // //         // Job
// // //         employee.setJobTitle(request.getJobTitle());
// // //         employee.setDepartment(request.getDepartment());
// // //         employee.setEmploymentType(request.getEmploymentType());
// // //         employee.setStartDate(request.getStartDate());

// // //         // Salary
// // //         employee.setSalary(request.getSalary());
// // //         employee.setBasicSalary(request.getBasicSalary());
// // //         employee.setAllowances(request.getAllowances());
// // //         employee.setDeductions(request.getDeductions());

// // //         // Identity
// // //         employee.setNationalId(request.getNationalId());
// // //         employee.setEmployeeCode(request.getEmployeeCode());

// // //         // Photo
// // //         employee.setProfilePicture(request.getProfilePicture());

// // //         // Address
// // //         employee.setCityOfResidence(request.getCityOfResidence());
// // //         employee.setResidentialAddress(request.getResidentialAddress());

// // //         // Next of Kin
// // //         employee.setNextOfKinName(request.getNextOfKinName());
// // //         employee.setNextOfKinRelationship(request.getNextOfKinRelationship());
// // //         employee.setNextOfKinPhone(request.getNextOfKinPhone());
// // //         employee.setNextOfKinAddress(request.getNextOfKinAddress());

// // //         // Branch
// // //         if (request.getBranchId() != null) {
// // //             branchRepository.findById(request.getBranchId()).ifPresent(employee::setBranch);
// // //         }

// // //         employee.setStatus("Active");

// // //         Employee saved = employeeRepository.save(employee);

// // //         // Send welcome / confirmation email
// // //         sendWelcomeEmail(saved);

// // //         return saved;
// // //     }

// // //     // ── Update from DTO (used by PUT /api/employees/{id}) ────────────────────
// // //     // Accepts CreateEmployeeRequest — the same JSON shape the frontend sends.
// // //     // This avoids Spring failing to deserialize the raw Employee JPA entity
// // //     // (which contains @ManyToOne Branch, AssignedVehicle, etc.).

// // //     public Employee updateEmployeeFromRequest(Long id, CreateEmployeeRequest request) {
// // //         return employeeRepository.findById(id).map(emp -> {

// // //             // Personal
// // //             if (request.getFirstName()    != null) emp.setFirstName(request.getFirstName());
// // //             if (request.getLastName()     != null) emp.setLastName(request.getLastName());
// // //             if (request.getMiddleName()   != null) emp.setMiddleName(request.getMiddleName());
// // //             if (request.getEmail()        != null) emp.setEmail(request.getEmail());
// // //             if (request.getPhoneNumber1() != null) emp.setPhoneNumber1(request.getPhoneNumber1());
// // //             if (request.getPhoneNumber2() != null) emp.setPhoneNumber2(request.getPhoneNumber2());
// // //             if (request.getGender()       != null) emp.setGender(request.getGender());
// // //             if (request.getDateOfBirth()  != null) emp.setDateOfBirth(request.getDateOfBirth());

// // //             // Job
// // //             if (request.getJobTitle()        != null) emp.setJobTitle(request.getJobTitle());
// // //             if (request.getDepartment()      != null) emp.setDepartment(request.getDepartment());
// // //             if (request.getEmploymentType()  != null) emp.setEmploymentType(request.getEmploymentType());
// // //             if (request.getStartDate()       != null) emp.setStartDate(request.getStartDate());

// // //             // Salary
// // //             if (request.getSalary()      != null) emp.setSalary(request.getSalary());
// // //             if (request.getBasicSalary() != null) emp.setBasicSalary(request.getBasicSalary());
// // //             if (request.getAllowances()   != null) emp.setAllowances(request.getAllowances());
// // //             if (request.getDeductions()  != null) emp.setDeductions(request.getDeductions());

// // //             // Identity
// // //             if (request.getNationalId()   != null) emp.setNationalId(request.getNationalId());
// // //             if (request.getEmployeeCode() != null) emp.setEmployeeCode(request.getEmployeeCode());

// // //             // Photo — only overwrite when a new photo is provided
// // //             if (request.getProfilePicture() != null && !request.getProfilePicture().isBlank()) {
// // //                 emp.setProfilePicture(request.getProfilePicture());
// // //             }

// // //             // Address
// // //             if (request.getCityOfResidence()    != null) emp.setCityOfResidence(request.getCityOfResidence());
// // //             if (request.getResidentialAddress() != null) emp.setResidentialAddress(request.getResidentialAddress());

// // //             // Next of Kin
// // //             if (request.getNextOfKinName()         != null) emp.setNextOfKinName(request.getNextOfKinName());
// // //             if (request.getNextOfKinRelationship() != null) emp.setNextOfKinRelationship(request.getNextOfKinRelationship());
// // //             if (request.getNextOfKinPhone()        != null) emp.setNextOfKinPhone(request.getNextOfKinPhone());
// // //             if (request.getNextOfKinAddress()      != null) emp.setNextOfKinAddress(request.getNextOfKinAddress());

// // //             // Branch — resolve from ID so we never touch the JPA relationship directly
// // //             if (request.getBranchId() != null) {
// // //                 branchRepository.findById(request.getBranchId())
// // //                         .ifPresent(emp::setBranch);
// // //             }

// // //             return employeeRepository.save(emp);
// // //         }).orElse(null);
// // //     }

// // //     // ── Update from Entity (kept for any internal callers) ───────────────────

// // //     public Employee updateEmployee(Long id, Employee details) {
// // //         return employeeRepository.findById(id).map(emp -> {
// // //             emp.setFirstName(details.getFirstName());
// // //             emp.setMiddleName(details.getMiddleName());
// // //             emp.setLastName(details.getLastName());
// // //             emp.setEmail(details.getEmail());
// // //             emp.setPhoneNumber1(details.getPhoneNumber1());
// // //             emp.setPhoneNumber2(details.getPhoneNumber2());
// // //             emp.setGender(details.getGender());
// // //             emp.setDateOfBirth(details.getDateOfBirth());
// // //             emp.setDepartment(details.getDepartment());
// // //             emp.setJobTitle(details.getJobTitle());
// // //             emp.setEmploymentType(details.getEmploymentType());
// // //             emp.setStartDate(details.getStartDate());
// // //             emp.setSalary(details.getSalary());
// // //             emp.setBasicSalary(details.getBasicSalary());
// // //             emp.setAllowances(details.getAllowances());
// // //             emp.setDeductions(details.getDeductions());
// // //             emp.setNationalId(details.getNationalId());
// // //             emp.setEmployeeCode(details.getEmployeeCode());
// // //             emp.setCityOfResidence(details.getCityOfResidence());
// // //             emp.setResidentialAddress(details.getResidentialAddress());
// // //             emp.setNextOfKinName(details.getNextOfKinName());
// // //             emp.setNextOfKinRelationship(details.getNextOfKinRelationship());
// // //             emp.setNextOfKinPhone(details.getNextOfKinPhone());
// // //             emp.setNextOfKinAddress(details.getNextOfKinAddress());
// // //             if (details.getStatus()         != null) emp.setStatus(details.getStatus());
// // //             if (details.getProfilePicture() != null) emp.setProfilePicture(details.getProfilePicture());
// // //             return employeeRepository.save(emp);
// // //         }).orElse(null);
// // //     }

// // //     // ── Delete ────────────────────────────────────────────────────────────────

// // //     public void deleteEmployee(Long id) {
// // //         employeeRepository.deleteById(id);
// // //     }

// // //     // ── Email helper ──────────────────────────────────────────────────────────

// // //     private void sendWelcomeEmail(Employee emp) {
// // //         try {
// // //             String branchName = emp.getBranch() != null ? emp.getBranch().getBranchName() : "Not Assigned";
// // //             String salaryInfo = emp.getBasicSalary() != null
// // //                     ? "Basic Salary: " + emp.getBasicSalary()
// // //                     : (emp.getSalary() != null ? "Salary: " + emp.getSalary() : "To be confirmed");

// // //             String subject = "Welcome to Ritco – Your Employee Registration is Confirmed";
// // //             String body = String.format("""
// // //                     Dear %s %s,

// // //                     Welcome to Ritco! Your employee profile has been successfully created.
// // //                     Below is a summary of your registration details:

// // //                     ─── PERSONAL INFORMATION ─────────────────────────
// // //                     Full Name       : %s
// // //                     Email           : %s
// // //                     Phone           : %s
// // //                     Gender          : %s
// // //                     Date of Birth   : %s

// // //                     ─── JOB INFORMATION ──────────────────────────────
// // //                     Employee Code   : %s
// // //                     Position        : %s
// // //                     Department      : %s
// // //                     Employment Type : %s
// // //                     Date of Hire    : %s
// // //                     Branch          : %s

// // //                     ─── SALARY ───────────────────────────────────────
// // //                     %s

// // //                     ─── IDENTITY ─────────────────────────────────────
// // //                     National ID     : %s

// // //                     If any information above is incorrect, please contact HR immediately.

// // //                     Best regards,
// // //                     Ritco HR Team
// // //                     """,
// // //                     emp.getFirstName(), emp.getLastName(),
// // //                     emp.getFullName(),
// // //                     emp.getEmail(),
// // //                     emp.getPhoneNumber1()   != null ? emp.getPhoneNumber1()             : "—",
// // //                     emp.getGender()         != null ? emp.getGender()                   : "—",
// // //                     emp.getDateOfBirth()    != null ? emp.getDateOfBirth().toString()   : "—",
// // //                     emp.getEmployeeCode()   != null ? emp.getEmployeeCode()             : "—",
// // //                     emp.getJobTitle()       != null ? emp.getJobTitle()                 : "—",
// // //                     emp.getDepartment()     != null ? emp.getDepartment()               : "—",
// // //                     emp.getEmploymentType() != null ? emp.getEmploymentType()           : "—",
// // //                     emp.getStartDate()      != null ? emp.getStartDate().toString()     : "—",
// // //                     branchName,
// // //                     salaryInfo,
// // //                     emp.getNationalId()     != null ? emp.getNationalId()               : "—"
// // //             );

// // //             emailService.sendEmail(emp.getEmail(), subject, body);
// // //             log.info("Welcome email sent to {}", emp.getEmail());

// // //         } catch (Exception e) {
// // //             // Never let email failure block registration
// // //             log.warn("Could not send welcome email to {}: {}", emp.getEmail(), e.getMessage());
// // //         }
// // //     }
// // // }



// // package com.Ritco_HRMS.service;

// // import com.Ritco_HRMS.dto.CreateEmployeeRequest;
// // import com.Ritco_HRMS.model.Branch;
// // import com.Ritco_HRMS.model.Employee;
// // import com.Ritco_HRMS.model.User;
// // import com.Ritco_HRMS.model.UserRole;
// // import com.Ritco_HRMS.repository.BranchRepository;
// // import com.Ritco_HRMS.repository.EmployeeRepository;
// // import com.Ritco_HRMS.repository.UserRepository;
// // import com.Ritco_HRMS.repository.UserRoleRepository;
// // import org.slf4j.Logger;
// // import org.slf4j.LoggerFactory;
// // import org.springframework.security.crypto.password.PasswordEncoder;
// // import org.springframework.stereotype.Service;
// // import org.springframework.transaction.annotation.Transactional;

// // import java.time.LocalDateTime;
// // import java.util.HashSet;
// // import java.util.List;
// // import java.util.Optional;
// // import java.util.Set;

// // @Service
// // public class EmployeeService {

// //     private static final Logger log = LoggerFactory.getLogger(EmployeeService.class);

// //     private final EmployeeRepository employeeRepository;
// //     private final BranchRepository branchRepository;
// //     private final EmailService emailService;
// //     private final UserRepository userRepository;
// //     private final UserRoleRepository userRoleRepository;
// //     private final PasswordEncoder passwordEncoder;

// //     public EmployeeService(EmployeeRepository employeeRepository,
// //                            BranchRepository branchRepository,
// //                            EmailService emailService,
// //                            UserRepository userRepository,
// //                            UserRoleRepository userRoleRepository,
// //                            PasswordEncoder passwordEncoder) {
// //         this.employeeRepository = employeeRepository;
// //         this.branchRepository = branchRepository;
// //         this.emailService = emailService;
// //         this.userRepository = userRepository;
// //         this.userRoleRepository = userRoleRepository;
// //         this.passwordEncoder = passwordEncoder;
// //     }

// //     // ── Reads ─────────────────────────────────────────────────────────────────

// //     public List<Employee> getAllEmployees() {
// //         return employeeRepository.findAll();
// //     }

// //     public Employee getEmployeeById(Long id) {
// //         return employeeRepository.findById(id).orElse(null);
// //     }

// //     public Optional<Employee> findByEmployeeId(Long id) {
// //         return employeeRepository.findByEmployeeId(id);
// //     }

// //     public Optional<Employee> findByEmail(String email) {
// //         return employeeRepository.findByEmail(email);
// //     }

// //     public List<Employee> getEmployeesByBranch(Long branchId) {
// //         return employeeRepository.findByBranchBranchId(branchId);
// //     }

// //     public List<Employee> searchEmployees(String keyword) {
// //         if (keyword == null || keyword.isBlank()) return employeeRepository.findAll();
// //         return employeeRepository
// //                 .findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailContainingIgnoreCase(
// //                         keyword, keyword, keyword);
// //     }

// //     // ── Create Employee + Auto-create User Account ────────────────────────────

// //     @Transactional
// //     public Employee createEmployee(CreateEmployeeRequest request) {

// //         // Check if employee already exists
// //         Optional<Employee> existingEmployee = employeeRepository.findByEmail(request.getEmail());
// //         if (existingEmployee.isPresent()) {
// //             throw new RuntimeException("Employee with email " + request.getEmail() + " already exists");
// //         }

// //         Employee employee = new Employee();

// //         // Personal
// //         employee.setFirstName(request.getFirstName());
// //         employee.setLastName(request.getLastName());
// //         employee.setMiddleName(request.getMiddleName());
// //         employee.setEmail(request.getEmail());
// //         employee.setPhoneNumber1(request.getPhoneNumber1());
// //         employee.setPhoneNumber2(request.getPhoneNumber2());
// //         employee.setGender(request.getGender());
// //         employee.setDateOfBirth(request.getDateOfBirth());

// //         // Job
// //         employee.setJobTitle(request.getJobTitle());
// //         employee.setDepartment(request.getDepartment());
// //         employee.setEmploymentType(request.getEmploymentType());
// //         employee.setStartDate(request.getStartDate());

// //         // Salary
// //         employee.setSalary(request.getSalary());
// //         employee.setBasicSalary(request.getBasicSalary());
// //         employee.setAllowances(request.getAllowances());
// //         employee.setDeductions(request.getDeductions());

// //         // Identity
// //         employee.setNationalId(request.getNationalId());
// //         employee.setEmployeeCode(request.getEmployeeCode());

// //         // Photo
// //         employee.setProfilePicture(request.getProfilePicture());

// //         // Address
// //         employee.setCityOfResidence(request.getCityOfResidence());
// //         employee.setResidentialAddress(request.getResidentialAddress());

// //         // Next of Kin
// //         employee.setNextOfKinName(request.getNextOfKinName());
// //         employee.setNextOfKinRelationship(request.getNextOfKinRelationship());
// //         employee.setNextOfKinPhone(request.getNextOfKinPhone());
// //         employee.setNextOfKinAddress(request.getNextOfKinAddress());

// //         // Branch
// //         if (request.getBranchId() != null) {
// //             branchRepository.findById(request.getBranchId()).ifPresent(employee::setBranch);
// //         }

// //         employee.setStatus("Active");

// //         Employee savedEmployee = employeeRepository.save(employee);
// //         log.info("✅ Employee created with ID: {}", savedEmployee.getEmployeeId());

// //         // ─── AUTO-CREATE USER ACCOUNT FOR THIS EMPLOYEE ─────────────────────────
// //         try {
// //             createUserAccountForEmployee(savedEmployee);
// //         } catch (Exception e) {
// //             log.error("Failed to auto-create user account for employee: {}", savedEmployee.getEmail(), e);
// //         }

// //         // Send welcome email
// //         sendWelcomeEmail(savedEmployee);

// //         return savedEmployee;
// //     }

// //     /**
// //      * Automatically create a User account for an employee
// //      * This ensures the employee can log in with the same ID
// //      */
// //     private void createUserAccountForEmployee(Employee employee) {
// //         // Check if user already exists
// //         if (userRepository.findByEmail(employee.getEmail()).isPresent()) {
// //             log.info("User account already exists for email: {}", employee.getEmail());
// //             return;
// //         }

// //         // Generate username from email (remove @ and domain)
// //         String username = employee.getEmail().split("@")[0];
        
// //         // Make username unique if needed
// //         String finalUsername = username;
// //         int counter = 1;
// //         while (userRepository.findByUsername(finalUsername).isPresent()) {
// //             finalUsername = username + counter;
// //             counter++;
// //         }

// //         // Generate a temporary password (employee will reset on first login)
// //         String tempPassword = generateTemporaryPassword();
// //         String encodedPassword = passwordEncoder.encode(tempPassword);

// //         // Create new user
// //         User user = new User();
// //         user.setUsername(finalUsername);
// //         user.setEmail(employee.getEmail());
// //         user.setPassword(encodedPassword);
// //         user.setPhoneNumber(employee.getPhoneNumber1());
// //         user.setDepartment(employee.getDepartment());
// //         user.setPosition(employee.getJobTitle());
// //         user.setHireDate(LocalDateTime.now());
// //         user.setEmployeeId(String.valueOf(employee.getEmployeeId())); // Link to employee ID

// //         // Add EMPLOYEE role
// //         Set<UserRole> userRoles = new HashSet<>();
// //         UserRole employeeRole = new UserRole();
// //         employeeRole.setUser(user);
// //         employeeRole.setRole("EMPLOYEE");
// //         userRoles.add(employeeRole);
        
// //         // Add HR role if job title suggests HR
// //         if (employee.getJobTitle() != null && 
// //             (employee.getJobTitle().toUpperCase().contains("HR") || 
// //              employee.getJobTitle().toUpperCase().contains("HUMAN RESOURCES") ||
// //              employee.getDepartment() != null && employee.getDepartment().toUpperCase().contains("HR"))) {
// //             UserRole hrRole = new UserRole();
// //             hrRole.setUser(user);
// //             hrRole.setRole("HR");
// //             userRoles.add(hrRole);
// //             log.info("✅ Adding HR role to user: {}", employee.getEmail());
// //         }
        
// //         user.setUserRoles(userRoles);

// //         User savedUser = userRepository.save(user);
// //         log.info("✅ User account auto-created for employee: {} with ID: {}, username: {}", 
// //                  employee.getEmail(), savedUser.getId(), finalUsername);

// //         // Send account creation email with temporary password
// //         sendAccountCreationEmail(employee, finalUsername, tempPassword);
// //     }

// //     private String generateTemporaryPassword() {
// //         // Generate a temporary password (employee must change on first login)
// //         return "Temp@" + System.currentTimeMillis() % 10000;
// //     }

// //     private void sendAccountCreationEmail(Employee employee, String username, String tempPassword) {
// //         try {
// //             String subject = "🎉 Your HRMS Account Has Been Created";
// //             String body = String.format("""
// //                 Dear %s %s,

// //                 Your HRMS account has been successfully created by HR.

// //                 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// //                 📋 YOUR LOGIN CREDENTIALS:
// //                 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                
// //                 • Email    : %s
// //                 • Username : %s
// //                 • Password : %s
                
// //                 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                
// //                 ⚠️ IMPORTANT:
// //                 1. Use the temporary password above to login
// //                 2. You will be asked to verify with OTP
// //                 3. After login, please change your password for security
// //                 4. Your employee ID is: %d
                
// //                 Login here: http://localhost:8081/login
                
// //                 Best regards,
// //                 Ritco HRMS Team
// //                 """,
// //                 employee.getFirstName(), employee.getLastName(),
// //                 employee.getEmail(),
// //                 username,
// //                 tempPassword,
// //                 employee.getEmployeeId()
// //             );
            
// //             emailService.sendEmail(employee.getEmail(), subject, body);
// //             log.info("📧 Account creation email sent to: {}", employee.getEmail());
            
// //         } catch (Exception e) {
// //             log.warn("Could not send account creation email to {}: {}", employee.getEmail(), e.getMessage());
// //             // Log the credentials to console as fallback
// //             log.info("========================================");
// //             log.info("🔐 TEMPORARY CREDENTIALS FOR: {}", employee.getEmail());
// //             log.info("   Username: {}", username);
// //             log.info("   Password: {}", tempPassword);
// //             log.info("   Employee ID: {}", employee.getEmployeeId());
// //             log.info("========================================");
// //         }
// //     }

// //     // ── Update from DTO ───────────────────────────────────────────────────────

// //     public Employee updateEmployeeFromRequest(Long id, CreateEmployeeRequest request) {
// //         return employeeRepository.findById(id).map(emp -> {

// //             String oldEmail = emp.getEmail();
            
// //             // Personal
// //             if (request.getFirstName()    != null) emp.setFirstName(request.getFirstName());
// //             if (request.getLastName()     != null) emp.setLastName(request.getLastName());
// //             if (request.getMiddleName()   != null) emp.setMiddleName(request.getMiddleName());
// //             if (request.getEmail()        != null) {
// //                 emp.setEmail(request.getEmail());
// //                 // Update user account email as well
// //                 userRepository.findByEmail(oldEmail).ifPresent(user -> {
// //                     user.setEmail(request.getEmail());
// //                     userRepository.save(user);
// //                     log.info("✅ Updated user email from {} to {}", oldEmail, request.getEmail());
// //                 });
// //             }
// //             if (request.getPhoneNumber1() != null) emp.setPhoneNumber1(request.getPhoneNumber1());
// //             if (request.getPhoneNumber2() != null) emp.setPhoneNumber2(request.getPhoneNumber2());
// //             if (request.getGender()       != null) emp.setGender(request.getGender());
// //             if (request.getDateOfBirth()  != null) emp.setDateOfBirth(request.getDateOfBirth());

// //             // Job
// //             if (request.getJobTitle()        != null) emp.setJobTitle(request.getJobTitle());
// //             if (request.getDepartment()      != null) emp.setDepartment(request.getDepartment());
// //             if (request.getEmploymentType()  != null) emp.setEmploymentType(request.getEmploymentType());
// //             if (request.getStartDate()       != null) emp.setStartDate(request.getStartDate());

// //             // Salary
// //             if (request.getSalary()      != null) emp.setSalary(request.getSalary());
// //             if (request.getBasicSalary() != null) emp.setBasicSalary(request.getBasicSalary());
// //             if (request.getAllowances()   != null) emp.setAllowances(request.getAllowances());
// //             if (request.getDeductions()  != null) emp.setDeductions(request.getDeductions());

// //             // Identity
// //             if (request.getNationalId()   != null) emp.setNationalId(request.getNationalId());
// //             if (request.getEmployeeCode() != null) emp.setEmployeeCode(request.getEmployeeCode());

// //             // Photo
// //             if (request.getProfilePicture() != null && !request.getProfilePicture().isBlank()) {
// //                 emp.setProfilePicture(request.getProfilePicture());
// //             }

// //             // Address
// //             if (request.getCityOfResidence()    != null) emp.setCityOfResidence(request.getCityOfResidence());
// //             if (request.getResidentialAddress() != null) emp.setResidentialAddress(request.getResidentialAddress());

// //             // Next of Kin
// //             if (request.getNextOfKinName()         != null) emp.setNextOfKinName(request.getNextOfKinName());
// //             if (request.getNextOfKinRelationship() != null) emp.setNextOfKinRelationship(request.getNextOfKinRelationship());
// //             if (request.getNextOfKinPhone()        != null) emp.setNextOfKinPhone(request.getNextOfKinPhone());
// //             if (request.getNextOfKinAddress()      != null) emp.setNextOfKinAddress(request.getNextOfKinAddress());

// //             // Branch
// //             if (request.getBranchId() != null) {
// //                 branchRepository.findById(request.getBranchId())
// //                         .ifPresent(emp::setBranch);
// //             }

// //             return employeeRepository.save(emp);
// //         }).orElse(null);
// //     }

// //     // ── Update from Entity ────────────────────────────────────────────────────

// //     public Employee updateEmployee(Long id, Employee details) {
// //         return employeeRepository.findById(id).map(emp -> {
// //             emp.setFirstName(details.getFirstName());
// //             emp.setMiddleName(details.getMiddleName());
// //             emp.setLastName(details.getLastName());
// //             emp.setEmail(details.getEmail());
// //             emp.setPhoneNumber1(details.getPhoneNumber1());
// //             emp.setPhoneNumber2(details.getPhoneNumber2());
// //             emp.setGender(details.getGender());
// //             emp.setDateOfBirth(details.getDateOfBirth());
// //             emp.setDepartment(details.getDepartment());
// //             emp.setJobTitle(details.getJobTitle());
// //             emp.setEmploymentType(details.getEmploymentType());
// //             emp.setStartDate(details.getStartDate());
// //             emp.setSalary(details.getSalary());
// //             emp.setBasicSalary(details.getBasicSalary());
// //             emp.setAllowances(details.getAllowances());
// //             emp.setDeductions(details.getDeductions());
// //             emp.setNationalId(details.getNationalId());
// //             emp.setEmployeeCode(details.getEmployeeCode());
// //             emp.setCityOfResidence(details.getCityOfResidence());
// //             emp.setResidentialAddress(details.getResidentialAddress());
// //             emp.setNextOfKinName(details.getNextOfKinName());
// //             emp.setNextOfKinRelationship(details.getNextOfKinRelationship());
// //             emp.setNextOfKinPhone(details.getNextOfKinPhone());
// //             emp.setNextOfKinAddress(details.getNextOfKinAddress());
// //             if (details.getStatus()         != null) emp.setStatus(details.getStatus());
// //             if (details.getProfilePicture() != null) emp.setProfilePicture(details.getProfilePicture());
// //             return employeeRepository.save(emp);
// //         }).orElse(null);
// //     }

// //     // ── Delete ────────────────────────────────────────────────────────────────

// //     @Transactional
// //     public void deleteEmployee(Long id) {
// //         Employee employee = getEmployeeById(id);
// //         if (employee != null) {
// //             // Delete associated user account as well
// //             userRepository.findByEmail(employee.getEmail()).ifPresent(user -> {
// //                 userRoleRepository.deleteAllByUserId(user.getId());
// //                 userRepository.delete(user);
// //                 log.info("✅ Deleted user account for email: {}", employee.getEmail());
// //             });
// //             employeeRepository.deleteById(id);
// //             log.info("✅ Deleted employee with ID: {}", id);
// //         }
// //     }

// //     // ── Email helper ──────────────────────────────────────────────────────────

// //     private void sendWelcomeEmail(Employee emp) {
// //         try {
// //             String branchName = emp.getBranch() != null ? emp.getBranch().getBranchName() : "Not Assigned";
// //             String salaryInfo = emp.getBasicSalary() != null
// //                     ? "Basic Salary: " + emp.getBasicSalary()
// //                     : (emp.getSalary() != null ? "Salary: " + emp.getSalary() : "To be confirmed");

// //             String subject = "Welcome to Ritco – Your Employee Registration is Confirmed";
// //             String body = String.format("""
// //                     Dear %s %s,

// //                     Welcome to Ritco! Your employee profile has been successfully created.
// //                     Below is a summary of your registration details:

// //                     ─── PERSONAL INFORMATION ─────────────────────────
// //                     Full Name       : %s
// //                     Email           : %s
// //                     Phone           : %s
// //                     Gender          : %s
// //                     Date of Birth   : %s

// //                     ─── JOB INFORMATION ──────────────────────────────
// //                     Employee Code   : %s
// //                     Position        : %s
// //                     Department      : %s
// //                     Employment Type : %s
// //                     Date of Hire    : %s
// //                     Branch          : %s

// //                     ─── SALARY ───────────────────────────────────────
// //                     %s

// //                     ─── LOGIN INFORMATION ────────────────────────────
// //                     You will receive a separate email with your login credentials.
// //                     If you don't receive it, please contact HR.

// //                     Best regards,
// //                     Ritco HR Team
// //                     """,
// //                     emp.getFirstName(), emp.getLastName(),
// //                     emp.getFullName(),
// //                     emp.getEmail(),
// //                     emp.getPhoneNumber1()   != null ? emp.getPhoneNumber1()             : "—",
// //                     emp.getGender()         != null ? emp.getGender()                   : "—",
// //                     emp.getDateOfBirth()    != null ? emp.getDateOfBirth().toString()   : "—",
// //                     emp.getEmployeeCode()   != null ? emp.getEmployeeCode()             : "—",
// //                     emp.getJobTitle()       != null ? emp.getJobTitle()                 : "—",
// //                     emp.getDepartment()     != null ? emp.getDepartment()               : "—",
// //                     emp.getEmploymentType() != null ? emp.getEmploymentType()           : "—",
// //                     emp.getStartDate()      != null ? emp.getStartDate().toString()     : "—",
// //                     branchName,
// //                     salaryInfo
// //             );

// //             emailService.sendEmail(emp.getEmail(), subject, body);
// //             log.info("Welcome email sent to {}", emp.getEmail());

// //         } catch (Exception e) {
// //             log.warn("Could not send welcome email to {}: {}", emp.getEmail(), e.getMessage());
// //         }
// //     }
// // }


// package com.Ritco_HRMS.service;

// import com.Ritco_HRMS.dto.CreateEmployeeRequest;
// import com.Ritco_HRMS.model.Branch;
// import com.Ritco_HRMS.model.Employee;
// import com.Ritco_HRMS.model.User;
// import com.Ritco_HRMS.model.UserRole;
// import com.Ritco_HRMS.repository.BranchRepository;
// import com.Ritco_HRMS.repository.EmployeeRepository;
// import com.Ritco_HRMS.repository.UserRepository;
// import com.Ritco_HRMS.repository.UserRoleRepository;
// import org.slf4j.Logger;
// import org.slf4j.LoggerFactory;
// import org.springframework.security.crypto.password.PasswordEncoder;
// import org.springframework.stereotype.Service;
// import org.springframework.transaction.annotation.Transactional;

// import java.time.LocalDateTime;
// import java.util.HashSet;
// import java.util.List;
// import java.util.Optional;
// import java.util.Set;

// @Service
// public class EmployeeService {

//     private static final Logger log = LoggerFactory.getLogger(EmployeeService.class);

//     private final EmployeeRepository employeeRepository;
//     private final BranchRepository branchRepository;
//     private final EmailService emailService;
//     private final UserRepository userRepository;
//     private final UserRoleRepository userRoleRepository;
//     private final PasswordEncoder passwordEncoder;

//     public EmployeeService(EmployeeRepository employeeRepository,
//                            BranchRepository branchRepository,
//                            EmailService emailService,
//                            UserRepository userRepository,
//                            UserRoleRepository userRoleRepository,
//                            PasswordEncoder passwordEncoder) {
//         this.employeeRepository = employeeRepository;
//         this.branchRepository = branchRepository;
//         this.emailService = emailService;
//         this.userRepository = userRepository;
//         this.userRoleRepository = userRoleRepository;
//         this.passwordEncoder = passwordEncoder;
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

//     // ── Create Employee + Auto-create User Account ────────────────────────────

//     @Transactional
//     public Employee createEmployee(CreateEmployeeRequest request) {

//         // Check if employee already exists
//         Optional<Employee> existingEmployee = employeeRepository.findByEmail(request.getEmail());
//         if (existingEmployee.isPresent()) {
//             throw new RuntimeException("Employee with email " + request.getEmail() + " already exists");
//         }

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

//         // Photo
//         employee.setProfilePicture(request.getProfilePicture());

//         // Address
//         employee.setCityOfResidence(request.getCityOfResidence());
//         employee.setResidentialAddress(request.getResidentialAddress());

//         // Next of Kin
//         employee.setNextOfKinName(request.getNextOfKinName());
//         employee.setNextOfKinRelationship(request.getNextOfKinRelationship());
//         employee.setNextOfKinPhone(request.getNextOfKinPhone());
//         employee.setNextOfKinAddress(request.getNextOfKinAddress());

//         // ✅ FIX: Properly set branch
//         if (request.getBranchId() != null) {
//             Branch branch = branchRepository.findById(request.getBranchId())
//                     .orElseThrow(() -> new RuntimeException("Branch not found with id: " + request.getBranchId()));
//             employee.setBranch(branch);
//             log.info("✅ Assigned branch: {} to employee: {}", branch.getBranchName(), request.getEmail());
//         }

//         employee.setStatus("Active");

//         Employee savedEmployee = employeeRepository.save(employee);
//         log.info("✅ Employee created with ID: {}", savedEmployee.getEmployeeId());

//         // Auto-create user account
//         try {
//             createUserAccountForEmployee(savedEmployee);
//         } catch (Exception e) {
//             log.error("Failed to auto-create user account for employee: {}", savedEmployee.getEmail(), e);
//         }

//         // Send welcome email
//         sendWelcomeEmail(savedEmployee);

//         return savedEmployee;
//     }

//     private void createUserAccountForEmployee(Employee employee) {
//         if (userRepository.findByEmail(employee.getEmail()).isPresent()) {
//             log.info("User account already exists for email: {}", employee.getEmail());
//             return;
//         }

//         String username = employee.getEmail().split("@")[0];
//         String finalUsername = username;
//         int counter = 1;
//         while (userRepository.findByUsername(finalUsername).isPresent()) {
//             finalUsername = username + counter;
//             counter++;
//         }

//         String tempPassword = generateTemporaryPassword();
//         String encodedPassword = passwordEncoder.encode(tempPassword);

//         User user = new User();
//         user.setUsername(finalUsername);
//         user.setEmail(employee.getEmail());
//         user.setPassword(encodedPassword);
//         user.setPhoneNumber(employee.getPhoneNumber1());
//         user.setDepartment(employee.getDepartment());
//         user.setPosition(employee.getJobTitle());
//         user.setHireDate(LocalDateTime.now());
//         user.setEmployeeId(String.valueOf(employee.getEmployeeId()));

//         Set<UserRole> userRoles = new HashSet<>();
//         UserRole employeeRole = new UserRole();
//         employeeRole.setUser(user);
//         employeeRole.setRole("EMPLOYEE");
//         userRoles.add(employeeRole);
        
//         if (employee.getJobTitle() != null && 
//             (employee.getJobTitle().toUpperCase().contains("HR") || 
//              employee.getJobTitle().toUpperCase().contains("HUMAN RESOURCES") ||
//              employee.getDepartment() != null && employee.getDepartment().toUpperCase().contains("HR"))) {
//             UserRole hrRole = new UserRole();
//             hrRole.setUser(user);
//             hrRole.setRole("HR");
//             userRoles.add(hrRole);
//             log.info("✅ Adding HR role to user: {}", employee.getEmail());
//         }
        
//         user.setUserRoles(userRoles);
//         userRepository.save(user);
//         log.info("✅ User account auto-created for employee: {} with username: {}", employee.getEmail(), finalUsername);
        
//         sendAccountCreationEmail(employee, finalUsername, tempPassword);
//     }

//     private String generateTemporaryPassword() {
//         return "Temp@" + System.currentTimeMillis() % 10000;
//     }

//     private void sendAccountCreationEmail(Employee employee, String username, String tempPassword) {
//         try {
//             String subject = "🎉 Your HRMS Account Has Been Created";
//             String body = String.format("""
//                 Dear %s %s,

//                 Your HRMS account has been successfully created by HR.

//                 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//                 📋 YOUR LOGIN CREDENTIALS:
//                 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                
//                 • Email    : %s
//                 • Username : %s
//                 • Password : %s
                
//                 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                
//                 ⚠️ IMPORTANT: Please change your password after first login.
                
//                 Login here: http://localhost:8081/login
                
//                 Best regards,
//                 Ritco HRMS Team
//                 """,
//                 employee.getFirstName(), employee.getLastName(),
//                 employee.getEmail(),
//                 username,
//                 tempPassword
//             );
//             emailService.sendEmail(employee.getEmail(), subject, body);
//         } catch (Exception e) {
//             log.warn("Could not send account creation email to {}: {}", employee.getEmail(), e.getMessage());
//             log.info("========================================");
//             log.info("🔐 TEMPORARY CREDENTIALS FOR: {}", employee.getEmail());
//             log.info("   Username: {}", username);
//             log.info("   Password: {}", tempPassword);
//             log.info("========================================");
//         }
//     }

//     // ── Update from DTO ───────────────────────────────────────────────────────

//     public Employee updateEmployeeFromRequest(Long id, CreateEmployeeRequest request) {
//         return employeeRepository.findById(id).map(emp -> {
//             String oldEmail = emp.getEmail();
            
//             if (request.getFirstName() != null) emp.setFirstName(request.getFirstName());
//             if (request.getLastName() != null) emp.setLastName(request.getLastName());
//             if (request.getMiddleName() != null) emp.setMiddleName(request.getMiddleName());
//             if (request.getEmail() != null) {
//                 emp.setEmail(request.getEmail());
//                 userRepository.findByEmail(oldEmail).ifPresent(user -> {
//                     user.setEmail(request.getEmail());
//                     userRepository.save(user);
//                 });
//             }
//             if (request.getPhoneNumber1() != null) emp.setPhoneNumber1(request.getPhoneNumber1());
//             if (request.getPhoneNumber2() != null) emp.setPhoneNumber2(request.getPhoneNumber2());
//             if (request.getGender() != null) emp.setGender(request.getGender());
//             if (request.getDateOfBirth() != null) emp.setDateOfBirth(request.getDateOfBirth());
//             if (request.getJobTitle() != null) emp.setJobTitle(request.getJobTitle());
//             if (request.getDepartment() != null) emp.setDepartment(request.getDepartment());
//             if (request.getEmploymentType() != null) emp.setEmploymentType(request.getEmploymentType());
//             if (request.getStartDate() != null) emp.setStartDate(request.getStartDate());
//             if (request.getSalary() != null) emp.setSalary(request.getSalary());
//             if (request.getBasicSalary() != null) emp.setBasicSalary(request.getBasicSalary());
//             if (request.getAllowances() != null) emp.setAllowances(request.getAllowances());
//             if (request.getDeductions() != null) emp.setDeductions(request.getDeductions());
//             if (request.getNationalId() != null) emp.setNationalId(request.getNationalId());
//             if (request.getEmployeeCode() != null) emp.setEmployeeCode(request.getEmployeeCode());
//             if (request.getProfilePicture() != null && !request.getProfilePicture().isBlank()) {
//                 emp.setProfilePicture(request.getProfilePicture());
//             }
//             if (request.getCityOfResidence() != null) emp.setCityOfResidence(request.getCityOfResidence());
//             if (request.getResidentialAddress() != null) emp.setResidentialAddress(request.getResidentialAddress());
//             if (request.getNextOfKinName() != null) emp.setNextOfKinName(request.getNextOfKinName());
//             if (request.getNextOfKinRelationship() != null) emp.setNextOfKinRelationship(request.getNextOfKinRelationship());
//             if (request.getNextOfKinPhone() != null) emp.setNextOfKinPhone(request.getNextOfKinPhone());
//             if (request.getNextOfKinAddress() != null) emp.setNextOfKinAddress(request.getNextOfKinAddress());
            
//             // ✅ FIX: Update branch
//             if (request.getBranchId() != null) {
//                 Branch branch = branchRepository.findById(request.getBranchId())
//                         .orElseThrow(() -> new RuntimeException("Branch not found with id: " + request.getBranchId()));
//                 emp.setBranch(branch);
//                 log.info("✅ Updated branch to: {} for employee: {}", branch.getBranchName(), emp.getEmail());
//             }

//             return employeeRepository.save(emp);
//         }).orElse(null);
//     }
// // Add this method to your EmployeeService class
// public Optional<Employee> getEmployeeByEmail(String email) {
//     return employeeRepository.findByEmail(email);
// }
//     // ── Delete ────────────────────────────────────────────────────────────────

//     @Transactional
//     public void deleteEmployee(Long id) {
//         Employee employee = getEmployeeById(id);
//         if (employee == null) {
//             throw new RuntimeException("Employee not found with id: " + id);
//         }
        
//         try {
//             Optional<User> userOpt = userRepository.findByEmail(employee.getEmail());
//             if (userOpt.isPresent()) {
//                 User user = userOpt.get();
//                 userRoleRepository.deleteAllByUserId(user.getId());
//                 userRepository.delete(user);
//                 log.info("✅ Deleted user account for email: {}", employee.getEmail());
//             }
//             employeeRepository.deleteById(id);
//             log.info("✅ Deleted employee with ID: {}", id);
//         } catch (Exception e) {
//             log.error("Error deleting employee: {}", e.getMessage());
//             throw new RuntimeException("Failed to delete employee: " + e.getMessage());
//         }
//     }

//     // ── Email helper ──────────────────────────────────────────────────────────

//     private void sendWelcomeEmail(Employee emp) {
//         try {
//             String branchName = emp.getBranch() != null ? emp.getBranch().getBranchName() : "Not Assigned";
//             String subject = "Welcome to Ritco – Your Employee Registration is Confirmed";
//             String body = String.format("""
//                     Dear %s %s,

//                     Welcome to Ritco! Your employee profile has been successfully created.
                    
//                     ─── PERSONAL INFORMATION ─────────────────────────
//                     Full Name: %s %s
//                     Email: %s
//                     Phone: %s
//                     Gender: %s
//                     Date of Birth: %s

//                     ─── JOB INFORMATION ──────────────────────────────
//                     Position: %s
//                     Department: %s
//                     Employment Type: %s
//                     Date of Hire: %s
//                     Branch: %s

//                     ─── LOGIN INFORMATION ────────────────────────────
//                     You will receive a separate email with your login credentials.

//                     Best regards,
//                     Ritco HR Team
//                     """,
//                     emp.getFirstName(), emp.getLastName(),
//                     emp.getFirstName(), emp.getLastName(),
//                     emp.getEmail(),
//                     emp.getPhoneNumber1() != null ? emp.getPhoneNumber1() : "—",
//                     emp.getGender() != null ? emp.getGender() : "—",
//                     emp.getDateOfBirth() != null ? emp.getDateOfBirth().toString() : "—",
//                     emp.getJobTitle() != null ? emp.getJobTitle() : "—",
//                     emp.getDepartment() != null ? emp.getDepartment() : "—",
//                     emp.getEmploymentType() != null ? emp.getEmploymentType() : "—",
//                     emp.getStartDate() != null ? emp.getStartDate().toString() : "—",
//                     branchName
//             );
//             emailService.sendEmail(emp.getEmail(), subject, body);
//             log.info("Welcome email sent to {}", emp.getEmail());
//         } catch (Exception e) {
//             log.warn("Could not send welcome email to {}: {}", emp.getEmail(), e.getMessage());
//         }
//     }
// }


package com.Ritco_HRMS.service;

import com.Ritco_HRMS.dto.CreateEmployeeRequest;
import com.Ritco_HRMS.model.Branch;
import com.Ritco_HRMS.model.Employee;
import com.Ritco_HRMS.model.User;
import com.Ritco_HRMS.model.UserRole;
import com.Ritco_HRMS.repository.BranchRepository;
import com.Ritco_HRMS.repository.EmployeeRepository;
import com.Ritco_HRMS.repository.UserRepository;
import com.Ritco_HRMS.repository.UserRoleRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;

@Service
public class EmployeeService {

    private static final Logger log = LoggerFactory.getLogger(EmployeeService.class);

    private final EmployeeRepository employeeRepository;
    private final BranchRepository branchRepository;
    private final EmailService emailService;
    private final UserRepository userRepository;
    private final UserRoleRepository userRoleRepository;
    private final PasswordEncoder passwordEncoder;

    public EmployeeService(EmployeeRepository employeeRepository,
                           BranchRepository branchRepository,
                           EmailService emailService,
                           UserRepository userRepository,
                           UserRoleRepository userRoleRepository,
                           PasswordEncoder passwordEncoder) {
        this.employeeRepository = employeeRepository;
        this.branchRepository = branchRepository;
        this.emailService = emailService;
        this.userRepository = userRepository;
        this.userRoleRepository = userRoleRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Helper method to parse date safely
    private LocalDate parseDate(String dateStr) {
        if (dateStr == null || dateStr.isEmpty()) {
            return null;
        }
        try {
            return LocalDate.parse(dateStr);
        } catch (Exception e) {
            log.warn("Could not parse date: {}", dateStr);
            return null;
        }
    }

    // Helper method to convert Double to BigDecimal
    private BigDecimal toBigDecimal(Double value) {
        return value != null ? BigDecimal.valueOf(value) : null;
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

    // ── Create Employee + Auto-create User Account ────────────────────────────

    @Transactional
    public Employee createEmployee(CreateEmployeeRequest request) {

        // Check if employee already exists
        Optional<Employee> existingEmployee = employeeRepository.findByEmail(request.getEmail());
        if (existingEmployee.isPresent()) {
            throw new RuntimeException("Employee with email " + request.getEmail() + " already exists");
        }

        Employee employee = new Employee();

        // Personal
        employee.setFirstName(request.getFirstName());
        employee.setLastName(request.getLastName());
        employee.setMiddleName(request.getMiddleName());
        employee.setEmail(request.getEmail());
        employee.setPhoneNumber1(request.getPhoneNumber1());
        employee.setPhoneNumber2(request.getPhoneNumber2());
        employee.setGender(request.getGender());
        employee.setDateOfBirth(parseDate(request.getDateOfBirth()));

        // Job
        employee.setJobTitle(request.getJobTitle());
        employee.setDepartment(request.getDepartment());
        employee.setEmploymentType(request.getEmploymentType());
        employee.setStartDate(parseDate(request.getStartDate()));

        // Salary
        employee.setBasicSalary(toBigDecimal(request.getBasicSalary()));
        employee.setAllowances(toBigDecimal(request.getAllowances()));
        employee.setDeductions(toBigDecimal(request.getDeductions()));
        employee.setSalary(toBigDecimal(request.getSalary()));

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

        // Set branch
        if (request.getBranchId() != null) {
            Branch branch = branchRepository.findById(request.getBranchId())
                    .orElseThrow(() -> new RuntimeException("Branch not found with id: " + request.getBranchId()));
            employee.setBranch(branch);
            log.info("✅ Assigned branch: {} to employee: {}", branch.getBranchName(), request.getEmail());
        }

        employee.setStatus("Active");

        Employee savedEmployee = employeeRepository.save(employee);
        log.info("✅ Employee created with ID: {}", savedEmployee.getEmployeeId());

        // Auto-create user account
        try {
            createUserAccountForEmployee(savedEmployee);
        } catch (Exception e) {
            log.error("Failed to auto-create user account for employee: {}", savedEmployee.getEmail(), e);
        }

        // Send welcome email
        sendWelcomeEmail(savedEmployee);

        return savedEmployee;
    }

    private void createUserAccountForEmployee(Employee employee) {
        if (userRepository.findByEmail(employee.getEmail()).isPresent()) {
            log.info("User account already exists for email: {}", employee.getEmail());
            return;
        }

        String username = employee.getEmail().split("@")[0];
        String finalUsername = username;
        int counter = 1;
        while (userRepository.findByUsername(finalUsername).isPresent()) {
            finalUsername = username + counter;
            counter++;
        }

        String tempPassword = generateTemporaryPassword();
        String encodedPassword = passwordEncoder.encode(tempPassword);

        User user = new User();
        user.setUsername(finalUsername);
        user.setEmail(employee.getEmail());
        user.setPassword(encodedPassword);
        user.setPhoneNumber(employee.getPhoneNumber1());
        user.setDepartment(employee.getDepartment());
        user.setPosition(employee.getJobTitle());
        user.setHireDate(java.time.LocalDateTime.now());
        user.setEmployeeId(String.valueOf(employee.getEmployeeId()));

        Set<UserRole> userRoles = new HashSet<>();
        UserRole employeeRole = new UserRole();
        employeeRole.setUser(user);
        employeeRole.setRole("EMPLOYEE");
        userRoles.add(employeeRole);
        
        if (employee.getJobTitle() != null && 
            (employee.getJobTitle().toUpperCase().contains("HR") || 
             employee.getJobTitle().toUpperCase().contains("HUMAN RESOURCES") ||
             employee.getDepartment() != null && employee.getDepartment().toUpperCase().contains("HR"))) {
            UserRole hrRole = new UserRole();
            hrRole.setUser(user);
            hrRole.setRole("HR");
            userRoles.add(hrRole);
            log.info("✅ Adding HR role to user: {}", employee.getEmail());
        }
        
        user.setUserRoles(userRoles);
        userRepository.save(user);
        log.info("✅ User account auto-created for employee: {} with username: {}", employee.getEmail(), finalUsername);
        
        sendAccountCreationEmail(employee, finalUsername, tempPassword);
    }

    private String generateTemporaryPassword() {
        return "Temp@" + System.currentTimeMillis() % 10000;
    }

    private void sendAccountCreationEmail(Employee employee, String username, String tempPassword) {
        try {
            String subject = "🎉 Your HRMS Account Has Been Created";
            String body = String.format("""
                Dear %s %s,

                Your HRMS account has been successfully created by HR.

                ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                📋 YOUR LOGIN CREDENTIALS:
                ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                
                • Email    : %s
                • Username : %s
                • Password : %s
                
                ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                
                ⚠️ IMPORTANT: Please change your password after first login.
                
                Login here: http://localhost:8081/login
                
                Best regards,
                Ritco HRMS Team
                """,
                employee.getFirstName(), employee.getLastName(),
                employee.getEmail(),
                username,
                tempPassword
            );
            emailService.sendEmail(employee.getEmail(), subject, body);
        } catch (Exception e) {
            log.warn("Could not send account creation email to {}: {}", employee.getEmail(), e.getMessage());
            log.info("========================================");
            log.info("🔐 TEMPORARY CREDENTIALS FOR: {}", employee.getEmail());
            log.info("   Username: {}", username);
            log.info("   Password: {}", tempPassword);
            log.info("========================================");
        }
    }

    // ── Update from DTO ───────────────────────────────────────────────────────

    @Transactional
    public Employee updateEmployeeFromRequest(Long id, CreateEmployeeRequest request) {
        return employeeRepository.findById(id).map(emp -> {
            String oldEmail = emp.getEmail();
            
            if (request.getFirstName() != null) emp.setFirstName(request.getFirstName());
            if (request.getLastName() != null) emp.setLastName(request.getLastName());
            if (request.getMiddleName() != null) emp.setMiddleName(request.getMiddleName());
            if (request.getEmail() != null) {
                emp.setEmail(request.getEmail());
                userRepository.findByEmail(oldEmail).ifPresent(user -> {
                    user.setEmail(request.getEmail());
                    userRepository.save(user);
                });
            }
            if (request.getPhoneNumber1() != null) emp.setPhoneNumber1(request.getPhoneNumber1());
            if (request.getPhoneNumber2() != null) emp.setPhoneNumber2(request.getPhoneNumber2());
            if (request.getGender() != null) emp.setGender(request.getGender());
            if (request.getDateOfBirth() != null) emp.setDateOfBirth(parseDate(request.getDateOfBirth()));
            if (request.getJobTitle() != null) emp.setJobTitle(request.getJobTitle());
            if (request.getDepartment() != null) emp.setDepartment(request.getDepartment());
            if (request.getEmploymentType() != null) emp.setEmploymentType(request.getEmploymentType());
            if (request.getStartDate() != null) emp.setStartDate(parseDate(request.getStartDate()));
            if (request.getSalary() != null) emp.setSalary(toBigDecimal(request.getSalary()));
            if (request.getBasicSalary() != null) emp.setBasicSalary(toBigDecimal(request.getBasicSalary()));
            if (request.getAllowances() != null) emp.setAllowances(toBigDecimal(request.getAllowances()));
            if (request.getDeductions() != null) emp.setDeductions(toBigDecimal(request.getDeductions()));
            if (request.getNationalId() != null) emp.setNationalId(request.getNationalId());
            if (request.getEmployeeCode() != null) emp.setEmployeeCode(request.getEmployeeCode());
            if (request.getProfilePicture() != null && !request.getProfilePicture().isBlank()) {
                emp.setProfilePicture(request.getProfilePicture());
            }
            if (request.getCityOfResidence() != null) emp.setCityOfResidence(request.getCityOfResidence());
            if (request.getResidentialAddress() != null) emp.setResidentialAddress(request.getResidentialAddress());
            if (request.getNextOfKinName() != null) emp.setNextOfKinName(request.getNextOfKinName());
            if (request.getNextOfKinRelationship() != null) emp.setNextOfKinRelationship(request.getNextOfKinRelationship());
            if (request.getNextOfKinPhone() != null) emp.setNextOfKinPhone(request.getNextOfKinPhone());
            if (request.getNextOfKinAddress() != null) emp.setNextOfKinAddress(request.getNextOfKinAddress());
            
            // Update branch
            if (request.getBranchId() != null) {
                Branch branch = branchRepository.findById(request.getBranchId())
                        .orElseThrow(() -> new RuntimeException("Branch not found with id: " + request.getBranchId()));
                emp.setBranch(branch);
                log.info("✅ Updated branch to: {} for employee: {}", branch.getBranchName(), emp.getEmail());
            }

            return employeeRepository.save(emp);
        }).orElse(null);
    }

    public Optional<Employee> getEmployeeByEmail(String email) {
        return employeeRepository.findByEmail(email);
    }

    // ── Delete ────────────────────────────────────────────────────────────────

    @Transactional
    public void deleteEmployee(Long id) {
        Employee employee = getEmployeeById(id);
        if (employee == null) {
            throw new RuntimeException("Employee not found with id: " + id);
        }
        
        try {
            Optional<User> userOpt = userRepository.findByEmail(employee.getEmail());
            if (userOpt.isPresent()) {
                User user = userOpt.get();
                userRoleRepository.deleteAllByUserId(user.getId());
                userRepository.delete(user);
                log.info("✅ Deleted user account for email: {}", employee.getEmail());
            }
            employeeRepository.deleteById(id);
            log.info("✅ Deleted employee with ID: {}", id);
        } catch (Exception e) {
            log.error("Error deleting employee: {}", e.getMessage());
            throw new RuntimeException("Failed to delete employee: " + e.getMessage());
        }
    }

    // ── Email helper ──────────────────────────────────────────────────────────

    private void sendWelcomeEmail(Employee emp) {
        try {
            String branchName = emp.getBranch() != null ? emp.getBranch().getBranchName() : "Not Assigned";
            String subject = "Welcome to Ritco – Your Employee Registration is Confirmed";
            String body = String.format("""
                    Dear %s %s,

                    Welcome to Ritco! Your employee profile has been successfully created.
                    
                    ─── PERSONAL INFORMATION ─────────────────────────
                    Full Name: %s %s
                    Email: %s
                    Phone: %s
                    Gender: %s
                    Date of Birth: %s

                    ─── JOB INFORMATION ──────────────────────────────
                    Position: %s
                    Department: %s
                    Employment Type: %s
                    Date of Hire: %s
                    Branch: %s

                    ─── LOGIN INFORMATION ────────────────────────────
                    You will receive a separate email with your login credentials.

                    Best regards,
                    Ritco HR Team
                    """,
                    emp.getFirstName(), emp.getLastName(),
                    emp.getFirstName(), emp.getLastName(),
                    emp.getEmail(),
                    emp.getPhoneNumber1() != null ? emp.getPhoneNumber1() : "—",
                    emp.getGender() != null ? emp.getGender() : "—",
                    emp.getDateOfBirth() != null ? emp.getDateOfBirth().toString() : "—",
                    emp.getJobTitle() != null ? emp.getJobTitle() : "—",
                    emp.getDepartment() != null ? emp.getDepartment() : "—",
                    emp.getEmploymentType() != null ? emp.getEmploymentType() : "—",
                    emp.getStartDate() != null ? emp.getStartDate().toString() : "—",
                    branchName
            );
            emailService.sendEmail(emp.getEmail(), subject, body);
            log.info("Welcome email sent to {}", emp.getEmail());
        } catch (Exception e) {
            log.warn("Could not send welcome email to {}: {}", emp.getEmail(), e.getMessage());
        }
    }
}