package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.Announcementtarget;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Repository
public interface AnnouncementTargetRepository extends JpaRepository<Announcementtarget, Long> {

    List<Announcementtarget> findByAnnouncementId(Long announcementId);

    @Modifying
    @Transactional
    @Query("DELETE FROM Announcementtarget t WHERE t.announcementId = :announcementId")
    void deleteByAnnouncementId(@Param("announcementId") Long announcementId);
}