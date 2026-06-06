# Quick Copy-Paste Backend Code for Loan Requests

## 1. Add to Announcement.java Model (after `fileSize` field)

```java
    // ==================== LOAN REQUEST FIELDS ====================
    
    @Column(name = "loan_amount")
    private BigDecimal loanAmount;  // Amount requested
    
    @Column(name = "loan_duration")
    private Integer loanDuration;  // Duration in months
    
    @Column(name = "loan_interest_rate")
    private BigDecimal loanInterestRate;  // Interest rate percentage
    
    @Column(name = "loan_status")
    private String loanStatus = "PENDING";  // PENDING, APPROVED, REJECTED
    
    @Column(name = "loan_approval_notes")
    private String loanApprovalNotes;  // Notes from HR
    
    @Column(name = "employee_id")
    private Long employeeId;  // Employee requesting the loan
    
    @Column(name = "employee_name")
    private String employeeName;  // Employee full name
    
    @Column(name = "loan_reason")
    private String loanReason;  // Reason for loan request
    
    @Column(name = "approved_by")
    private Long approvedBy;  // HR user who approved/rejected
    
    @Column(name = "approved_at")
    private LocalDateTime approvedAt;  // Approval timestamp

    // ==================== LOAN REQUEST GETTERS & SETTERS ====================
    
    public BigDecimal getLoanAmount() { return loanAmount; }
    public void setLoanAmount(BigDecimal loanAmount) { this.loanAmount = loanAmount; }

    public Integer getLoanDuration() { return loanDuration; }
    public void setLoanDuration(Integer loanDuration) { this.loanDuration = loanDuration; }

    public BigDecimal getLoanInterestRate() { return loanInterestRate; }
    public void setLoanInterestRate(BigDecimal loanInterestRate) { this.loanInterestRate = loanInterestRate; }

    public String getLoanStatus() { return loanStatus; }
    public void setLoanStatus(String loanStatus) { this.loanStatus = loanStatus; }

    public String getLoanApprovalNotes() { return loanApprovalNotes; }
    public void setLoanApprovalNotes(String loanApprovalNotes) { this.loanApprovalNotes = loanApprovalNotes; }

    public Long getEmployeeId() { return employeeId; }
    public void setEmployeeId(Long employeeId) { this.employeeId = employeeId; }

    public String getEmployeeName() { return employeeName; }
    public void setEmployeeName(String employeeName) { this.employeeName = employeeName; }

    public String getLoanReason() { return loanReason; }
    public void setLoanReason(String loanReason) { this.loanReason = loanReason; }

    public Long getApprovedBy() { return approvedBy; }
    public void setApprovedBy(Long approvedBy) { this.approvedBy = approvedBy; }

    public LocalDateTime getApprovedAt() { return approvedAt; }
    public void setApprovedAt(LocalDateTime approvedAt) { this.approvedAt = approvedAt; }

    /**
     * Check if announcement is a loan request
     */
    public boolean isLoanRequest() {
        return "LOAN_REQUEST".equalsIgnoreCase(loanStatus);
    }
```

---

## 2. Add to AnnouncementRepository.java (before closing brace)

```java
    // ==================== LOAN REQUEST QUERIES ====================
    
    @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'LOAN_REQUEST' ORDER BY a.sentAt DESC")
    List<Announcement> findAllLoanRequests();
    
    @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'LOAN_REQUEST' AND a.employeeId = :employeeId ORDER BY a.sentAt DESC")
    List<Announcement> findLoanRequestsByEmployee(@Param("employeeId") Long employeeId);
    
    @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'LOAN_REQUEST' AND a.loanStatus = :status ORDER BY a.sentAt DESC")
    List<Announcement> findLoanRequestsByStatus(@Param("status") String status);
    
    @Query("SELECT COUNT(a) FROM Announcement a WHERE a.announcementType = 'LOAN_REQUEST' AND a.loanStatus = 'PENDING'")
    long countPendingLoanRequests();
```

---

## 3. Add to AnnouncementService.java (inside class, before closing brace)

