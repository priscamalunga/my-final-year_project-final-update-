


package com.Ritco_HRMS.service;

import com.Ritco_HRMS.model.Certificate;
import com.Ritco_HRMS.model.JobPosting;
import com.Ritco_HRMS.model.Recruitment;
import com.Ritco_HRMS.repository.JobPostingRepository;
import com.Ritco_HRMS.repository.RecruitmentRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;

@Service
public class RecruitmentService {

    private static final Logger log = LoggerFactory.getLogger(RecruitmentService.class);

    private final RecruitmentRepository  recruitmentRepository;
    private final JobPostingRepository   jobPostingRepository;
    private final EmailService           emailService;
    private final CertificateService     certificateService;
    private final String UPLOAD_DIR = "uploads/resumes/";

    public RecruitmentService(RecruitmentRepository recruitmentRepository,
                              JobPostingRepository jobPostingRepository,
                              EmailService emailService,
                              CertificateService certificateService) {
        this.recruitmentRepository = recruitmentRepository;
        this.jobPostingRepository  = jobPostingRepository;
        this.emailService          = emailService;
        this.certificateService    = certificateService;
    }

    // ── Job Postings ──────────────────────────────────────────────────────

    public List<JobPosting> getAllJobs()                    { return jobPostingRepository.findAll(); }
    public List<JobPosting> getOpenJobs()                  { return jobPostingRepository.findByStatus("Open"); }
    public JobPosting getJobById(Long id)                  { return jobPostingRepository.findById(id).orElse(null); }

    @Transactional
    public JobPosting createJob(JobPosting job) {
        job.setCreatedAt(LocalDateTime.now());
        job.setStatus("Open");
        return jobPostingRepository.save(job);
    }

    @Transactional
    public JobPosting updateJob(Long id, JobPosting details) {
        return jobPostingRepository.findById(id).map(j -> {
            j.setTitle(details.getTitle());
            j.setDescription(details.getDescription());
            j.setRequiredSkills(details.getRequiredSkills());
            j.setMinExperienceYears(details.getMinExperienceYears());
            j.setRequiredEducation(details.getRequiredEducation());
            j.setDepartment(details.getDepartment());
            j.setBranch(details.getBranch());
            j.setDeadline(details.getDeadline());
            j.setStatus(details.getStatus());
            return jobPostingRepository.save(j);
        }).orElse(null);
    }

    @Transactional
    public void deleteJob(Long id) { jobPostingRepository.deleteById(id); }

    // ── Applications ──────────────────────────────────────────────────────

    public List<Recruitment> getAllApplications()          { return recruitmentRepository.findAll(); }
    public List<Recruitment> getByJob(Long jobId)          { return recruitmentRepository.findByJobPostingJobId(jobId); }
    public Recruitment getApplicationById(Long id)         { return recruitmentRepository.findById(id).orElse(null); }
    public List<Recruitment> searchApplications(String kw) { return recruitmentRepository.searchApplications(kw); }

    @Transactional
    public Recruitment createApplication(Recruitment recruitment, MultipartFile resume) {
        if (resume != null && !resume.isEmpty()) {
            String path = saveFile(resume);
            recruitment.setResumePath(path);
            recruitment.setResumeFileName(resume.getOriginalFilename());
            // NB: PDF text extraction (PDFTextExtractorService) can be wired here
        }
        recruitment.setAppliedDate(LocalDate.now());
        recruitment.setCurrentStep(1);
        recruitment.setStatus("Applied");
        recruitment.setLastUpdated(LocalDateTime.now());
        return recruitmentRepository.save(recruitment);
    }

    // ── Stage 1: System pre-selection ────────────────────────────────────

    @Transactional
    public Recruitment runSystemPreSelection(Long applicationId, Long jobId) {
        Recruitment candidate = getApplicationById(applicationId);
        JobPosting  job       = jobPostingRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found: " + jobId));

        Set<String> candidateSkills = parseSkills(candidate.getSkills());
        Set<String> requiredSkills  = parseSkills(job.getRequiredSkills());

        Set<String> matched = new HashSet<>(candidateSkills);
        matched.retainAll(requiredSkills);

        Set<String> missing = new HashSet<>(requiredSkills);
        missing.removeAll(candidateSkills);

        // Simple scoring: skill overlap + experience bonus
        double skillScore = requiredSkills.isEmpty() ? 100
                : ((double) matched.size() / requiredSkills.size()) * 80;
        int expBonus = 0;
        if (job.getMinExperienceYears() != null && candidate.getExperienceYears() != null
                && candidate.getExperienceYears() >= job.getMinExperienceYears()) {
            expBonus = 20;
        }
        double score = Math.min(100, skillScore + expBonus);

        boolean selected = score >= 60;

        candidate.setSystemMatchScore(score);
        candidate.setMatchedSkills(String.join(", ", matched));
        candidate.setMissingSkills(String.join(", ", missing));
        candidate.setSystemPreSelected(selected);
        candidate.setSystemSelectionDate(LocalDateTime.now());
        candidate.setSystemSelectionNotes(selected
                ? String.format("Score %.0f%% – qualifies for HR review", score)
                : String.format("Score %.0f%% – below 60%% threshold", score));

        if (selected) {
            candidate.setCurrentStep(2);
            candidate.setStatus("Pre-selected");
        } else {
            candidate.setStatus("Not Qualified");
        }
        candidate.setLastUpdated(LocalDateTime.now());
        return recruitmentRepository.save(candidate);
    }

    @Transactional
    public void runSystemPreSelectionForAll(Long jobId) {
        recruitmentRepository.findByCurrentStep(1)
                .forEach(c -> runSystemPreSelection(c.getRecruitmentId(), jobId));
    }

    // ── Stage 2: HR review ────────────────────────────────────────────────

