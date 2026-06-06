# Backend Updates for Loan Request Feature

## 1. Update Announcement.java Model (Add these fields)

Add these fields to the Announcement entity class:

```java
    // Loan request specific fields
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
```

Add getter and setter methods for all above fields.

## 2. Update AnnouncementRepository.java

Add these query methods:

```java
    // Loan request queries
    @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'LOAN_REQUEST' ORDER BY a.sentAt DESC")
    List<Announcement> findAllLoanRequests();
    
    @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'LOAN_REQUEST' AND a.employeeId = :employeeId ORDER BY a.sentAt DESC")
    List<Announcement> findLoanRequestsByEmployee(@Param("employeeId") Long employeeId);
    
    @Query("SELECT a FROM Announcement a WHERE a.announcementType = 'LOAN_REQUEST' AND a.loanStatus = :status ORDER BY a.sentAt DESC")
    List<Announcement> findLoanRequestsByStatus(@Param("status") String status);
    
    @Query("SELECT COUNT(a) FROM Announcement a WHERE a.announcementType = 'LOAN_REQUEST' AND a.loanStatus = 'PENDING'")
    long countPendingLoanRequests();
```

## 3. Update AnnouncementService.java

Add these methods:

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

## 4. Update AnnouncementController.java

Add these endpoints:

```java
    // Loan request endpoints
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

Now let me update the frontend code.
