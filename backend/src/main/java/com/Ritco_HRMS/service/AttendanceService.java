

// // // package com.Ritco_HRMS.service;

// // // import com.Ritco_HRMS.model.Attendance;
// // // import com.Ritco_HRMS.model.Employee;
// // // import com.Ritco_HRMS.repository.AttendanceRepository;
// // // import com.Ritco_HRMS.repository.EmployeeRepository;
// // // import org.slf4j.Logger;
// // // import org.slf4j.LoggerFactory;
// // // import org.springframework.stereotype.Service;
// // // import org.springframework.transaction.annotation.Transactional;

// // // import java.time.LocalDate;
// // // import java.time.LocalDateTime;
// // // import java.time.LocalTime;
// // // import java.time.format.DateTimeFormatter;
// // // import java.util.List;
// // // import java.util.NoSuchElementException;

// // // @Service
// // // @Transactional
// // // public class AttendanceService {

// // //     private static final Logger logger = LoggerFactory.getLogger(AttendanceService.class);
    
// // //     private static final LocalTime LATE_THRESHOLD = LocalTime.of(9, 0);
// // //     private static final LocalTime EARLY_LEAVE_THRESHOLD = LocalTime.of(17, 0);
// // //     private static final DateTimeFormatter TIME_FMT = DateTimeFormatter.ofPattern("HH:mm:ss");

// // //     private final AttendanceRepository attendanceRepository;
// // //     private final EmployeeRepository employeeRepository;

// // //     public AttendanceService(AttendanceRepository attendanceRepository,
// // //                              EmployeeRepository employeeRepository) {
// // //         this.attendanceRepository = attendanceRepository;
// // //         this.employeeRepository = employeeRepository;
// // //     }

// // //     // ── READ ──────────────────────────────────────────────────────────────────

// // //     public List<Attendance> getAll() {
// // //         return attendanceRepository.findAll();
// // //     }

// // //     public Attendance getById(Long id) {
// // //         return attendanceRepository.findById(id)
// // //                 .orElseThrow(() -> new NoSuchElementException("Attendance not found: " + id));
// // //     }

// // //     public List<Attendance> getByEmployeeId(Long employeeId) {
// // //         return attendanceRepository.findByEmployeeId(employeeId);
// // //     }

// // //     public List<Attendance> getByDate(LocalDate date) {
// // //         return attendanceRepository.findByDate(date);
// // //     }

// // //     public Attendance getTodayAttendance(Long employeeId) {
// // //         List<Attendance> list = attendanceRepository.findByDateAndEmployeeId(LocalDate.now(), employeeId);
// // //         return list.isEmpty() ? null : list.get(0);
// // //     }

// // //     public List<Attendance> getByDateRange(LocalDate startDate, LocalDate endDate) {
// // //         return attendanceRepository.findByDateBetween(startDate, endDate);
// // //     }

// // //     public List<Attendance> getByEmployeeIdAndDateRange(Long employeeId, LocalDate startDate, LocalDate endDate) {
// // //         return attendanceRepository.findByEmployeeIdAndDateBetween(employeeId, startDate, endDate);
// // //     }

// // //     public List<Attendance> searchByName(String name) {
// // //         return attendanceRepository.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(name, name);
// // //     }

// // //     // ── WRITE ─────────────────────────────────────────────────────────────────

// // //     public Attendance markArrival(Long employeeId, String photoData, Double latitude, Double longitude) {
// // //         LocalDate today = LocalDate.now();
// // //         logger.info("Marking arrival for employee: {} on date: {}", employeeId, today);

// // //         // Check if already checked in today
// // //         if (!attendanceRepository.findByDateAndEmployeeId(today, employeeId).isEmpty()) {
// // //             throw new RuntimeException("Attendance already marked for today");
// // //         }

// // //         // Resolve employee
// // //         Employee employee = employeeRepository.findById(employeeId)
// // //                 .orElseThrow(() -> new RuntimeException("Employee not found: " + employeeId));

// // //         LocalTime now = LocalTime.now();
// // //         String status = now.isAfter(LATE_THRESHOLD) ? "Late" : "Present";

