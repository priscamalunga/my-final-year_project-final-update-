

// // package com.Ritco_HRMS.controller;

// // import com.Ritco_HRMS.dto.FaceVerificationRequest;
// // import com.Ritco_HRMS.dto.DepartureRequest;
// // import com.Ritco_HRMS.model.Attendance;
// // import com.Ritco_HRMS.service.AttendanceService;
// // import org.springframework.format.annotation.DateTimeFormat;
// // import org.springframework.http.ResponseEntity;
// // import org.springframework.web.bind.annotation.*;

// // import java.time.LocalDate;
// // import java.util.HashMap;
// // import java.util.List;
// // import java.util.Map;

// // @RestController
// // @RequestMapping("/api/attendance")
// // @CrossOrigin(origins = "*")   // widen for dev; lock down in prod
// // public class AttendanceController {

// //     private final AttendanceService attendanceService;

// //     public AttendanceController(AttendanceService attendanceService) {
// //         this.attendanceService = attendanceService;
// //     }

// //     // ── READ ──────────────────────────────────────────────────────────────────

// //     @GetMapping
// //     public ResponseEntity<List<Attendance>> getAll() {
// //         return ResponseEntity.ok(attendanceService.getAll());
// //     }

// //     @GetMapping("/{id}")
// //     public ResponseEntity<Attendance> getById(@PathVariable Long id) {
// //         return ResponseEntity.ok(attendanceService.getById(id));
// //     }

// //     @GetMapping("/employee/{employeeId}")
// //     public ResponseEntity<List<Attendance>> getByEmployeeId(@PathVariable Long employeeId) {
// //         return ResponseEntity.ok(attendanceService.getByEmployeeId(employeeId));
// //     }

// //     @GetMapping("/date/{date}")
// //     public ResponseEntity<List<Attendance>> getByDate(
// //             @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
// //         return ResponseEntity.ok(attendanceService.getByDate(date));
// //     }

// //     @GetMapping("/today/{employeeId}")
// //     public ResponseEntity<Map<String, Object>> getTodayAttendance(@PathVariable Long employeeId) {
// //         Attendance attendance = attendanceService.getTodayAttendance(employeeId);
// //         Map<String, Object> response = new HashMap<>();
// //         if (attendance == null) {
// //             response.put("exists", false);
// //         } else {
// //             response.put("exists", true);
// //             response.put("attendance", toMap(attendance));
// //         }
// //         return ResponseEntity.ok(response);
// //     }

// //     // ── WRITE ─────────────────────────────────────────────────────────────────

// //     @PostMapping("/mark-arrival")
// //     public ResponseEntity<Map<String, Object>> markArrival(
// //             @RequestBody FaceVerificationRequest request) {

// //         System.out.println("POST /api/attendance/mark-arrival – Employee: " + request.getEmployeeId());

// //         Attendance attendance = attendanceService.markArrival(
// //                 request.getEmployeeId(),
// //                 request.getPhotoData(),
// //                 request.getLatitude(),
// //                 request.getLongitude());

// //         Map<String, Object> response = new HashMap<>();
// //         response.put("message", "Arrival marked successfully");
// //         response.put("attendance", toMap(attendance));
// //         response.put("faceVerified", true);
// //         response.put("locationVerified", true);
// //         response.put("status", "Present");

// //         return ResponseEntity.ok(response);
// //     }

// //     @PostMapping("/{id}/mark-departure")
// //     public ResponseEntity<Map<String, Object>> markDeparture(
// //             @PathVariable Long id,
// //             @RequestBody FaceVerificationRequest request) {

// //         System.out.println("POST /api/attendance/" + id + "/mark-departure");

// //         Attendance attendance = attendanceService.markDeparture(
// //                 id,
// //                 request.getPhotoData(),
// //                 request.getLatitude(),
// //                 request.getLongitude(),
// //                 request.getSignatureData() != null ? request.getSignatureData() : request.getPhotoData());

