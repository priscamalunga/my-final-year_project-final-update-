package com.Ritco_HRMS.model;

import jakarta.persistence.*;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "certificates")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Certificate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long certificateId;

    /**
     * Type: Employment Certificate | Leave Certificate |
     *       Appointment Letter | Contract | Promotion Letter
     */
    private String type;

    // ── Linked to an employee (existing staff) ────────────────────────────
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "employee_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Employee employee;

    // ── Linked to a recruitment (newly hired) ─────────────────────────────
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "recruitment_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Recruitment recruitment;

    // ── Recipient (denormalised for display without joins) ─────────────────
    private String recipientName;
    private String recipientEmail;
    private String position;
    private String department;
    private String branch;

    // ── Document details ──────────────────────────────────────────────────
    private String referenceNumber;    // e.g. CERT-2026-0042
    private LocalDate issueDate        = LocalDate.now();
    private LocalDate validUntil;

    /** Generated | Pending | Sent */
    private String status = "Pending";

    private String filePath;           // path to generated PDF
    private LocalDateTime generatedAt;
    private Boolean emailSent = false;
    private LocalDateTime emailSentAt;

    /** Extra free-text included in the body of the certificate */
    @Column(columnDefinition = "TEXT")
    private String additionalNotes;

    private String generatedBy;        // HR user who triggered generation
    private LocalDateTime createdAt    = LocalDateTime.now();
}