// // //         Attendance attendance = new Attendance();
// // //         attendance.setEmployeeId(employeeId);
// // //         attendance.setFirstName(employee.getFirstName());
// // //         attendance.setLastName(employee.getLastName());
// // //         attendance.setDate(today);
// // //         attendance.setTimeArrival(now.format(TIME_FMT));
// // //         attendance.setArrivalPhoto(photoData != null ? photoData : "");
// // //         attendance.setArrivalLatitude(latitude != null ? latitude : 0.0);
// // //         attendance.setArrivalLongitude(longitude != null ? longitude : 0.0);
// // //         attendance.setFaceMatchVerified(true);
// // //         attendance.setLocationVerified(true);
// // //         attendance.setVerificationConfidence(0.99);
// // //         attendance.setVerificationTime(LocalDateTime.now());
// // //         attendance.setStatus(status);

// // //         Attendance saved = attendanceRepository.save(attendance);
// // //         logger.info("✅ Arrival saved - ID: {}, Status: {}", saved.getId(), status);
// // //         return saved;
// // //     }

// // //     public Attendance markDeparture(Long employeeId, String photoData, Double latitude, 
// // //                                      Double longitude, String signatureData) {
// // //         LocalDate today = LocalDate.now();
// // //         logger.info("Marking departure for employee: {} on date: {}", employeeId, today);

// // //         List<Attendance> list = attendanceRepository.findByDateAndEmployeeId(today, employeeId);
// // //         if (list.isEmpty()) {
// // //             throw new RuntimeException("No check-in found for today. Please check in first.");
// // //         }
        
// // //         Attendance attendance = list.get(0);
        
// // //         if (attendance.getEndingTime() != null && !attendance.getEndingTime().isEmpty()) {
// // //             throw new RuntimeException("Departure already marked for today");
// // //         }

// // //         LocalTime now = LocalTime.now();
        
// // //         // Update status if employee leaves early
// // //         if ("Present".equals(attendance.getStatus()) && now.isBefore(EARLY_LEAVE_THRESHOLD)) {
// // //             attendance.setStatus("Early Leave");
// // //         }

// // //         attendance.setEndingTime(now.format(TIME_FMT));
// // //         attendance.setDeparturePhoto(photoData);
// // //         attendance.setDepartureLatitude(latitude != null ? latitude : 0.0);
// // //         attendance.setDepartureLongitude(longitude != null ? longitude : 0.0);
// // //         attendance.setSignatureData(signatureData);

// // //         Attendance saved = attendanceRepository.save(attendance);
// // //         logger.info("✅ Departure saved - ID: {}, Status: {}", saved.getId(), saved.getStatus());
// // //         return saved;
// // //     }

// // //     // Alternative method using attendance ID
// // //     public Attendance markDepartureById(Long attendanceId, String photoData, Double latitude, 
// // //                                          Double longitude, String signatureData) {
// // //         Attendance attendance = getById(attendanceId);
        
// // //         if (attendance.getEndingTime() != null && !attendance.getEndingTime().isEmpty()) {
// // //             throw new RuntimeException("Departure already marked");
// // //         }
        
// // //         LocalTime now = LocalTime.now();
        
// // //         if ("Present".equals(attendance.getStatus()) && now.isBefore(EARLY_LEAVE_THRESHOLD)) {
// // //             attendance.setStatus("Early Leave");
// // //         }
        
// // //         attendance.setEndingTime(now.format(TIME_FMT));
// // //         attendance.setDeparturePhoto(photoData);
// // //         attendance.setDepartureLatitude(latitude != null ? latitude : 0.0);
// // //         attendance.setDepartureLongitude(longitude != null ? longitude : 0.0);
// // //         attendance.setSignatureData(signatureData);
        
// // //         return attendanceRepository.save(attendance);
// // //     }

// // //     public Attendance create(Attendance attendance) {
// // //         if (attendance.getStatus() == null) {
// // //             attendance.setStatus("Present");
// // //         }
// // //         if (attendance.getDate() == null) {
// // //             attendance.setDate(LocalDate.now());
// // //         }
// // //         return attendanceRepository.save(attendance);
// // //     }

// // //     public Attendance update(Long id, Attendance details) {
// // //         Attendance a = getById(id);
        
// // //         if (details.getEmployeeId() != null) a.setEmployeeId(details.getEmployeeId());
// // //         if (details.getFirstName() != null) a.setFirstName(details.getFirstName());
// // //         if (details.getLastName() != null) a.setLastName(details.getLastName());
// // //         if (details.getDate() != null) a.setDate(details.getDate());
// // //         if (details.getTimeArrival() != null) a.setTimeArrival(details.getTimeArrival());
// // //         if (details.getEndingTime() != null) a.setEndingTime(details.getEndingTime());
// // //         if (details.getSignatureData() != null) a.setSignatureData(details.getSignatureData());
// // //         if (details.getStatus() != null) a.setStatus(details.getStatus());
// // //         if (details.getArrivalLatitude() != null) a.setArrivalLatitude(details.getArrivalLatitude());
// // //         if (details.getArrivalLongitude() != null) a.setArrivalLongitude(details.getArrivalLongitude());
// // //         if (details.getDepartureLatitude() != null) a.setDepartureLatitude(details.getDepartureLatitude());
// // //         if (details.getDepartureLongitude() != null) a.setDepartureLongitude(details.getDepartureLongitude());

