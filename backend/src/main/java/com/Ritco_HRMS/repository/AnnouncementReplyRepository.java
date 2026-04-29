package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.AnnouncementReply;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AnnouncementReplyRepository extends JpaRepository<AnnouncementReply, Long> {

    List<AnnouncementReply> findByAnnouncementIdOrderBySentAtAsc(Long announcementId);

    List<AnnouncementReply> findBySenderIdOrderBySentAtDesc(String senderId);

    @Query("SELECT r FROM AnnouncementReply r WHERE r.announcementId = :annId AND r.senderId = :senderId ORDER BY r.sentAt ASC")
    List<AnnouncementReply> findConversation(@Param("annId") Long announcementId, @Param("senderId") String senderId);

    @Query("SELECT COUNT(r) FROM AnnouncementReply r WHERE r.announcementId = :annId AND r.isRead = false AND r.senderId != :excludeSenderId")
    long countUnreadReplies(@Param("annId") Long announcementId, @Param("excludeSenderId") String excludeSenderId);

    @Modifying
    @Transactional
    @Query("UPDATE AnnouncementReply r SET r.isRead = true, r.readAt = :now WHERE r.announcementId = :annId AND r.senderId != :readerId AND r.isRead = false")
    void markRepliesAsRead(@Param("annId") Long announcementId, @Param("readerId") String readerId, @Param("now") LocalDateTime now);

    @Query("SELECT COUNT(r) FROM AnnouncementReply r WHERE r.senderId = :senderId AND r.isFromHr = true AND r.isRead = false")
    long countUnreadHrReplies(@Param("senderId") String senderId);
}