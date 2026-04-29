
// src/main/java/com/Ritco_HRMS/controller/PerformanceController.java
package com.Ritco_HRMS.controller;

import com.Ritco_HRMS.model.Performance;
import com.Ritco_HRMS.service.PerformanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/performance")
@CrossOrigin(origins = "http://localhost:5173")
public class PerformanceController {

    @Autowired
    private PerformanceService performanceService;

    // HR/Admin endpoints
    @GetMapping
    public List<Performance> getAll() {
        return performanceService.getAll();
    }

    @GetMapping("/recent")
    public List<Performance> getRecent() {
        return performanceService.getRecentReviews();
    }

    @GetMapping("/pending")
    public List<Performance> getPendingReviews() {
        return performanceService.getPendingReviews();
    }

    @GetMapping("/dashboard")
    public Map<String, Object> getDashboard() {
        return performanceService.getDashboardSummary();
    }

    @PostMapping("/{id}/evaluate")
    public ResponseEntity<Performance> evaluatePerformance(
            @PathVariable Long id,
            @RequestParam String managerComments,
            @RequestParam Integer qualityScore,
            @RequestParam String performanceLevel) {
        Performance evaluated = performanceService.evaluatePerformance(
            id, managerComments, qualityScore, performanceLevel);
        return ResponseEntity.ok(evaluated);
    }

    @GetMapping("/report")
    public Map<String, Object> generateReport(
            @RequestParam(required = false) String department,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        return performanceService.generatePerformanceReport(department, startDate, endDate);
    }

    // Employee endpoints (these would typically be secured with authentication)
    @GetMapping("/employee/{email}")
    public List<Performance> getEmployeePerformances(@PathVariable String email) {
        return performanceService.getMyPerformances(email);
    }

    @PutMapping("/{id}/task/update")
    public ResponseEntity<Performance> updateTaskProgress(
            @PathVariable Long id,
            @RequestParam String employeeEmail,
            @RequestParam String projectName,
            @RequestParam Integer progress,
            @RequestParam(required = false) String updateText) {
        Performance updated = performanceService.updateTaskProgress(
            employeeEmail, id, projectName, progress, updateText);
        return ResponseEntity.ok(updated);
    }

    @PostMapping("/{id}/submit")
    public ResponseEntity<Performance> submitSelfAssessment(
            @PathVariable Long id,
            @RequestParam String employeeEmail,
            @RequestParam String comments) {
        Performance submitted = performanceService.submitSelfAssessment(
            employeeEmail, id, comments);
        return ResponseEntity.ok(submitted);
    }
}