// // //         return attendanceRepository.save(a);
// // //     }

// // //     public void delete(Long id) {
// // //         if (!attendanceRepository.existsById(id)) {
// // //             throw new NoSuchElementException("Attendance not found: " + id);
// // //         }
// // //         attendanceRepository.deleteById(id);
// // //     }
// // // }


// // package com.Ritco_HRMS.service;

// // import com.Ritco_HRMS.model.Attendance;
// // import com.Ritco_HRMS.model.Employee;
// // import com.Ritco_HRMS.model.User;
// // import com.Ritco_HRMS.repository.AttendanceRepository;
// // import com.Ritco_HRMS.repository.EmployeeRepository;
// // import com.Ritco_HRMS.repository.UserRepository;
// // import org.slf4j.Logger;
// // import org.slf4j.LoggerFactory;
// // import org.springframework.stereotype.Service;
// // import org.springframework.transaction.annotation.Transactional;

// // import java.time.LocalDate;
// // import java.time.LocalDateTime;
// // import java.time.LocalTime;
// // import java.time.format.DateTimeFormatter;
// // import java.util.List;
// // import java.util.NoSuchElementException;
// // import java.util.Optional;  // ← ADD THIS IMPORT

// // @Service
// // @Transactional
// // public class AttendanceService {

// //     private static final Logger logger = LoggerFactory.getLogger(AttendanceService.class);
    
// //     private static final LocalTime LATE_THRESHOLD = LocalTime.of(9, 0);
// //     private static final LocalTime EARLY_LEAVE_THRESHOLD = LocalTime.of(17, 0);
// //     private static final DateTimeFormatter TIME_FMT = DateTimeFormatter.ofPattern("HH:mm:ss");

// //     private final AttendanceRepository attendanceRepository;
// //     private final EmployeeRepository employeeRepository;
// //     private final UserRepository userRepository;

// //     public AttendanceService(AttendanceRepository attendanceRepository,
// //                              EmployeeRepository employeeRepository,
// //                              UserRepository userRepository) {
// //         this.attendanceRepository = attendanceRepository;
// //         this.employeeRepository = employeeRepository;
// //         this.userRepository = userRepository;
// //     }

// //     /**
// //      * Helper method to get employee ID from user ID
// //      * This links the User account with the Employee record
// //      */
// //     private Long getEmployeeIdFromUserId(Long userId) {
// //         // First try to find employee by user ID (if user ID matches employee ID)
// //         Optional<Employee> employeeOpt = employeeRepository.findById(userId);
// //         if (employeeOpt.isPresent()) {
// //             return employeeOpt.get().getEmployeeId();
// //         }
        
// //         // Try to find by user email
// //         Optional<User> userOpt = userRepository.findById(userId);
// //         if (userOpt.isPresent()) {
// //             User user = userOpt.get();
// //             if (user.getEmail() != null) {
// //                 Optional<Employee> empByEmail = employeeRepository.findByEmail(user.getEmail());
// //                 if (empByEmail.isPresent()) {
// //                     return empByEmail.get().getEmployeeId();
// //                 }
// //             }
// //         }
        
// //         // Fallback: use userId as employeeId
// //         return userId;
// //     }

// //     // ── READ ──────────────────────────────────────────────────────────────────

// //     public List<Attendance> getAll() {
// //         return attendanceRepository.findAll();
// //     }

// //     public Attendance getById(Long id) {
// //         return attendanceRepository.findById(id)
// //                 .orElseThrow(() -> new NoSuchElementException("Attendance not found: " + id));
// //     }

// //     public List<Attendance> getByEmployeeId(Long employeeId) {
// //         return attendanceRepository.findByEmployeeId(employeeId);
// //     }

// //     public List<Attendance> getByDate(LocalDate date) {
// //         return attendanceRepository.findByDate(date);
// //     }

// //     public Attendance getTodayAttendance(Long userId) {
// //         Long employeeId = getEmployeeIdFromUserId(userId);
// //         List<Attendance> list = attendanceRepository.findByDateAndEmployeeId(LocalDate.now(), employeeId);
// //         return list.isEmpty() ? null : list.get(0);
// //     }