    @Transactional
    public Recruitment hrReview(Long id, boolean selected, String notes, String reviewedBy) {
        Recruitment candidate = getApplicationById(id);
        candidate.setHrReviewed(true);
        candidate.setHrReviewDate(LocalDateTime.now());
        candidate.setHrReviewedBy(reviewedBy);
        candidate.setHrNotes(notes);
        candidate.setHrSelected(selected);

        if (selected) {
            candidate.setCurrentStep(3);
            candidate.setStatus("Under Review");
        } else {
            candidate.setFinalStatus("Rejected");
            candidate.setStatus("Rejected");
            candidate.setRejectionReason("Rejected by HR: " + notes);
            sendRejectionEmail(candidate);
        }
        candidate.setLastUpdated(LocalDateTime.now());
        return recruitmentRepository.save(candidate);
    }

    // ── Stage 3: Team approval ────────────────────────────────────────────

    @Transactional
    public Recruitment teamApprove(Long id, boolean approved, String approvers, String notes) {
        Recruitment candidate = getApplicationById(id);
        candidate.setTeamApproved(approved);
        candidate.setTeamApprovalDate(LocalDateTime.now());
        candidate.setTeamApprovedBy(approvers);
        candidate.setTeamNotes(notes);

        if (approved) {
            candidate.setFinalStatus("Approved");
            candidate.setStatus("Approved");
            // Auto-generate appointment letter + send email
            try {
                certificateService.generateFromRecruitment(candidate.getRecruitmentId(), approvers);
            } catch (Exception e) {
                log.warn("Auto-cert generation failed for {}: {}", id, e.getMessage());
            }
            sendApprovalEmail(candidate);
        } else {
            candidate.setFinalStatus("Rejected");
            candidate.setStatus("Rejected");
            candidate.setRejectionReason("Rejected by team: " + notes);
            sendRejectionEmail(candidate);
        }
        candidate.setLastUpdated(LocalDateTime.now());
        return recruitmentRepository.save(candidate);
    }

    // ── Interview ─────────────────────────────────────────────────────────

    @Transactional
    public Recruitment scheduleInterview(Long id, LocalDate interviewDate, String interviewer) {
        Recruitment c = getApplicationById(id);
        c.setInterviewDate(interviewDate);
        c.setInterviewer(interviewer);
        c.setLastUpdated(LocalDateTime.now());
        return recruitmentRepository.save(c);
    }

    @Transactional
    public Recruitment addInterviewFeedback(Long id, String feedback) {
        Recruitment c = getApplicationById(id);
        c.setInterviewFeedback(feedback);
        c.setLastUpdated(LocalDateTime.now());
        return recruitmentRepository.save(c);
    }

    // ── Stats ─────────────────────────────────────────────────────────────

    public Map<String, Object> getRecruitmentStats() {
        Map<String, Object> s = new LinkedHashMap<>();
        s.put("totalApplications",  recruitmentRepository.count());
        s.put("openJobs",           jobPostingRepository.findByStatus("Open").size());
        s.put("step1SystemReview",  recruitmentRepository.countByCurrentStep(1));
        s.put("step2HRReview",      recruitmentRepository.countByCurrentStep(2));
        s.put("step3TeamApproval",  recruitmentRepository.countByCurrentStep(3));
        s.put("approved",           recruitmentRepository.countByFinalStatus("Approved"));
        s.put("rejected",           recruitmentRepository.countByFinalStatus("Rejected"));
        s.put("systemPreSelected",  recruitmentRepository.countBySystemPreSelectedTrue());
        return s;
    }

    // ── Delete ────────────────────────────────────────────────────────────

    @Transactional
    public void deleteApplication(Long id) { recruitmentRepository.deleteById(id); }

    // ── Private helpers ───────────────────────────────────────────────────

    private Set<String> parseSkills(String raw) {
        if (raw == null || raw.isBlank()) return new HashSet<>();
        Set<String> set = new HashSet<>();
        for (String s : raw.split(",")) set.add(s.trim().toLowerCase());
        return set;
    }

    private String saveFile(MultipartFile file) {
        try {
            Path dir = Paths.get(UPLOAD_DIR);
            if (!Files.exists(dir)) Files.createDirectories(dir);
            String name = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Files.copy(file.getInputStream(), dir.resolve(name));
            return dir.resolve(name).toString();
        } catch (IOException e) {
            throw new RuntimeException("Failed to save file: " + e.getMessage());
        }
    }

    private void sendApprovalEmail(Recruitment r) {
        try {
            emailService.sendEmail(r.getEmail(),
                "Congratulations – You have been hired at Ritco",
                String.format("""
                    Dear %s,

                    We are pleased to inform you that you have successfully completed our hiring process
                    and have been approved for the position of %s at Ritco.

                    Our HR team will contact you shortly with your onboarding details.
                    Your Appointment Letter has been generated and will be shared with you.

                    Welcome to the Ritco family!

                    Best regards,
                    Ritco HR Team
                    """, r.getFullName(), r.getPositionApplied()));
        } catch (Exception e) {
            log.warn("Approval email failed for {}: {}", r.getEmail(), e.getMessage());
        }
    }

    private void sendRejectionEmail(Recruitment r) {
        try {
            emailService.sendEmail(r.getEmail(),
                "Application Update – Ritco",
                String.format("""
                    Dear %s,

                    Thank you for applying for the position of %s at Ritco.

                    After careful consideration, we regret to inform you that your application
                    has not been successful at this time.

                    We appreciate your interest and encourage you to apply for future openings.

                    Best regards,
                    Ritco HR Team
                    """, r.getFullName(), r.getPositionApplied()));
        } catch (Exception e) {
            log.warn("Rejection email failed for {}: {}", r.getEmail(), e.getMessage());
        }
    }
}