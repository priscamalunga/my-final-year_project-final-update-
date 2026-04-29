

package com.Ritco_HRMS.controller;

import com.Ritco_HRMS.model.JobPosting;
import com.Ritco_HRMS.model.Recruitment;
import com.Ritco_HRMS.service.RecruitmentService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/recruitment")
@CrossOrigin(origins = {"http://localhost:5173","http://localhost:3000"},
             allowedHeaders = "*", allowCredentials = "true")
public class RecruitmentController {

    private final RecruitmentService service;

    public RecruitmentController(RecruitmentService service) { this.service = service; }

    // ── Job Postings ──────────────────────────────────────────────────────

    @GetMapping("/jobs")
    public List<JobPosting> getAllJobs() { return service.getAllJobs(); }

    @GetMapping("/jobs/open")
    public List<JobPosting> getOpenJobs() { return service.getOpenJobs(); }

    @GetMapping("/jobs/{id}")
    public ResponseEntity<JobPosting> getJob(@PathVariable Long id) {
        JobPosting j = service.getJobById(id);
        return j != null ? ResponseEntity.ok(j) : ResponseEntity.notFound().build();
    }

    @PostMapping("/jobs")
    public ResponseEntity<JobPosting> createJob(@RequestBody JobPosting job) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.createJob(job));
    }

    @PutMapping("/jobs/{id}")
    public ResponseEntity<JobPosting> updateJob(@PathVariable Long id, @RequestBody JobPosting job) {
        JobPosting updated = service.updateJob(id, job);
        return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/jobs/{id}")
    public ResponseEntity<Void> deleteJob(@PathVariable Long id) {
        service.deleteJob(id); return ResponseEntity.noContent().build();
    }

    // ── Applications ──────────────────────────────────────────────────────

    @GetMapping
    public List<Recruitment> getAll() { return service.getAllApplications(); }

    @GetMapping("/{id}")
    public ResponseEntity<Recruitment> getById(@PathVariable Long id) {
        Recruitment r = service.getApplicationById(id);
        return r != null ? ResponseEntity.ok(r) : ResponseEntity.notFound().build();
    }

    @GetMapping("/job/{jobId}")
    public List<Recruitment> getByJob(@PathVariable Long jobId) { return service.getByJob(jobId); }

    @PostMapping("/apply")
    public ResponseEntity<Recruitment> apply(
            @RequestPart("application") Recruitment recruitment,
            @RequestPart(value = "resume", required = false) MultipartFile resume) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.createApplication(recruitment, resume));
    }

    // ── Stage 1 ───────────────────────────────────────────────────────────

    @PostMapping("/{id}/system-select")
    public ResponseEntity<Recruitment> systemSelect(
            @PathVariable Long id, @RequestParam Long jobId) {
        return ResponseEntity.ok(service.runSystemPreSelection(id, jobId));
    }

    @PostMapping("/system-select-all")
    public ResponseEntity<String> systemSelectAll(@RequestParam Long jobId) {
        service.runSystemPreSelectionForAll(jobId);
        return ResponseEntity.ok("System pre-selection completed");
    }

    // ── Stage 2 ───────────────────────────────────────────────────────────

    @PutMapping("/{id}/hr-review")
    public ResponseEntity<Recruitment> hrReview(
            @PathVariable Long id,
            @RequestParam boolean selected,
            @RequestParam String notes,
            @RequestParam String reviewedBy) {
        return ResponseEntity.ok(service.hrReview(id, selected, notes, reviewedBy));
    }

    // ── Stage 3 ───────────────────────────────────────────────────────────

    @PutMapping("/{id}/team-approve")
    public ResponseEntity<Recruitment> teamApprove(
            @PathVariable Long id,
            @RequestParam boolean approved,
            @RequestParam String approvers,
            @RequestParam String notes) {
        return ResponseEntity.ok(service.teamApprove(id, approved, approvers, notes));
    }

    // ── Interview ─────────────────────────────────────────────────────────

    @PutMapping("/{id}/schedule-interview")
    public ResponseEntity<Recruitment> scheduleInterview(
            @PathVariable Long id,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate interviewDate,
            @RequestParam String interviewer) {
        return ResponseEntity.ok(service.scheduleInterview(id, interviewDate, interviewer));
    }

    @PutMapping("/{id}/interview-feedback")
    public ResponseEntity<Recruitment> feedback(
            @PathVariable Long id, @RequestParam String feedback) {
        return ResponseEntity.ok(service.addInterviewFeedback(id, feedback));
    }

    // ── Stats / Search ────────────────────────────────────────────────────

    @GetMapping("/stats")
    public Map<String, Object> getStats() { return service.getRecruitmentStats(); }

    @GetMapping("/search")
    public List<Recruitment> search(@RequestParam String q) { return service.searchApplications(q); }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteApplication(id); return ResponseEntity.noContent().build();
    }
}