// //     public List<Attendance> getByDateRange(LocalDate startDate, LocalDate endDate) {
// //         return attendanceRepository.findByDateBetween(startDate, endDate);
// //     }

// //     public List<Attendance> getByEmployeeIdAndDateRange(Long userId, LocalDate startDate, LocalDate endDate) {
// //         Long employeeId = getEmployeeIdFromUserId(userId);
// //         return attendanceRepository.findByEmployeeIdAndDateBetween(employeeId, startDate, endDate);
// //     }

// //     public List<Attendance> searchByName(String name) {
// //         return attendanceRepository.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(name, name);
// //     }

// //     // ── WRITE ─────────────────────────────────────────────────────────────────

// //     public Attendance markArrival(Long userId, String photoData, Double latitude, Double longitude) {
// //         LocalDate today = LocalDate.now();
// //         Long employeeId = getEmployeeIdFromUserId(userId);
        
// //         logger.info("Marking arrival for user ID: {}, employee ID: {} on date: {}", userId, employeeId, today);

// //         // Check if already checked in today
// //         if (!attendanceRepository.findByDateAndEmployeeId(today, employeeId).isEmpty()) {
// //             throw new RuntimeException("Attendance already marked for today");
// //         }

// //         // Get employee details
// //         Optional<Employee> employeeOpt = employeeRepository.findById(employeeId);
// //         String firstName = "User";
// //         String lastName = String.valueOf(userId);
        
// //         if (employeeOpt.isPresent()) {
// //             Employee employee = employeeOpt.get();
// //             firstName = employee.getFirstName();
// //             lastName = employee.getLastName();
// //         } else {
// //             // Try to get from user
// //             Optional<User> userOpt = userRepository.findById(userId);
// //             if (userOpt.isPresent()) {
// //                 firstName = userOpt.get().getUsername();
// //             }
// //         }

// //         LocalTime now = LocalTime.now();
// //         String status = now.isAfter(LATE_THRESHOLD) ? "Late" : "Present";

// //         Attendance attendance = new Attendance();
// //         attendance.setEmployeeId(employeeId);
// //         attendance.setFirstName(firstName);
// //         attendance.setLastName(lastName);
// //         attendance.setDate(today);
// //         attendance.setTimeArrival(now.format(TIME_FMT));
// //         attendance.setArrivalPhoto(photoData != null ? photoData : "");
// //         attendance.setArrivalLatitude(latitude != null ? latitude : 0.0);
// //         attendance.setArrivalLongitude(longitude != null ? longitude : 0.0);
// //         attendance.setFaceMatchVerified(true);
// //         attendance.setLocationVerified(true);
// //         attendance.setVerificationConfidence(0.99);
// //         attendance.setVerificationTime(LocalDateTime.now());
// //         attendance.setStatus(status);

// //         Attendance saved = attendanceRepository.save(attendance);
// //         logger.info("✅ Arrival saved - ID: {}, Status: {}", saved.getId(), status);
// //         return saved;
// //     }

// //     public Attendance markDeparture(Long userId, String photoData, Double latitude, 
// //                                      Double longitude, String signatureData) {
// //         LocalDate today = LocalDate.now();
// //         Long employeeId = getEmployeeIdFromUserId(userId);
        
// //         logger.info("Marking departure for user ID: {}, employee ID: {} on date: {}", userId, employeeId, today);

// //         List<Attendance> list = attendanceRepository.findByDateAndEmployeeId(today, employeeId);
// //         if (list.isEmpty()) {
// //             throw new RuntimeException("No check-in found for today. Please check in first.");
// //         }
        
// //         Attendance attendance = list.get(0);
        
// //         if (attendance.getEndingTime() != null && !attendance.getEndingTime().isEmpty()) {
// //             throw new RuntimeException("Departure already marked for today");
// //         }

// //         LocalTime now = LocalTime.now();
        
// //         // Update status if employee leaves early
// //         if ("Present".equals(attendance.getStatus()) && now.isBefore(EARLY_LEAVE_THRESHOLD)) {
// //             attendance.setStatus("Early Leave");
// //         }

// //         attendance.setEndingTime(now.format(TIME_FMT));
// //         attendance.setDeparturePhoto(photoData);
// //         attendance.setDepartureLatitude(latitude != null ? latitude : 0.0);
// //         attendance.setDepartureLongitude(longitude != null ? longitude : 0.0);
// //         attendance.setSignatureData(signatureData);

