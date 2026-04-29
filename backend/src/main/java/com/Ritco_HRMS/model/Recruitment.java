

package com.Ritco_HRMS.model;

import jakarta.persistence.*;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "recruitments")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Recruitment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "recruitment_id")
    private Long recruitmentId;

    // ── Linked job posting ─────────────────────────────────────────────────
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "job_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private JobPosting jobPosting;

    // ── Candidate personal info ────────────────────────────────────────────
    private String fullName;
    private String email;
    private String phone;
    private String positionApplied;

    // ── Resume / CV ────────────────────────────────────────────────────────
    private String resumePath;
    private String resumeFileName;

    @Column(columnDefinition = "TEXT")
    private String resumeText;

    @Column(columnDefinition = "TEXT")
    private String skills;

    private Integer experienceYears;
    private String education;

    // ── Pipeline stage  (1 = System, 2 = HR, 3 = Team) ────────────────────
    private Integer currentStep = 1;

    /** Applied | Pre-selected | Under Review | Approved | Rejected */
    private String status = "Applied";
    private String finalStatus;
    private String rejectionReason;

    // ── Stage 1: System pre-selection ─────────────────────────────────────
    private Double  systemMatchScore;

    @Column(columnDefinition = "TEXT")
    private String matchedSkills;

    @Column(columnDefinition = "TEXT")
    private String missingSkills;

    private Boolean systemPreSelected      = false;
    private LocalDateTime systemSelectionDate;

    @Column(columnDefinition = "TEXT")
    private String systemSelectionNotes;

    // ── Stage 2: HR review ────────────────────────────────────────────────
    private Boolean hrReviewed   = false;
    private LocalDateTime hrReviewDate;
    private String hrReviewedBy;

    @Column(columnDefinition = "TEXT")
    private String hrNotes;

    private Boolean hrSelected = false;

    // ── Stage 3: Team approval ────────────────────────────────────────────
    private Boolean teamApproved = false;
    private LocalDateTime teamApprovalDate;
    private String teamApprovedBy;

    @Column(columnDefinition = "TEXT")
    private String teamNotes;

    // ── Interview ─────────────────────────────────────────────────────────
    private LocalDate interviewDate;
    private String interviewer;

    @Column(columnDefinition = "TEXT")
    private String interviewFeedback;

    // ── Contract (generated after approval) ──────────────────────────────
    /** Path to generated PDF contract */
    private String contractPath;
    private LocalDateTime contractGeneratedAt;
    private Boolean contractEmailSent = false;

    // ── Timestamps ────────────────────────────────────────────────────────
    private LocalDate appliedDate     = LocalDate.now();
    private LocalDateTime lastUpdated = LocalDateTime.now();

    // ── Helpers ───────────────────────────────────────────────────────────
    public Long getJobId() {
        return jobPosting != null ? jobPosting.getJobId() : null;
    }

    public String getJobTitle() {
        return jobPosting != null ? jobPosting.getTitle() : positionApplied;
    }
}