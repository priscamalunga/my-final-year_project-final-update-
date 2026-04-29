

package com.Ritco_HRMS.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "job_postings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class JobPosting {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long jobId;

    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    /** Comma-separated required skills, e.g. "Java,SQL,Communication" */
    @Column(columnDefinition = "TEXT")
    private String requiredSkills;

    private Integer minExperienceYears;
    private String requiredEducation;
    private String department;
    private String branch;
    private LocalDate deadline;

    /** Open | Closed | Draft */
    private String status = "Open";

    private LocalDateTime createdAt = LocalDateTime.now();
    private String createdBy;
}