// //         Attendance saved = attendanceRepository.save(attendance);
// //         logger.info("✅ Departure saved - ID: {}, Status: {}", saved.getId(), saved.getStatus());
// //         return saved;
// //     }

// //     // Alternative method using attendance ID
// //     public Attendance markDepartureById(Long attendanceId, String photoData, Double latitude, 
// //                                          Double longitude, String signatureData) {
// //         Attendance attendance = getById(attendanceId);
        
// //         if (attendance.getEndingTime() != null && !attendance.getEndingTime().isEmpty()) {
// //             throw new RuntimeException("Departure already marked");
// //         }
        
// //         LocalTime now = LocalTime.now();
        
// //         if ("Present".equals(attendance.getStatus()) && now.isBefore(EARLY_LEAVE_THRESHOLD)) {
// //             attendance.setStatus("Early Leave");
// //         }
        
// //         attendance.setEndingTime(now.format(TIME_FMT));
// //         attendance.setDeparturePhoto(photoData);
// //         attendance.setDepartureLatitude(latitude != null ? latitude : 0.0);
// //         attendance.setDepartureLongitude(longitude != null ? longitude : 0.0);
// //         attendance.setSignatureData(signatureData);
        
// //         return attendanceRepository.save(attendance);
// //     }

// //     public Attendance create(Attendance attendance) {
// //         if (attendance.getStatus() == null) {
// //             attendance.setStatus("Present");
// //         }
// //         if (attendance.getDate() == null) {
// //             attendance.setDate(LocalDate.now());
// //         }
// //         return attendanceRepository.save(attendance);
// //     }

// //     public Attendance update(Long id, Attendance details) {
// //         Attendance a = getById(id);
        
// //         if (details.getEmployeeId() != null) a.setEmployeeId(details.getEmployeeId());
// //         if (details.getFirstName() != null) a.setFirstName(details.getFirstName());
// //         if (details.getLastName() != null) a.setLastName(details.getLastName());
// //         if (details.getDate() != null) a.setDate(details.getDate());
// //         if (details.getTimeArrival() != null) a.setTimeArrival(details.getTimeArrival());
// //         if (details.getEndingTime() != null) a.setEndingTime(details.getEndingTime());
// //         if (details.getSignatureData() != null) a.setSignatureData(details.getSignatureData());
// //         if (details.getStatus() != null) a.setStatus(details.getStatus());
// //         if (details.getArrivalLatitude() != null) a.setArrivalLatitude(details.getArrivalLatitude());
// //         if (details.getArrivalLongitude() != null) a.setArrivalLongitude(details.getArrivalLongitude());
// //         if (details.getDepartureLatitude() != null) a.setDepartureLatitude(details.getDepartureLatitude());
// //         if (details.getDepartureLongitude() != null) a.setDepartureLongitude(details.getDepartureLongitude());

// //         return attendanceRepository.save(a);
// //     }

// //     public void delete(Long id) {
// //         if (!attendanceRepository.existsById(id)) {
// //             throw new NoSuchElementException("Attendance not found: " + id);
// //         }
// //         attendanceRepository.deleteById(id);
// //     }
// // }


// package com.Ritco_HRMS.service;

// import com.Ritco_HRMS.model.Attendance;
// import com.Ritco_HRMS.model.User;
// import com.Ritco_HRMS.repository.AttendanceRepository;
// import com.Ritco_HRMS.repository.UserRepository;
// import org.slf4j.Logger;
// import org.slf4j.LoggerFactory;
// import org.springframework.stereotype.Service;
// import org.springframework.transaction.annotation.Transactional;

// import java.time.LocalDate;
// import java.time.LocalDateTime;
// import java.time.LocalTime;
// import java.time.format.DateTimeFormatter;
// import java.util.ArrayList;
// import java.util.List;
// import java.util.NoSuchElementException;

// @Service
// @Transactional
// public class AttendanceService {

//     private static final Logger logger = LoggerFactory.getLogger(AttendanceService.class);
    
//     private static final LocalTime LATE_THRESHOLD = LocalTime.of(9, 0);
//     private static final LocalTime EARLY_LEAVE_THRESHOLD = LocalTime.of(17, 0);
//     private static final DateTimeFormatter TIME_FMT = DateTimeFormatter.ofPattern("HH:mm:ss");

//     private final AttendanceRepository attendanceRepository;
//     private final UserRepository userRepository;

//     public AttendanceService(AttendanceRepository attendanceRepository,
//                              UserRepository userRepository) {
//         this.attendanceRepository = attendanceRepository;
//         this.userRepository = userRepository;
//     }