// //         Map<String, Object> response = new HashMap<>();
// //         response.put("message", "Departure marked successfully");
// //         response.put("attendance", toMap(attendance));

// //         return ResponseEntity.ok(response);
// //     }

// //     @PostMapping
// //     public ResponseEntity<Attendance> create(@RequestBody Attendance attendance) {
// //         return ResponseEntity.ok(attendanceService.create(attendance));
// //     }

// //     @PutMapping("/{id}")
// //     public ResponseEntity<Attendance> update(@PathVariable Long id,
// //                                               @RequestBody Attendance details) {
// //         return ResponseEntity.ok(attendanceService.update(id, details));
// //     }

// //     @DeleteMapping("/{id}")
// //     public ResponseEntity<Map<String, String>> delete(@PathVariable Long id) {
// //         attendanceService.delete(id);
// //         Map<String, String> resp = new HashMap<>();
// //         resp.put("message", "Deleted successfully");
// //         return ResponseEntity.ok(resp);
// //     }

// //     // ── HELPER ────────────────────────────────────────────────────────────────
// //     // Converts the entity to a plain Map so LocalDate / LocalTime serialize
// //     // as simple strings (e.g. "2025-04-17", "09:05:32") instead of the
// //     // default Jackson array format that confuses the frontend.

// //     private Map<String, Object> toMap(Attendance a) {
// //         Map<String, Object> m = new HashMap<>();
// //         m.put("id",                    a.getId());
// //         m.put("employeeId",            a.getEmployeeId());
// //         m.put("firstName",             a.getFirstName());
// //         m.put("lastName",              a.getLastName());
// //         m.put("date",                  a.getDate() != null ? a.getDate().toString() : null);
// //         m.put("timeArrival",           a.getTimeArrival());
// //         m.put("endingTime",            a.getEndingTime());
// //         m.put("status",                a.getStatus());
// //         m.put("faceMatchVerified",     a.getFaceMatchVerified());
// //         m.put("locationVerified",      a.getLocationVerified());
// //         m.put("verificationConfidence",a.getVerificationConfidence());
// //         m.put("arrivalLatitude",       a.getArrivalLatitude());
// //         m.put("arrivalLongitude",      a.getArrivalLongitude());
// //         m.put("departureLatitude",     a.getDepartureLatitude());
// //         m.put("departureLongitude",    a.getDepartureLongitude());
// //         return m;
// //     }
// // }


// package com.Ritco_HRMS.controller;

// import com.Ritco_HRMS.dto.FaceVerificationRequest;
// import com.Ritco_HRMS.model.Attendance;
// import com.Ritco_HRMS.model.User;
// import com.Ritco_HRMS.service.AttendanceService;
// import com.Ritco_HRMS.service.UserService;
// import org.slf4j.Logger;
// import org.slf4j.LoggerFactory;
// import org.springframework.format.annotation.DateTimeFormat;
// import org.springframework.http.HttpStatus;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.core.Authentication;
// import org.springframework.security.core.context.SecurityContextHolder;
// import org.springframework.web.bind.annotation.*;

// import java.time.LocalDate;
// import java.util.HashMap;
// import java.util.List;
// import java.util.Map;

// @RestController
// @RequestMapping("/api/attendance")
// @CrossOrigin(origins = {"http://localhost:5173", "http://localhost:8081", "http://localhost:3000"})
// public class AttendanceController {

//     private static final Logger logger = LoggerFactory.getLogger(AttendanceController.class);
    
//     private final AttendanceService attendanceService;
//     private final UserService userService;

//     public AttendanceController(AttendanceService attendanceService, UserService userService) {
//         this.attendanceService = attendanceService;
//         this.userService = userService;
//     }

