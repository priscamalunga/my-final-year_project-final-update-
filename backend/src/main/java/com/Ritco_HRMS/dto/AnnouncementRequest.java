package com.Ritco_HRMS.dto;


import java.time.LocalDateTime;

public class AnnouncementRequest {
    private String title;
    private String message;
    private String content;
    private String sentBy;
    private String audience;
    private String targetAudience;
    private String priority;
    private LocalDateTime expiryDate;
    private Boolean isImportant;
    private Boolean isActive;
    private String announcementType;
    private Long receiverId;
    
    // Job posting fields
    private String jobPosition;
    private String jobDepartment;
    private String jobLocation;
    private String jobType;
    private String experienceRequired;
    private String qualifications;
    private String responsibilities;
    private String salaryRange;
    private LocalDateTime applicationDeadline;
    private Integer positionsAvailable;
    
    // Meeting fields
    private LocalDateTime meetingDate;
    private Integer meetingDuration;
    private String meetingLink;
    private String meetingLocation;
    private String meetingType;
    private Boolean requiresRegistration;
    private Integer maxParticipants;
    
    // Loan fields
    private Double loanAmount;
    private Integer loanDuration;
    private Double loanInterestRate;
    private String loanReason;
    private Long employeeId;
    private String employeeName;
    
    // Getters and Setters for all fields
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    
    public String getSentBy() { return sentBy; }
    public void setSentBy(String sentBy) { this.sentBy = sentBy; }
    
    public String getAudience() { return audience; }
    public void setAudience(String audience) { this.audience = audience; }
    
    public String getTargetAudience() { return targetAudience; }
    public void setTargetAudience(String targetAudience) { this.targetAudience = targetAudience; }
    
    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }
    
    public LocalDateTime getExpiryDate() { return expiryDate; }
    public void setExpiryDate(LocalDateTime expiryDate) { this.expiryDate = expiryDate; }
    
    public Boolean getIsImportant() { return isImportant; }
    public void setIsImportant(Boolean isImportant) { this.isImportant = isImportant; }
    
    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    
    public String getAnnouncementType() { return announcementType; }
    public void setAnnouncementType(String announcementType) { this.announcementType = announcementType; }
    
    public Long getReceiverId() { return receiverId; }
    public void setReceiverId(Long receiverId) { this.receiverId = receiverId; }
    
    public String getJobPosition() { return jobPosition; }
    public void setJobPosition(String jobPosition) { this.jobPosition = jobPosition; }
    
    public String getJobDepartment() { return jobDepartment; }
    public void setJobDepartment(String jobDepartment) { this.jobDepartment = jobDepartment; }
    
    public String getJobLocation() { return jobLocation; }
    public void setJobLocation(String jobLocation) { this.jobLocation = jobLocation; }
    
    public String getJobType() { return jobType; }
    public void setJobType(String jobType) { this.jobType = jobType; }
    
    public String getExperienceRequired() { return experienceRequired; }
    public void setExperienceRequired(String experienceRequired) { this.experienceRequired = experienceRequired; }
    
    public String getQualifications() { return qualifications; }
    public void setQualifications(String qualifications) { this.qualifications = qualifications; }
    
    public String getResponsibilities() { return responsibilities; }
    public void setResponsibilities(String responsibilities) { this.responsibilities = responsibilities; }
    
    public String getSalaryRange() { return salaryRange; }
    public void setSalaryRange(String salaryRange) { this.salaryRange = salaryRange; }
    
    public LocalDateTime getApplicationDeadline() { return applicationDeadline; }
    public void setApplicationDeadline(LocalDateTime applicationDeadline) { this.applicationDeadline = applicationDeadline; }
    
    public Integer getPositionsAvailable() { return positionsAvailable; }
    public void setPositionsAvailable(Integer positionsAvailable) { this.positionsAvailable = positionsAvailable; }
    
    public LocalDateTime getMeetingDate() { return meetingDate; }
    public void setMeetingDate(LocalDateTime meetingDate) { this.meetingDate = meetingDate; }
    
    public Integer getMeetingDuration() { return meetingDuration; }
    public void setMeetingDuration(Integer meetingDuration) { this.meetingDuration = meetingDuration; }
    
    public String getMeetingLink() { return meetingLink; }
    public void setMeetingLink(String meetingLink) { this.meetingLink = meetingLink; }
    
    public String getMeetingLocation() { return meetingLocation; }
    public void setMeetingLocation(String meetingLocation) { this.meetingLocation = meetingLocation; }
    
    public String getMeetingType() { return meetingType; }
    public void setMeetingType(String meetingType) { this.meetingType = meetingType; }
    
    public Boolean getRequiresRegistration() { return requiresRegistration; }
    public void setRequiresRegistration(Boolean requiresRegistration) { this.requiresRegistration = requiresRegistration; }
    
    public Integer getMaxParticipants() { return maxParticipants; }
    public void setMaxParticipants(Integer maxParticipants) { this.maxParticipants = maxParticipants; }
    
    public Double getLoanAmount() { return loanAmount; }
    public void setLoanAmount(Double loanAmount) { this.loanAmount = loanAmount; }
    
    public Integer getLoanDuration() { return loanDuration; }
    public void setLoanDuration(Integer loanDuration) { this.loanDuration = loanDuration; }
    
    public Double getLoanInterestRate() { return loanInterestRate; }
    public void setLoanInterestRate(Double loanInterestRate) { this.loanInterestRate = loanInterestRate; }
    
    public String getLoanReason() { return loanReason; }
    public void setLoanReason(String loanReason) { this.loanReason = loanReason; }
    
    public Long getEmployeeId() { return employeeId; }
    public void setEmployeeId(Long employeeId) { this.employeeId = employeeId; }
    
    public String getEmployeeName() { return employeeName; }
    public void setEmployeeName(String employeeName) { this.employeeName = employeeName; }
} 
    