//     // ── READ ──────────────────────────────────────────────────────────────────

//     public List<Attendance> getAll() {
//         List<Attendance> attendances = attendanceRepository.findAll();
//         return attendances != null ? attendances : new ArrayList<>();
//     }

//     public Attendance getById(Long id) {
//         return attendanceRepository.findById(id)
//                 .orElseThrow(() -> new NoSuchElementException("Attendance not found: " + id));
//     }

//     public List<Attendance> getByEmployeeId(Long employeeId) {
//         List<Attendance> attendances = attendanceRepository.findByEmployeeId(employeeId);
//         return attendances != null ? attendances : new ArrayList<>();
//     }

//     public List<Attendance> getByDate(LocalDate date) {
//         List<Attendance> attendances = attendanceRepository.findByDate(date);
//         return attendances != null ? attendances : new ArrayList<>();
//     }

//     public Attendance getTodayAttendance(Long userId) {
//         List<Attendance> list = attendanceRepository.findByDateAndEmployeeId(LocalDate.now(), userId);
//         return list.isEmpty() ? null : list.get(0);
//     }

//     // ── WRITE ─────────────────────────────────────────────────────────────────

//     public Attendance markArrival(Long userId, String photoData, Double latitude, Double longitude) {
//         LocalDate today = LocalDate.now();
//         logger.info("Marking arrival for user ID: {} on date: {}", userId, today);

//         // Check if already checked in today
//         if (!attendanceRepository.findByDateAndEmployeeId(today, userId).isEmpty()) {
//             throw new RuntimeException("Attendance already marked for today");
//         }

//         // Get user details
//         User user = userRepository.findById(userId)
//                 .orElseThrow(() -> new RuntimeException("User not found: " + userId));

//         LocalTime now = LocalTime.now();
//         String status = now.isAfter(LATE_THRESHOLD) ? "Late" : "Present";

//         Attendance attendance = new Attendance();
//         attendance.setEmployeeId(userId);
//         attendance.setFirstName(user.getUsername());
//         attendance.setLastName("");
//         attendance.setDate(today);
//         attendance.setTimeArrival(now.format(TIME_FMT));
//         attendance.setArrivalPhoto(photoData != null ? photoData : "");
//         attendance.setArrivalLatitude(latitude != null ? latitude : 0.0);
//         attendance.setArrivalLongitude(longitude != null ? longitude : 0.0);
//         attendance.setFaceMatchVerified(true);
//         attendance.setLocationVerified(true);
//         attendance.setVerificationConfidence(0.99);
//         attendance.setVerificationTime(LocalDateTime.now());
//         attendance.setStatus(status);

//         Attendance saved = attendanceRepository.save(attendance);
//         logger.info("✅ Arrival saved - ID: {}, Status: {}", saved.getId(), status);
//         return saved;
//     }

//     public Attendance markDeparture(Long userId, String photoData, Double latitude, 
//                                      Double longitude, String signatureData) {
//         LocalDate today = LocalDate.now();
//         logger.info("Marking departure for user ID: {} on date: {}", userId, today);

//         List<Attendance> list = attendanceRepository.findByDateAndEmployeeId(today, userId);
//         if (list.isEmpty()) {
//             throw new RuntimeException("No check-in found for today. Please check in first.");
//         }
        
//         Attendance attendance = list.get(0);
        
//         if (attendance.getEndingTime() != null && !attendance.getEndingTime().isEmpty()) {
//             throw new RuntimeException("Departure already marked for today");
//         }

//         LocalTime now = LocalTime.now();
        
//         // Update status if employee leaves early
//         if ("Present".equals(attendance.getStatus()) && now.isBefore(EARLY_LEAVE_THRESHOLD)) {
//             attendance.setStatus("Early Leave");
//         }

//         attendance.setEndingTime(now.format(TIME_FMT));
//         attendance.setDeparturePhoto(photoData);
//         attendance.setDepartureLatitude(latitude != null ? latitude : 0.0);
//         attendance.setDepartureLongitude(longitude != null ? longitude : 0.0);
//         attendance.setSignatureData(signatureData);

//         Attendance saved = attendanceRepository.save(attendance);
//         logger.info("✅ Departure saved - ID: {}, Status: {}", saved.getId(), saved.getStatus());
//         return saved;
//     }

//     public Attendance create(Attendance attendance) {
//         if (attendance.getStatus() == null) {
//             attendance.setStatus("Present");
//         }
//         if (attendance.getDate() == null) {
//             attendance.setDate(LocalDate.now());
//         }
//         return attendanceRepository.save(attendance);
//     }