//     private User getCurrentUser() {
//         Authentication auth = SecurityContextHolder.getContext().getAuthentication();
//         if (auth != null && auth.getPrincipal() != null) {
//             try {
//                 com.Ritco_HRMS.security.UserPrincipal principal = 
//                     (com.Ritco_HRMS.security.UserPrincipal) auth.getPrincipal();
//                 return userService.getUserById(principal.getId());
//             } catch (Exception e) {
//                 logger.error("Error getting current user", e);
//             }
//         }
//         return null;
//     }

//     // ── READ ──────────────────────────────────────────────────────────────────

//     @GetMapping
//     public ResponseEntity<?> getAll() {
//         try {
//             List<Attendance> attendances = attendanceService.getAll();
//             return ResponseEntity.ok(Map.of("success", true, "data", attendances));
//         } catch (Exception e) {
//             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//                 .body(Map.of("success", false, "message", e.getMessage()));
//         }
//     }

//     @GetMapping("/{id}")
//     public ResponseEntity<?> getById(@PathVariable Long id) {
//         try {
//             Attendance attendance = attendanceService.getById(id);
//             return ResponseEntity.ok(Map.of("success", true, "data", attendance));
//         } catch (Exception e) {
//             return ResponseEntity.status(HttpStatus.NOT_FOUND)
//                 .body(Map.of("success", false, "message", e.getMessage()));
//         }
//     }

//     @GetMapping("/employee/{employeeId}")
//     public ResponseEntity<?> getByEmployeeId(@PathVariable Long employeeId) {
//         try {
//             List<Attendance> attendances = attendanceService.getByEmployeeId(employeeId);
//             return ResponseEntity.ok(Map.of("success", true, "data", attendances));
//         } catch (Exception e) {
//             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//                 .body(Map.of("success", false, "message", e.getMessage()));
//         }
//     }

//     @GetMapping("/date/{date}")
//     public ResponseEntity<?> getByDate(@PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
//         try {
//             List<Attendance> attendances = attendanceService.getByDate(date);
//             return ResponseEntity.ok(Map.of("success", true, "data", attendances));
//         } catch (Exception e) {
//             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//                 .body(Map.of("success", false, "message", e.getMessage()));
//         }
//     }

//     @GetMapping("/today/{employeeId}")
//     public ResponseEntity<?> getTodayAttendance(@PathVariable Long employeeId) {
//         try {
//             Attendance attendance = attendanceService.getTodayAttendance(employeeId);
//             Map<String, Object> response = new HashMap<>();
//             response.put("success", true);
//             response.put("exists", attendance != null);
//             if (attendance != null) {
//                 response.put("attendance", attendance);
//             }
//             return ResponseEntity.ok(response);
//         } catch (Exception e) {
//             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//                 .body(Map.of("success", false, "message", e.getMessage()));
//         }
//     }

//     // ── WRITE ─────────────────────────────────────────────────────────────────

//     @PostMapping("/mark-arrival")
//     public ResponseEntity<?> markArrival(@RequestBody FaceVerificationRequest request) {
//         try {
//             User currentUser = getCurrentUser();
//             if (currentUser == null) {
//                 return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
//                     .body(Map.of("success", false, "message", "User not authenticated"));
//             }
            
//             Long employeeId = request.getEmployeeId();
//             if (employeeId == null) {
//                 employeeId = currentUser.getId();
//             }
            
//             logger.info("Marking arrival for employee: {}", employeeId);
            
//             Attendance attendance = attendanceService.markArrival(
//                     employeeId,
//                     request.getPhotoData(),
//                     request.getLatitude(),
//                     request.getLongitude());
            
//             Map<String, Object> response = new HashMap<>();
//             response.put("success", true);
//             response.put("message", "Arrival marked successfully");
//             response.put("attendance", attendance);
//             response.put("faceVerified", true);
//             response.put("locationVerified", true);
//             response.put("status", attendance.getStatus());
            
//             return ResponseEntity.ok(response);
            
