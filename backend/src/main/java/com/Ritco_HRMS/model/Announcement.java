package com.Ritco_HRMS.model;

import com.fasterxml.jackson.annotation.JsonSetter;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "announcements")
public class Announcement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "announcement_id")
    private Long announcementId;

    @Column(name = "title")
    private String title;

    @Column(name = "message", columnDefinition = "TEXT")
    private String message;

    @Column(name = "content", columnDefinition = "TEXT")
    private String content;

    @Column(name = "sent_by")
    private String sentBy;

    @Column(name = "sent_at")
    private LocalDateTime sentAt = LocalDateTime.now();

    @Column(name = "audience")
    private String audience;

    @Column(name = "target_audience")
    private String targetAudience;

    @Column(name = "priority")
    private String priority;

    @Column(name = "expiry_date")
    private LocalDateTime expiryDate;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "is_important", columnDefinition = "TINYINT(1) DEFAULT 0")
    private boolean isImportant = false;

    @Column(name = "has_attachment")
    private boolean hasAttachment = false;

    @Column(name = "attachment_name")
    private String attachmentName;

    @Column(name = "announcement_type")
    private String announcementType = "GENERAL";

    @Column(name = "receiver_id")
    private Long receiverId;

    @Column(name = "is_read")
    private boolean isRead = false;

    @Column(name = "read_at")
    private LocalDateTime readAt;

    // Job posting fields
    @Column(name = "job_position")
    private String jobPosition;

    @Column(name = "job_department")
    private String jobDepartment;

    @Column(name = "job_location")
    private String jobLocation;

    @Column(name = "job_type")
    private String jobType;

    @Column(name = "experience_required")
    private String experienceRequired;

    @Column(name = "qualifications")
    private String qualifications;

    @Column(name = "responsibilities")
    private String responsibilities;

    @Column(name = "salary_range")
    private String salaryRange;

    @Column(name = "application_deadline")
    private LocalDateTime applicationDeadline;

    @Column(name = "is_active", columnDefinition = "TINYINT(1) DEFAULT 1")
    private boolean isActive = true;

    @Column(name = "positions_available")
    private Integer positionsAvailable;

    // Meeting fields
    @Column(name = "meeting_date")
    private LocalDateTime meetingDate;

    @Column(name = "meeting_duration")
    private Integer meetingDuration;

    @Column(name = "meeting_link")
    private String meetingLink;

    @Column(name = "meeting_location")
    private String meetingLocation;

    @Column(name = "meeting_type")
    private String meetingType;

    @Column(name = "requires_registration")
    private boolean requiresRegistration = false;

    @Column(name = "max_participants")
    private Integer maxParticipants;

    @Column(name = "current_participants")
    private Integer currentParticipants = 0;

    // Loan request fields
    @Column(name = "loan_amount")
    private Double loanAmount;

    @Column(name = "loan_duration")
    private Integer loanDuration;

    @Column(name = "loan_interest_rate")
    private Double loanInterestRate;

    @Column(name = "loan_status")
    private String loanStatus;

    @Column(name = "loan_reason", columnDefinition = "TEXT")
    private String loanReason;

    @Column(name = "loan_approval_notes", columnDefinition = "TEXT")
    private String loanApprovalNotes;

    @Column(name = "employee_id")
    private Long employeeId;

    @Column(name = "employee_name")
    private String employeeName;

    @Column(name = "approved_by")
    private Long approvedBy;

    @Column(name = "approved_at")
    private LocalDateTime approvedAt;

    // Metadata
    @Column(name = "created_by")
    private Long createdBy;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Column(name = "tags")
    private String tags;

    @Column(name = "file_path")
    private String filePath;

    @Column(name = "file_size")
    private Long fileSize;

    // Scheduling fields
    @Column(name = "scheduled_at")
    private LocalDateTime scheduledAt;

    @Column(name = "status")
    private String status = "SENT";

    // ==================== CONSTRUCTORS ====================
    
    public Announcement() {
    }

    // ==================== GETTERS AND SETTERS ====================
    
    public Long getAnnouncementId() {
        return announcementId;
    }

    public void setAnnouncementId(Long announcementId) {
        this.announcementId = announcementId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getContent() {
        return content != null ? content : message;
    }

    public void setContent(String content) {
        this.content = content;
        if (this.message == null) {
            this.message = content;
        }
    }

    public String getSentBy() {
        return sentBy;
    }

    public void setSentBy(String sentBy) {
        this.sentBy = sentBy;
    }

    public LocalDateTime getSentAt() {
        return sentAt;
    }

    public void setSentAt(LocalDateTime sentAt) {
        this.sentAt = sentAt;
    }

    public String getAudience() {
        return audience;
    }

    public void setAudience(String audience) {
        this.audience = audience;
    }

    public String getTargetAudience() {
        return targetAudience != null ? targetAudience : audience;
    }

    public void setTargetAudience(String targetAudience) {
        this.targetAudience = targetAudience;
        if (this.audience == null) {
            this.audience = targetAudience;
        }
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public LocalDateTime getExpiryDate() {
        return expiryDate;
    }

    public void setExpiryDate(LocalDateTime expiryDate) {
        this.expiryDate = expiryDate;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    // Null-safe setter for isImportant
    @JsonSetter
    public void setImportant(Boolean important) {
        this.isImportant = important != null ? important : false;
    }

    public void setImportant(boolean important) {
        this.isImportant = important;
    }

    public boolean isImportant() {
        return isImportant;
    }
    
    public Boolean getIsImportant() {
        return isImportant;
    }

    public boolean isHasAttachment() {
        return hasAttachment;
    }

    public void setHasAttachment(boolean hasAttachment) {
        this.hasAttachment = hasAttachment;
    }

    public String getAttachmentName() {
        return attachmentName;
    }

    public void setAttachmentName(String attachmentName) {
        this.attachmentName = attachmentName;
    }

    public String getAnnouncementType() {
        return announcementType;
    }

    public void setAnnouncementType(String announcementType) {
        this.announcementType = announcementType;
    }

    public Long getReceiverId() {
        return receiverId;
    }

    public void setReceiverId(Long receiverId) {
        this.receiverId = receiverId;
    }

    public boolean isRead() {
        return isRead;
    }

    public void setRead(boolean read) {
        isRead = read;
    }

    public LocalDateTime getReadAt() {
        return readAt;
    }

    public void setReadAt(LocalDateTime readAt) {
        this.readAt = readAt;
    }

    public String getJobPosition() {
        return jobPosition;
    }

    public void setJobPosition(String jobPosition) {
        this.jobPosition = jobPosition;
    }

    public String getJobDepartment() {
        return jobDepartment;
    }

    public void setJobDepartment(String jobDepartment) {
        this.jobDepartment = jobDepartment;
    }

    public String getJobLocation() {
        return jobLocation;
    }

    public void setJobLocation(String jobLocation) {
        this.jobLocation = jobLocation;
    }

    public String getJobType() {
        return jobType;
    }

    public void setJobType(String jobType) {
        this.jobType = jobType;
    }

    public String getExperienceRequired() {
        return experienceRequired;
    }

    public void setExperienceRequired(String experienceRequired) {
        this.experienceRequired = experienceRequired;
    }

    public String getQualifications() {
        return qualifications;
    }

    public void setQualifications(String qualifications) {
        this.qualifications = qualifications;
    }

    public String getResponsibilities() {
        return responsibilities;
    }

    public void setResponsibilities(String responsibilities) {
        this.responsibilities = responsibilities;
    }

    public String getSalaryRange() {
        return salaryRange;
    }

    public void setSalaryRange(String salaryRange) {
        this.salaryRange = salaryRange;
    }

    public LocalDateTime getApplicationDeadline() {
        return applicationDeadline;
    }

    public void setApplicationDeadline(LocalDateTime applicationDeadline) {
        this.applicationDeadline = applicationDeadline;
    }

    // Null-safe setter for isActive
    @JsonSetter
    public void setActive(Boolean active) {
        this.isActive = active != null ? active : true;
    }

    public void setActive(boolean active) {
        this.isActive = active;
    }

    public boolean isActive() {
        return isActive;
    }
    
    public Boolean getIsActive() {
        return isActive;
    }

    public Integer getPositionsAvailable() {
        return positionsAvailable;
    }

    public void setPositionsAvailable(Integer positionsAvailable) {
        this.positionsAvailable = positionsAvailable;
    }

    public LocalDateTime getMeetingDate() {
        return meetingDate;
    }

    public void setMeetingDate(LocalDateTime meetingDate) {
        this.meetingDate = meetingDate;
    }

    public Integer getMeetingDuration() {
        return meetingDuration;
    }

    public void setMeetingDuration(Integer meetingDuration) {
        this.meetingDuration = meetingDuration;
    }

    public String getMeetingLink() {
        return meetingLink;
    }

    public void setMeetingLink(String meetingLink) {
        this.meetingLink = meetingLink;
    }

    public String getMeetingLocation() {
        return meetingLocation;
    }

    public void setMeetingLocation(String meetingLocation) {
        this.meetingLocation = meetingLocation;
    }

    public String getMeetingType() {
        return meetingType;
    }

    public void setMeetingType(String meetingType) {
        this.meetingType = meetingType;
    }

    // Null-safe setter for requiresRegistration
    @JsonSetter
    public void setRequiresRegistration(Boolean requiresRegistration) {
        this.requiresRegistration = requiresRegistration != null ? requiresRegistration : false;
    }

    public void setRequiresRegistration(boolean requiresRegistration) {
        this.requiresRegistration = requiresRegistration;
    }

    public boolean isRequiresRegistration() {
        return requiresRegistration;
    }

    public Integer getMaxParticipants() {
        return maxParticipants;
    }

    public void setMaxParticipants(Integer maxParticipants) {
        this.maxParticipants = maxParticipants;
    }

    public Integer getCurrentParticipants() {
        return currentParticipants;
    }

    public void setCurrentParticipants(Integer currentParticipants) {
        this.currentParticipants = currentParticipants;
    }

    public Double getLoanAmount() {
        return loanAmount;
    }

    public void setLoanAmount(Double loanAmount) {
        this.loanAmount = loanAmount;
    }

    public Integer getLoanDuration() {
        return loanDuration;
    }

    public void setLoanDuration(Integer loanDuration) {
        this.loanDuration = loanDuration;
    }

    public Double getLoanInterestRate() {
        return loanInterestRate;
    }

    public void setLoanInterestRate(Double loanInterestRate) {
        this.loanInterestRate = loanInterestRate;
    }

    public String getLoanStatus() {
        return loanStatus;
    }

    public void setLoanStatus(String loanStatus) {
        this.loanStatus = loanStatus;
    }

    public String getLoanReason() {
        return loanReason;
    }

    public void setLoanReason(String loanReason) {
        this.loanReason = loanReason;
    }

    public String getLoanApprovalNotes() {
        return loanApprovalNotes;
    }

    public void setLoanApprovalNotes(String loanApprovalNotes) {
        this.loanApprovalNotes = loanApprovalNotes;
    }

    public Long getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Long employeeId) {
        this.employeeId = employeeId;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public void setEmployeeName(String employeeName) {
        this.employeeName = employeeName;
    }

    public Long getApprovedBy() {
        return approvedBy;
    }

    public void setApprovedBy(Long approvedBy) {
        this.approvedBy = approvedBy;
    }

    public LocalDateTime getApprovedAt() {
        return approvedAt;
    }

    public void setApprovedAt(LocalDateTime approvedAt) {
        this.approvedAt = approvedAt;
    }

    public Long getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(Long createdBy) {
        this.createdBy = createdBy;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public String getTags() {
        return tags;
    }

    public void setTags(String tags) {
        this.tags = tags;
    }

    public String getFilePath() {
        return filePath;
    }

    public void setFilePath(String filePath) {
        this.filePath = filePath;
    }

    public Long getFileSize() {
        return fileSize;
    }

    public void setFileSize(Long fileSize) {
        this.fileSize = fileSize;
    }

    public LocalDateTime getScheduledAt() {
        return scheduledAt;
    }

    public void setScheduledAt(LocalDateTime scheduledAt) {
        this.scheduledAt = scheduledAt;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    // ==================== HELPER METHODS ====================

    public boolean isJobPosting() {
        return "JOB_POSTING".equalsIgnoreCase(announcementType);
    }

    public boolean isMeeting() {
        return "MEETING".equalsIgnoreCase(announcementType);
    }

    public boolean isMessage() {
        return "MESSAGE".equalsIgnoreCase(announcementType);
    }

    public boolean isLoanRequest() {
        return "LOAN_REQUEST".equalsIgnoreCase(announcementType);
    }

    public boolean isExpired() {
        return expiryDate != null && expiryDate.isBefore(LocalDateTime.now());
    }

    public boolean isUpcomingMeeting() {
        return isMeeting() && meetingDate != null && meetingDate.isAfter(LocalDateTime.now());
    }

    public boolean isDeadlinePassed() {
        return isJobPosting() && applicationDeadline != null && applicationDeadline.isBefore(LocalDateTime.now());
    }

    public boolean hasAvailableSlots() {
        return isMeeting() && requiresRegistration &&
               maxParticipants != null && currentParticipants != null &&
               currentParticipants < maxParticipants;
    }

    public void incrementParticipants() {
        currentParticipants = (currentParticipants == null) ? 1 : currentParticipants + 1;
    }

    @Override
    public String toString() {
        return "Announcement{" +
                "announcementId=" + announcementId +
                ", title='" + title + '\'' +
                ", announcementType='" + announcementType + '\'' +
                ", status='" + status + '\'' +
                '}';
    }
}