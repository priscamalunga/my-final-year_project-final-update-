package com.Ritco_HRMS.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "notifications")
public class Notification {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "user_id", nullable = false)
    private Long userId;
    
    @Column(name = "announcement_id", nullable = false)
    private Long announcementId;
    
    @Column(name = "is_read")
    private boolean isRead = false;
    
    @Column(name = "read_at")
    private LocalDateTime readAt;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
    
    @Column(name = "delivered_via_email")
    private boolean deliveredViaEmail = false;
    
    @Column(name = "delivered_via_sms")
    private boolean deliveredViaSms = false;
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    
    public Long getAnnouncementId() { return announcementId; }
    public void setAnnouncementId(Long announcementId) { this.announcementId = announcementId; }
    
    public boolean isRead() { return isRead; }
    public void setRead(boolean read) { isRead = read; }
    
    public LocalDateTime getReadAt() { return readAt; }
    public void setReadAt(LocalDateTime readAt) { this.readAt = readAt; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public boolean isDeliveredViaEmail() { return deliveredViaEmail; }
    public void setDeliveredViaEmail(boolean deliveredViaEmail) { this.deliveredViaEmail = deliveredViaEmail; }
    
    public boolean isDeliveredViaSms() { return deliveredViaSms; }
    public void setDeliveredViaSms(boolean deliveredViaSms) { this.deliveredViaSms = deliveredViaSms; }
}