```java
    // ==================== LOAN REQUEST METHODS ====================

    public List<Announcement> getAllLoanRequests() {
        return announcementRepository.findAllLoanRequests();
    }

    public List<Announcement> getLoanRequestsByEmployee(Long employeeId) {
        return announcementRepository.findLoanRequestsByEmployee(employeeId);
    }

    public List<Announcement> getLoanRequestsByStatus(String status) {
        return announcementRepository.findLoanRequestsByStatus(status);
    }

    public long getPendingLoanRequestsCount() {
        return announcementRepository.countPendingLoanRequests();
    }

    @Transactional
    public Announcement createLoanRequest(Announcement loanRequest) {
        loanRequest.setAnnouncementType("LOAN_REQUEST");
        loanRequest.setLoanStatus("PENDING");
        loanRequest.setSentAt(LocalDateTime.now());
        loanRequest.setCreatedAt(LocalDateTime.now());
        loanRequest.setUpdatedAt(LocalDateTime.now());
        
        // Set title if not provided
        if (loanRequest.getTitle() == null) {
            loanRequest.setTitle("Loan Request: Rwf " + loanRequest.getLoanAmount());
        }
        
        return announcementRepository.save(loanRequest);
    }

    @Transactional
    public Announcement approveLoanRequest(Long id, String approvalNotes, Long approvedBy) {
        Announcement loanRequest = getAnnouncementById(id);
        if (loanRequest != null && "LOAN_REQUEST".equals(loanRequest.getAnnouncementType())) {
            loanRequest.setLoanStatus("APPROVED");
            loanRequest.setLoanApprovalNotes(approvalNotes);
            loanRequest.setApprovedBy(approvedBy);
            loanRequest.setApprovedAt(LocalDateTime.now());
            loanRequest.setUpdatedAt(LocalDateTime.now());
            return announcementRepository.save(loanRequest);
        }
        return null;
    }

    @Transactional
    public Announcement rejectLoanRequest(Long id, String rejectionNotes, Long rejectedBy) {
        Announcement loanRequest = getAnnouncementById(id);
        if (loanRequest != null && "LOAN_REQUEST".equals(loanRequest.getAnnouncementType())) {
            loanRequest.setLoanStatus("REJECTED");
            loanRequest.setLoanApprovalNotes(rejectionNotes);
            loanRequest.setApprovedBy(rejectedBy);
            loanRequest.setApprovedAt(LocalDateTime.now());
            loanRequest.setUpdatedAt(LocalDateTime.now());
            return announcementRepository.save(loanRequest);
        }
        return null;
    }
```

---

## 4. Add to AnnouncementController.java (inside class, before closing brace)

```java
    // ==================== LOAN REQUEST ENDPOINTS ====================

    @GetMapping("/loans")
    public List<Announcement> getAllLoanRequests() {
        return announcementService.getAllLoanRequests();
    }

    @GetMapping("/loans/employee/{employeeId}")
    public List<Announcement> getLoanRequestsByEmployee(@PathVariable Long employeeId) {
        return announcementService.getLoanRequestsByEmployee(employeeId);
    }

    @GetMapping("/loans/status/{status}")
    public List<Announcement> getLoanRequestsByStatus(@PathVariable String status) {
        return announcementService.getLoanRequestsByStatus(status);
    }

    @GetMapping("/loans/pending/count")
    public ResponseEntity<Map<String, Long>> getPendingCount() {
        long count = announcementService.getPendingLoanRequestsCount();
        return ResponseEntity.ok(Map.of("count", count));
    }

    @PostMapping("/loans")
    public ResponseEntity<Announcement> createLoanRequest(@RequestBody Announcement loanRequest) {
        Announcement created = announcementService.createLoanRequest(loanRequest);
        return ResponseEntity.ok(created);
    }

    @PutMapping("/loans/{id}/approve")
    public ResponseEntity<Announcement> approveLoanRequest(
            @PathVariable Long id,
            @RequestBody Map<String, Object> request) {
        String notes = (String) request.get("approvalNotes");
        Long approvedBy = ((Number) request.get("approvedBy")).longValue();
        Announcement approved = announcementService.approveLoanRequest(id, notes, approvedBy);
        return approved != null ? ResponseEntity.ok(approved) : ResponseEntity.notFound().build();
    }

    @PutMapping("/loans/{id}/reject")
    public ResponseEntity<Announcement> rejectLoanRequest(
            @PathVariable Long id,
            @RequestBody Map<String, Object> request) {
        String notes = (String) request.get("rejectionNotes");
        Long rejectedBy = ((Number) request.get("rejectedBy")).longValue();
        Announcement rejected = announcementService.rejectLoanRequest(id, notes, rejectedBy);
        return rejected != null ? ResponseEntity.ok(rejected) : ResponseEntity.notFound().build();
    }
```

