// package com.Ritco_HRMS.repository;

// import com.Ritco_HRMS.model.Attendance;
// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.data.jpa.repository.Query;
// import org.springframework.stereotype.Repository;

// import java.time.LocalDate;
// import java.util.List;

// @Repository
// public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

//     List<Attendance> findByDate(LocalDate date);
    
//     List<Attendance> findByEmployeeId(Long employeeId);
    
//     List<Attendance> findByDateAndEmployeeId(LocalDate date, Long employeeId);
    
//     List<Attendance> findByDateBetween(LocalDate startDate, LocalDate endDate);

//     List<Attendance> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(
//             String firstName, String lastName
//     );
    
//     @Query("SELECT a FROM Attendance a WHERE a.employeeId IN :employeeIds")
//     List<Attendance> findByEmployeeIds(List<Long> employeeIds);
// }


//    List<Attendance> findByEmployeeIdAndDateBetween(Long employeeId, LocalDate from, LocalDate to);
 
//     /**
//      * Returns all attendance records between two dates (inclusive) — used for HR reporting.
//      */
//     List<Attendance> findByDateBetween(LocalDate from, LocalDate to);
// }


// src/main/java/com/Ritco_HRMS/repository/AttendanceRepository.java
// ─────────────────────────────────────────────────────────────────────────────
// INSTRUCTIONS: Keep your existing file exactly as-is.
// Add ONLY the one line marked ← ADD THIS at the bottom.
// Do NOT add findByDateBetween again — it already exists in your file.
// ─────────────────────────────────────────────────────────────────────────────

package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    // ── Your existing methods — DO NOT CHANGE ────────────────────────────────
    List<Attendance> findByDate(LocalDate date);

    List<Attendance> findByEmployeeId(Long employeeId);

    List<Attendance> findByDateAndEmployeeId(LocalDate date, Long employeeId);

    List<Attendance> findByDateBetween(LocalDate startDate, LocalDate endDate);

    List<Attendance> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(
            String firstName, String lastName
    );

    @Query("SELECT a FROM Attendance a WHERE a.employeeId IN :employeeIds")
    List<Attendance> findByEmployeeIds(List<Long> employeeIds);

    // ── ADD THIS ONE NEW METHOD ───────────────────────────────────────────────
    List<Attendance> findByEmployeeIdAndDateBetween(Long employeeId, LocalDate startDate, LocalDate endDate);
}