//     public Attendance update(Long id, Attendance details) {
//         Attendance a = getById(id);
        
//         if (details.getEmployeeId() != null) a.setEmployeeId(details.getEmployeeId());
//         if (details.getFirstName() != null) a.setFirstName(details.getFirstName());
//         if (details.getLastName() != null) a.setLastName(details.getLastName());
//         if (details.getDate() != null) a.setDate(details.getDate());
//         if (details.getTimeArrival() != null) a.setTimeArrival(details.getTimeArrival());
//         if (details.getEndingTime() != null) a.setEndingTime(details.getEndingTime());
//         if (details.getSignatureData() != null) a.setSignatureData(details.getSignatureData());
//         if (details.getStatus() != null) a.setStatus(details.getStatus());
//         if (details.getArrivalLatitude() != null) a.setArrivalLatitude(details.getArrivalLatitude());
//         if (details.getArrivalLongitude() != null) a.setArrivalLongitude(details.getArrivalLongitude());
//         if (details.getDepartureLatitude() != null) a.setDepartureLatitude(details.getDepartureLatitude());
//         if (details.getDepartureLongitude() != null) a.setDepartureLongitude(details.getDepartureLongitude());

//         return attendanceRepository.save(a);
//     }

//     public void delete(Long id) {
//         if (!attendanceRepository.existsById(id)) {
//             throw new NoSuchElementException("Attendance not found: " + id);
//         }
//         attendanceRepository.deleteById(id);
//     }
// }



package com.Ritco_HRMS.service;

import com.Ritco_HRMS.model.Attendance;
import com.Ritco_HRMS.model.User;
import com.Ritco_HRMS.repository.AttendanceRepository;
import com.Ritco_HRMS.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;

@Service
@Transactional
public class AttendanceService {

    private static final Logger logger = LoggerFactory.getLogger(AttendanceService.class);
    
    private static final LocalTime LATE_THRESHOLD = LocalTime.of(9, 0);
    private static final LocalTime EARLY_LEAVE_THRESHOLD = LocalTime.of(17, 0);
    private static final DateTimeFormatter TIME_FMT = DateTimeFormatter.ofPattern("HH:mm:ss");

    private final AttendanceRepository attendanceRepository;
    private final UserRepository userRepository;

    public AttendanceService(AttendanceRepository attendanceRepository,
                             UserRepository userRepository) {
        this.attendanceRepository = attendanceRepository;
        this.userRepository = userRepository;
    }

    // ── READ ──────────────────────────────────────────────────────────────────

    public List<Attendance> getAll() {
        List<Attendance> attendances = attendanceRepository.findAll();
        return attendances != null ? attendances : new ArrayList<>();
    }

    public Attendance getById(Long id) {
        return attendanceRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Attendance not found: " + id));
    }

    public List<Attendance> getByEmployeeId(Long employeeId) {
        List<Attendance> attendances = attendanceRepository.findByEmployeeId(employeeId);
        return attendances != null ? attendances : new ArrayList<>();
    }

    public List<Attendance> getByDate(LocalDate date) {
        List<Attendance> attendances = attendanceRepository.findByDate(date);
        return attendances != null ? attendances : new ArrayList<>();
    }

    public Attendance getTodayAttendance(Long userId) {
        List<Attendance> list = attendanceRepository.findByDateAndEmployeeId(LocalDate.now(), userId);
        return list.isEmpty() ? null : list.get(0);
    }

    // ── WRITE ─────────────────────────────────────────────────────────────────

