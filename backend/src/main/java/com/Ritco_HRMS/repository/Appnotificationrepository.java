package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.Appnotification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Repository
public interface Appnotificationrepository extends JpaRepository<Appnotification, Long> {

    /**
     * Returns Optional so AnnouncementService can call .isPresent()
     * to avoid duplicate in-app notifications.
     */
    Optional<Appnotification> findByUserIdAndAnnouncementId(Long userId, Long announcementId);

    @Modifying
    @Transactional
    @Query("DELETE FROM Appnotification n WHERE n.announcementId = :announcementId")
    void deleteByAnnouncementId(@Param("announcementId") Long announcementId);
}