//         } catch (RuntimeException e) {
//             return ResponseEntity.status(HttpStatus.BAD_REQUEST)
//                 .body(Map.of("success", false, "message", e.getMessage()));
//         } catch (Exception e) {
//             logger.error("Error marking arrival", e);
//             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//                 .body(Map.of("success", false, "message", "Failed to mark arrival: " + e.getMessage()));
//         }
//     }

//     @PostMapping("/mark-departure")
//     public ResponseEntity<?> markDeparture(@RequestBody FaceVerificationRequest request) {
//         try {
//             User currentUser = getCurrentUser();
//             if (currentUser == null) {
//                 return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
//                     .body(Map.of("success", false, "message", "User not authenticated"));
//             }
            
//             Long employeeId = request.getEmployeeId();
//             if (employeeId == null) {
//                 employeeId = currentUser.getId();
//             }
            
//             logger.info("Marking departure for employee: {}", employeeId);
            
//             Attendance attendance = attendanceService.markDeparture(
//                     employeeId,
//                     request.getPhotoData(),
//                     request.getLatitude(),
//                     request.getLongitude(),
//                     request.getSignatureData());
            
//             Map<String, Object> response = new HashMap<>();
//             response.put("success", true);
//             response.put("message", "Departure marked successfully");
//             response.put("attendance", attendance);
            
//             return ResponseEntity.ok(response);
            
//         } catch (RuntimeException e) {
//             return ResponseEntity.status(HttpStatus.BAD_REQUEST)
//                 .body(Map.of("success", false, "message", e.getMessage()));
//         } catch (Exception e) {
//             logger.error("Error marking departure", e);
//             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//                 .body(Map.of("success", false, "message", "Failed to mark departure: " + e.getMessage()));
//         }
//     }

//     @PostMapping
//     public ResponseEntity<?> create(@RequestBody Attendance attendance) {
//         try {
//             Attendance saved = attendanceService.create(attendance);
//             return ResponseEntity.status(HttpStatus.CREATED)
//                 .body(Map.of("success", true, "data", saved));
//         } catch (Exception e) {
//             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//                 .body(Map.of("success", false, "message", e.getMessage()));
//         }
//     }

//     @PutMapping("/{id}")
//     public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Attendance details) {
//         try {
//             Attendance updated = attendanceService.update(id, details);
//             return ResponseEntity.ok(Map.of("success", true, "data", updated));
//         } catch (Exception e) {
//             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//                 .body(Map.of("success", false, "message", e.getMessage()));
//         }
//     }

//     @DeleteMapping("/{id}")
//     public ResponseEntity<?> delete(@PathVariable Long id) {
//         try {
//             attendanceService.delete(id);
//             return ResponseEntity.ok(Map.of("success", true, "message", "Deleted successfully"));
//         } catch (Exception e) {
//             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//                 .body(Map.of("success", false, "message", e.getMessage()));
//         }
//     }
// }



package com.Ritco_HRMS.controller;

import com.Ritco_HRMS.dto.FaceVerificationRequest;
import com.Ritco_HRMS.model.Attendance;
import com.Ritco_HRMS.model.User;
import com.Ritco_HRMS.service.AttendanceService;
import com.Ritco_HRMS.service.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:8081", "http://localhost:3000"})
public class AttendanceController {

    private static final Logger logger = LoggerFactory.getLogger(AttendanceController.class);
    
    private final AttendanceService attendanceService;
    private final UserService userService;

    public AttendanceController(AttendanceService attendanceService, UserService userService) {
        this.attendanceService = attendanceService;
        this.userService = userService;
    }