---

## SQL Migration Script (Run on your database)

```sql
-- Add loan request columns to announcements table
ALTER TABLE announcements ADD COLUMN loan_amount DECIMAL(15,2);
ALTER TABLE announcements ADD COLUMN loan_duration INT;
ALTER TABLE announcements ADD COLUMN loan_interest_rate DECIMAL(5,2);
ALTER TABLE announcements ADD COLUMN loan_status VARCHAR(20) DEFAULT 'PENDING';
ALTER TABLE announcements ADD COLUMN loan_approval_notes LONGTEXT;
ALTER TABLE announcements ADD COLUMN employee_id BIGINT;
ALTER TABLE announcements ADD COLUMN employee_name VARCHAR(255);
ALTER TABLE announcements ADD COLUMN loan_reason LONGTEXT;
ALTER TABLE announcements ADD COLUMN approved_by BIGINT;
ALTER TABLE announcements ADD COLUMN approved_at TIMESTAMP;

-- Create indexes for better performance
CREATE INDEX idx_announcement_type_status ON announcements(announcement_type, loan_status);
CREATE INDEX idx_loan_employee ON announcements(employee_id);
CREATE INDEX idx_loan_status ON announcements(loan_status);

-- If you're using H2 (for testing), use this instead:
-- ALTER TABLE announcements ADD COLUMN loan_amount DECIMAL(15,2);
-- ALTER TABLE announcements ADD COLUMN loan_duration INT;
-- ALTER TABLE announcements ADD COLUMN loan_interest_rate DECIMAL(5,2);
-- ALTER TABLE announcements ADD COLUMN loan_status VARCHAR(20) DEFAULT 'PENDING';
-- ALTER TABLE announcements ADD COLUMN loan_approval_notes VARCHAR(4000);
-- ALTER TABLE announcements ADD COLUMN employee_id BIGINT;
-- ALTER TABLE announcements ADD COLUMN employee_name VARCHAR(255);
-- ALTER TABLE announcements ADD COLUMN loan_reason VARCHAR(4000);
-- ALTER TABLE announcements ADD COLUMN approved_by BIGINT;
-- ALTER TABLE announcements ADD COLUMN approved_at TIMESTAMP;
```

---

## Import Statements (Add to Announcement.java if not present)

```java
import java.math.BigDecimal;
import java.time.LocalDateTime;
```

---

## Summary of Changes

| File | Changes |
|------|---------|
| **Announcement.java** | Added 10 new loan-related fields + 20 getter/setter methods |
| **AnnouncementRepository.java** | Added 4 loan-specific query methods |
| **AnnouncementService.java** | Added 7 loan-specific business logic methods |
| **AnnouncementController.java** | Added 7 REST API endpoints for loan operations |
| **Database** | Added 9 new columns to `announcements` table |

---

## Total New Code Size

- **Annotation Model**: ~100 lines
- **Repository**: ~20 lines  
- **Service**: ~80 lines
- **Controller**: ~60 lines
- **Total**: ~260 lines of Java code

---

## Next Step

1. Copy-paste the code sections above into your respective Java files
2. Run the SQL migration script to update your database
3. Restart your Spring Boot application
4. Frontend is already ready - test the feature!

Good luck! 🚀
