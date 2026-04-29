

// package com.Ritco_HRMS.repository;

// import com.Ritco_HRMS.model.Announcement;
// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.data.jpa.repository.Modifying;
// import org.springframework.data.jpa.repository.Query;
// import org.springframework.data.repository.query.Param;
// import org.springframework.stereotype.Repository;
// import org.springframework.transaction.annotation.Transactional;

// import java.time.LocalDateTime;
// import java.util.List;

// @Repository
// public interface AnnouncementRepository extends JpaRepository<Announcement, Long> {

//     List<Announcement> findAllByOrderBySentAtDesc();

//     List<Announcement> findTop10ByOrderBySentAtDesc();

//     List<Announcement> findByIsImportantTrueOrderBySentAtDesc();

//     List<Announcement> findByAnnouncementTypeOrderBySentAtDesc(String announcementType);

//     @Query("SELECT a FROM Announcement a WHERE a.expiryDate > :date ORDER BY a.sentAt DESC")
//     List<Announcement> findByExpiryDateAfter(@Param("date") LocalDateTime date);

//     @Query("SELECT a FROM Announcement a WHERE a.targetAudience = :audience ORDER BY a.sentAt DESC")
//     List<Announcement> findByTargetAudience(@Param("audience") String audience);

//     @Query("SELECT a FROM Announcement a WHERE LOWER(a.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(a.message) LIKE LOWER(CONCAT('%', :keyword, '%'))")
//     List<Announcement> searchByTitleOrContent(@Param("keyword") String keyword);

//     @Query("SELECT a FROM Announcement a WHERE a.sentAt BETWEEN :start AND :end ORDER BY a.sentAt DESC")
//     List<Announcement> findBySentAtBetweenOrderBySentAtDesc(@Param("start") LocalDateTime start,
//                                                              @Param("end") LocalDateTime end);

//     // ── Counts ────────────────────────────────────────────────────────────────

//     @Query("SELECT COUNT(a) FROM Announcement a WHERE a.expiryDate > :date")
//     long countByExpiryDateAfter(@Param("date") LocalDateTime date);

//     @Query("SELECT COUNT(a) FROM Announcement a WHERE a.expiryDate < :date")
//     long countByExpiryDateBefore(@Param("date") LocalDateTime date);

//     @Query("SELECT COUNT(a) FROM Announcement a WHERE a.isImportant = true")
//     long countByIsImportantTrue();

//     @Query("SELECT COUNT(a) FROM Announcement a WHERE a.announcementType = :type")
//     long countByAnnouncementType(@Param("type") String type);

//     // ── Job postings ──────────────────────────────────────────────────────────

//     @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'JOB_POSTING' AND a.isActive = true " +
//            "AND (a.applicationDeadline IS NULL OR a.applicationDeadline > CURRENT_TIMESTAMP)")
//     List<Announcement> findActiveJobPostings();

//     // ── Meetings ──────────────────────────────────────────────────────────────

//     @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'MEETING' " +
//            "AND a.meetingDate > CURRENT_TIMESTAMP ORDER BY a.meetingDate ASC")
//     List<Announcement> findUpcomingMeetings();

//     // ── Messages ──────────────────────────────────────────────────────────────

//     @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'MESSAGE' " +
//            "AND a.receiverId = :userId ORDER BY a.sentAt DESC")
//     List<Announcement> findMessagesForUser(@Param("userId") Long userId);

//     @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'MESSAGE' " +
//            "AND a.sentBy = :senderId AND a.receiverId = :receiverId ORDER BY a.sentAt ASC")
//     List<Announcement> findConversation(@Param("senderId") String senderId,
//                                         @Param("receiverId") Long receiverId);

//     @Query("SELECT COUNT(a) FROM Announcement a WHERE a.announcementType = 'MESSAGE' " +
//            "AND a.receiverId = :userId AND a.isRead = false")
//     long countUnreadMessages(@Param("userId") Long userId);

//     @Modifying
//     @Transactional
//     @Query("UPDATE Announcement a SET a.isRead = true, a.readAt = CURRENT_TIMESTAMP " +
//            "WHERE a.announcementType = 'MESSAGE' AND a.receiverId = :userId AND a.isRead = false")
//     void markAllMessagesAsRead(@Param("userId") Long userId);

//     // ── Loan requests ─────────────────────────────────────────────────────────

//     @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'LOAN_REQUEST' " +
//            "AND a.employeeId = :employeeId ORDER BY a.sentAt DESC")
//     List<Announcement> findLoanRequestsByEmployee(@Param("employeeId") Long employeeId);

//     @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'LOAN_REQUEST' " +
//            "AND a.loanStatus = :status ORDER BY a.sentAt DESC")
//     List<Announcement> findLoanRequestsByStatus(@Param("status") String status);

//     @Query("SELECT COUNT(a) FROM Announcement a WHERE a.announcementType = 'LOAN_REQUEST' " +
//            "AND a.loanStatus = 'PENDING'")
//     long countPendingLoanRequests();

//     // ── Scheduling ────────────────────────────────────────────────────────────

//     @Query("SELECT a FROM Announcement a WHERE a.status = 'SCHEDULED' " +
//            "AND a.scheduledAt <= CURRENT_TIMESTAMP")
//     List<Announcement> findDueScheduledAnnouncements();
// }