    public Attendance markArrival(Long userId, String photoData, Double latitude, Double longitude) {
        LocalDate today = LocalDate.now();
        logger.info("Marking arrival for user ID: {} on date: {}", userId, today);

        // Check if already checked in today
        if (!attendanceRepository.findByDateAndEmployeeId(today, userId).isEmpty()) {
            throw new RuntimeException("Attendance already marked for today");
        }

        // Get user details
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found: " + userId));

        // 🔥 FIX: Use the numeric employee_id_number for foreign key
        Long employeeId = user.getEmployeeIdNumber();
        if (employeeId == null) {
            // Fallback: try to parse the string employee_id
            try {
                employeeId = Long.parseLong(user.getEmployeeId());
            } catch (NumberFormatException e) {
                throw new RuntimeException("Invalid employee_id format: " + user.getEmployeeId());
            }
        }
        
        logger.info("Using numeric employee_id: {} for attendance", employeeId);

        LocalTime now = LocalTime.now();
        String status = now.isAfter(LATE_THRESHOLD) ? "Late" : "Present";

        Attendance attendance = new Attendance();
        attendance.setEmployeeId(employeeId);  // 🔥 Now using numeric value
        attendance.setFirstName(user.getUsername());
        attendance.setLastName("");
        attendance.setDate(today);
        attendance.setTimeArrival(now.format(TIME_FMT));
        attendance.setArrivalPhoto(photoData != null ? photoData : "");
        attendance.setArrivalLatitude(latitude != null ? latitude : 0.0);
        attendance.setArrivalLongitude(longitude != null ? longitude : 0.0);
        attendance.setFaceMatchVerified(true);
        attendance.setLocationVerified(true);
        attendance.setVerificationConfidence(0.99);
        attendance.setVerificationTime(LocalDateTime.now());
        attendance.setStatus(status);

        Attendance saved = attendanceRepository.save(attendance);
        logger.info("✅ Arrival saved - ID: {}, Status: {}", saved.getId(), status);
        return saved;
    }

    public Attendance markDeparture(Long userId, String photoData, Double latitude, 
                                     Double longitude, String signatureData) {
        LocalDate today = LocalDate.now();
        logger.info("Marking departure for user ID: {} on date: {}", userId, today);

        // 🔥 FIX: Get the numeric employee_id for lookup
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found: " + userId));
        
        Long employeeId = user.getEmployeeIdNumber();
        if (employeeId == null) {
            try {
                employeeId = Long.parseLong(user.getEmployeeId());
            } catch (NumberFormatException e) {
                throw new RuntimeException("Invalid employee_id format: " + user.getEmployeeId());
            }
        }

        List<Attendance> list = attendanceRepository.findByDateAndEmployeeId(today, employeeId);
        if (list.isEmpty()) {
            throw new RuntimeException("No check-in found for today. Please check in first.");
        }
        
        Attendance attendance = list.get(0);
        
        if (attendance.getEndingTime() != null && !attendance.getEndingTime().isEmpty()) {
            throw new RuntimeException("Departure already marked for today");
        }

        LocalTime now = LocalTime.now();
        
        // Update status if employee leaves early
        if ("Present".equals(attendance.getStatus()) && now.isBefore(EARLY_LEAVE_THRESHOLD)) {
            attendance.setStatus("Early Leave");
        }

        attendance.setEndingTime(now.format(TIME_FMT));
        attendance.setDeparturePhoto(photoData);
        attendance.setDepartureLatitude(latitude != null ? latitude : 0.0);
        attendance.setDepartureLongitude(longitude != null ? longitude : 0.0);
        attendance.setSignatureData(signatureData);

        Attendance saved = attendanceRepository.save(attendance);
        logger.info("✅ Departure saved - ID: {}, Status: {}", saved.getId(), saved.getStatus());
        return saved;
    }

    public Attendance create(Attendance attendance) {
        if (attendance.getStatus() == null) {
            attendance.setStatus("Present");
        }
        if (attendance.getDate() == null) {
            attendance.setDate(LocalDate.now());
        }
        return attendanceRepository.save(attendance);
    }

    public Attendance update(Long id, Attendance details) {
        Attendance a = getById(id);
        
        if (details.getEmployeeId() != null) a.setEmployeeId(details.getEmployeeId());
        if (details.getFirstName() != null) a.setFirstName(details.getFirstName());
        if (details.getLastName() != null) a.setLastName(details.getLastName());
        if (details.getDate() != null) a.setDate(details.getDate());
        if (details.getTimeArrival() != null) a.setTimeArrival(details.getTimeArrival());
        if (details.getEndingTime() != null) a.setEndingTime(details.getEndingTime());
        if (details.getSignatureData() != null) a.setSignatureData(details.getSignatureData());
        if (details.getStatus() != null) a.setStatus(details.getStatus());
        if (details.getArrivalLatitude() != null) a.setArrivalLatitude(details.getArrivalLatitude());
        if (details.getArrivalLongitude() != null) a.setArrivalLongitude(details.getArrivalLongitude());
        if (details.getDepartureLatitude() != null) a.setDepartureLatitude(details.getDepartureLatitude());
        if (details.getDepartureLongitude() != null) a.setDepartureLongitude(details.getDepartureLongitude());

        return attendanceRepository.save(a);
    }

    public void delete(Long id) {
        if (!attendanceRepository.existsById(id)) {
            throw new NoSuchElementException("Attendance not found: " + id);
        }
        attendanceRepository.deleteById(id);
    }
}