    private User getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.getPrincipal() != null) {
            try {
                com.Ritco_HRMS.security.UserPrincipal principal = 
                    (com.Ritco_HRMS.security.UserPrincipal) auth.getPrincipal();
                return userService.getUserById(principal.getId());
            } catch (Exception e) {
                logger.error("Error getting current user", e);
            }
        }
        return null;
    }

    // ── READ ──────────────────────────────────────────────────────────────────

    @GetMapping
    public ResponseEntity<List<Attendance>> getAll() {
        try {
            return ResponseEntity.ok(attendanceService.getAll());
        } catch (Exception e) {
            logger.error("Error getting all attendance", e);
            return ResponseEntity.ok(new ArrayList<>());
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<Attendance> getById(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(attendanceService.getById(id));
        } catch (Exception e) {
            logger.error("Error getting attendance by id", e);
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<Attendance>> getByEmployeeId(@PathVariable Long employeeId) {
        try {
            List<Attendance> attendances = attendanceService.getByEmployeeId(employeeId);
            return ResponseEntity.ok(attendances != null ? attendances : new ArrayList<>());
        } catch (Exception e) {
            logger.error("Error getting attendance by employee", e);
            return ResponseEntity.ok(new ArrayList<>());
        }
    }

    @GetMapping("/date/{date}")
    public ResponseEntity<List<Attendance>> getByDate(@PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        try {
            List<Attendance> attendances = attendanceService.getByDate(date);
            return ResponseEntity.ok(attendances != null ? attendances : new ArrayList<>());
        } catch (Exception e) {
            logger.error("Error getting attendance by date", e);
            return ResponseEntity.ok(new ArrayList<>());
        }
    }

    @GetMapping("/today/{employeeId}")
    public ResponseEntity<Map<String, Object>> getTodayAttendance(@PathVariable Long employeeId) {
        try {
            Attendance attendance = attendanceService.getTodayAttendance(employeeId);
            Map<String, Object> response = new HashMap<>();
            response.put("exists", attendance != null);
            if (attendance != null) {
                response.put("attendance", attendance);
            }
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            logger.error("Error getting today's attendance", e);
            return ResponseEntity.ok(Map.of("exists", false));
        }
    }

    // ── WRITE ─────────────────────────────────────────────────────────────────

    @PostMapping("/mark-arrival")
    public ResponseEntity<Map<String, Object>> markArrival(@RequestBody FaceVerificationRequest request) {
        try {
            User currentUser = getCurrentUser();
            if (currentUser == null) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("success", false, "message", "User not authenticated"));
            }
            
            Long userId = currentUser.getId();
            logger.info("Marking arrival for user ID: {}", userId);
            
            Attendance attendance = attendanceService.markArrival(
                    userId,
                    request.getPhotoData(),
                    request.getLatitude(),
                    request.getLongitude());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Arrival marked successfully");
            response.put("attendance", attendance);
            response.put("faceVerified", true);
            response.put("locationVerified", true);
            response.put("status", attendance.getStatus());
            
            return ResponseEntity.ok(response);
            
        } catch (RuntimeException e) {
            logger.error("Error marking arrival: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("success", false, "message", e.getMessage()));
        } catch (Exception e) {
            logger.error("Unexpected error marking arrival", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("success", false, "message", "Failed to mark arrival: " + e.getMessage()));
        }
    }

    @PostMapping("/mark-departure")
    public ResponseEntity<Map<String, Object>> markDeparture(@RequestBody FaceVerificationRequest request) {
        try {
            User currentUser = getCurrentUser();
            if (currentUser == null) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("success", false, "message", "User not authenticated"));
            }
            
            Long userId = currentUser.getId();
            logger.info("Marking departure for user ID: {}", userId);
            
            Attendance attendance = attendanceService.markDeparture(
                    userId,
                    request.getPhotoData(),
                    request.getLatitude(),
                    request.getLongitude(),
                    request.getSignatureData());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Departure marked successfully");
            response.put("attendance", attendance);
            
            return ResponseEntity.ok(response);
            
        } catch (RuntimeException e) {
            logger.error("Error marking departure: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("success", false, "message", e.getMessage()));
        } catch (Exception e) {
            logger.error("Unexpected error marking departure", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("success", false, "message", "Failed to mark departure: " + e.getMessage()));
        }
    }
}