package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.Announcement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AnnouncementRepository extends JpaRepository<Announcement, Long> {

    List<Announcement> findAllByOrderBySentAtDesc();

    List<Announcement> findTop10ByOrderBySentAtDesc();

    // SQL Server: use explicit JPQL query instead of derived method for boolean
    @Query("SELECT a FROM Announcement a WHERE a.isImportant = true ORDER BY a.sentAt DESC")
    List<Announcement> findByIsImportantTrueOrderBySentAtDesc();

    List<Announcement> findByAnnouncementTypeOrderBySentAtDesc(String announcementType);

    @Query("SELECT a FROM Announcement a WHERE a.expiryDate > :date ORDER BY a.sentAt DESC")
    List<Announcement> findByExpiryDateAfter(@Param("date") LocalDateTime date);

    @Query("SELECT a FROM Announcement a WHERE a.targetAudience = :audience ORDER BY a.sentAt DESC")
    List<Announcement> findByTargetAudience(@Param("audience") String audience);

    @Query("SELECT a FROM Announcement a WHERE LOWER(a.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(a.message) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Announcement> searchByTitleOrContent(@Param("keyword") String keyword);

    @Query("SELECT a FROM Announcement a WHERE a.sentAt BETWEEN :start AND :end ORDER BY a.sentAt DESC")
    List<Announcement> findBySentAtBetweenOrderBySentAtDesc(@Param("start") LocalDateTime start,
                                                             @Param("end") LocalDateTime end);

    // ── Counts ────────────────────────────────────────────────────────────────

    @Query("SELECT COUNT(a) FROM Announcement a WHERE a.expiryDate > :date")
    long countByExpiryDateAfter(@Param("date") LocalDateTime date);

    @Query("SELECT COUNT(a) FROM Announcement a WHERE a.expiryDate < :date")
    long countByExpiryDateBefore(@Param("date") LocalDateTime date);

    @Query("SELECT COUNT(a) FROM Announcement a WHERE a.isImportant = true")
    long countByIsImportantTrue();

    @Query("SELECT COUNT(a) FROM Announcement a WHERE a.announcementType = :type")
    long countByAnnouncementType(@Param("type") String type);

    // ── Job postings ──────────────────────────────────────────────────────────

    @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'JOB_POSTING'" +
           " AND a.isActive = true" +
           " AND (a.applicationDeadline IS NULL OR a.applicationDeadline > CURRENT_TIMESTAMP)")
    List<Announcement> findActiveJobPostings();

    // ── Meetings ──────────────────────────────────────────────────────────────

    @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'MEETING'" +
           " AND a.meetingDate > CURRENT_TIMESTAMP ORDER BY a.meetingDate ASC")
    List<Announcement> findUpcomingMeetings();

    // ── Messages ──────────────────────────────────────────────────────────────

    @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'MESSAGE'" +
           " AND a.receiverId = :userId ORDER BY a.sentAt DESC")
    List<Announcement> findMessagesForUser(@Param("userId") Long userId);

    @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'MESSAGE'" +
           " AND a.sentBy = :senderId AND a.receiverId = :receiverId ORDER BY a.sentAt ASC")
    List<Announcement> findConversation(@Param("senderId") String senderId,
                                        @Param("receiverId") Long receiverId);

    @Query("SELECT COUNT(a) FROM Announcement a WHERE a.announcementType = 'MESSAGE'" +
           " AND a.receiverId = :userId AND a.isRead = false")
    long countUnreadMessages(@Param("userId") Long userId);

    @Modifying
    @Transactional
    @Query("UPDATE Announcement a SET a.isRead = true, a.readAt = CURRENT_TIMESTAMP" +
           " WHERE a.announcementType = 'MESSAGE' AND a.receiverId = :userId AND a.isRead = false")
    void markAllMessagesAsRead(@Param("userId") Long userId);

    // ── Loan requests ─────────────────────────────────────────────────────────

    @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'LOAN_REQUEST'" +
           " AND a.employeeId = :employeeId ORDER BY a.sentAt DESC")
    List<Announcement> findLoanRequestsByEmployee(@Param("employeeId") Long employeeId);

    @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'LOAN_REQUEST'" +
           " AND a.loanStatus = :status ORDER BY a.sentAt DESC")
    List<Announcement> findLoanRequestsByStatus(@Param("status") String status);

    @Query("SELECT COUNT(a) FROM Announcement a WHERE a.announcementType = 'LOAN_REQUEST'" +
           " AND a.loanStatus = 'PENDING'")
    long countPendingLoanRequests();

    // ── Scheduling ────────────────────────────────────────────────────────────

    @Query("SELECT a FROM Announcement a WHERE a.status = 'SCHEDULED'" +
           " AND a.scheduledAt <= CURRENT_TIMESTAMP")
    List<Announcement> findDueScheduledAnnouncements();

    // ── Important announcements ───────────────────────────────────────────────

    @Query("SELECT a FROM Announcement a WHERE a.isImportant = true ORDER BY a.sentAt DESC")
    List<Announcement> findImportantAnnouncements();
}