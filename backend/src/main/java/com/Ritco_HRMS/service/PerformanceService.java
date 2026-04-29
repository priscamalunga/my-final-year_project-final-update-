
package com.Ritco_HRMS.service;

import com.Ritco_HRMS.model.Performance;
import com.Ritco_HRMS.model.ProjectTask;
import com.Ritco_HRMS.model.ReviewStatus;
import com.Ritco_HRMS.repository.PerformanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class PerformanceService {

    @Autowired
    private PerformanceRepository performanceRepository;

    // HR/Admin functions
    public List<Performance> getAll() {
        return performanceRepository.findAll();
    }

    public List<Performance> getRecentReviews() {
        return performanceRepository.findTop10ByOrderByReviewDateDesc();
    }

    public List<Performance> getPendingReviews() {
        return performanceRepository.findByStatus(ReviewStatus.SUBMITTED);
    }

    // Employee functions - Get my performance reviews
    public List<Performance> getMyPerformances(String employeeEmail) {
        if (employeeEmail == null || employeeEmail.isEmpty()) {
            throw new IllegalArgumentException("Employee email cannot be null or empty");
        }
        return performanceRepository.findByEmployeeEmail(employeeEmail);
    }

    // Employee functions - Update task progress
    @Transactional
    public Performance updateTaskProgress(String employeeEmail, Long performanceId, 
                                          String projectName, Integer progress, String updateText) {
        // Validate inputs
        if (employeeEmail == null || performanceId == null || projectName == null || progress == null) {
            throw new IllegalArgumentException("Required parameters cannot be null");
        }
        
        if (progress < 0 || progress > 100) {
            throw new IllegalArgumentException("Progress must be between 0 and 100");
        }

        Performance performance = performanceRepository.findById(performanceId)
                .orElseThrow(() -> new RuntimeException("Performance record not found with id: " + performanceId));
        
        // Verify this belongs to the employee
        if (!performance.getEmployeeEmail().equals(employeeEmail)) {
            throw new RuntimeException("Unauthorized to update this record");
        }

        // Find and update the specific project task
        boolean taskFound = false;
        for (ProjectTask task : performance.getProjects()) {
            if (task.getProjectName().equals(projectName)) {
                task.setProgressPercentage(progress);
                task.setUpdates(updateText);
                
                // Update status based on progress
                if (progress == 100) {
                    task.setStatus(ProjectTask.TaskStatus.COMPLETED);
                    task.setCompletedDate(LocalDate.now());
                } else if (progress > 0) {
                    task.setStatus(ProjectTask.TaskStatus.IN_PROGRESS);
                } else {
                    task.setStatus(ProjectTask.TaskStatus.PENDING);
                }
                taskFound = true;
                break;
            }
        }

        if (!taskFound) {
            throw new RuntimeException("Project task not found with name: " + projectName);
        }

        // Recalculate overall metrics
        calculatePerformanceMetrics(performance);
        
        return performanceRepository.save(performance);
    }

    // Employee functions - Submit self-assessment
    @Transactional
    public Performance submitSelfAssessment(String employeeEmail, Long performanceId, String comments) {
        if (employeeEmail == null || performanceId == null) {
            throw new IllegalArgumentException("Required parameters cannot be null");
        }

        Performance performance = performanceRepository.findById(performanceId)
                .orElseThrow(() -> new RuntimeException("Performance record not found with id: " + performanceId));
        
        if (!performance.getEmployeeEmail().equals(employeeEmail)) {
            throw new RuntimeException("Unauthorized to submit assessment for this record");
        }
        
        performance.setEmployeeComments(comments);
        performance.setStatus(ReviewStatus.SUBMITTED);
        
        return performanceRepository.save(performance);
    }

    // HR functions - Review and evaluate
    @Transactional
    public Performance evaluatePerformance(Long performanceId, String managerComments, 
                                          Integer qualityScore, Integer productivityScore,
                                          Integer teamworkScore, Integer communicationScore,
                                          String performanceLevel) {
        Performance performance = performanceRepository.findById(performanceId)
                .orElseThrow(() -> new RuntimeException("Performance record not found with id: " + performanceId));
        
        performance.setManagerComments(managerComments);
        performance.setQualityScore(qualityScore);
        performance.setProductivityScore(productivityScore);
        performance.setTeamworkScore(teamworkScore);
        performance.setCommunicationScore(communicationScore);
        performance.setPerformanceLevel(performanceLevel);
        performance.setStatus(ReviewStatus.REVIEWED);
        
        // Calculate final overall score
        performance.calculateOverallScore();
        calculatePerformanceMetrics(performance);
        
        return performanceRepository.save(performance);
    }

    // Overloaded method for backward compatibility
    @Transactional
    public Performance evaluatePerformance(Long performanceId, String managerComments, 
                                          Integer qualityScore, String performanceLevel) {
        return evaluatePerformance(performanceId, managerComments, qualityScore, null, null, null, performanceLevel);
    }

    // Helper method to calculate performance metrics
    private void calculatePerformanceMetrics(Performance performance) {
        List<ProjectTask> tasks = performance.getProjects();
        
        if (tasks == null || tasks.isEmpty()) {
            performance.setTasksCompleted(0);
            performance.setTotalTasks(0);
            performance.setOnTimeDelivery(0);
            return;
        }
        
        // Calculate tasks completed
        long completed = tasks.stream()
                .filter(t -> t.getStatus() == ProjectTask.TaskStatus.COMPLETED)
                .count();
        
        performance.setTasksCompleted((int) completed);
        performance.setTotalTasks(tasks.size());
        
        // Calculate on-time delivery percentage
        long onTimeCompleted = tasks.stream()
                .filter(t -> t.getStatus() == ProjectTask.TaskStatus.COMPLETED)
                .filter(t -> t.getCompletedDate() != null && t.getDeadline() != null)
                .filter(t -> !t.getCompletedDate().isAfter(t.getDeadline()))
                .count();
        
        double onTimePercentage = completed > 0 ? 
            (onTimeCompleted * 100.0 / completed) : 0;
        performance.setOnTimeDelivery((int) Math.round(onTimePercentage));
        
        // Calculate overall score (tasks completed + on-time delivery + quality)
        double taskScore = tasks.size() > 0 ? (completed * 100.0 / tasks.size()) : 0;
        double qualityScore = performance.getQualityScore() != null ? 
            performance.getQualityScore() : 0;
        
        double overall = (taskScore * 0.4) + (onTimePercentage * 0.3) + (qualityScore * 0.3);
        performance.setOverallScore(overall);
        
        // Set performance level if not already set
        if (performance.getPerformanceLevel() == null) {
            performance.setPerformanceLevel(performance.determinePerformanceLevel());
        }
    }

    // For dashboard cards
    public Map<String, Object> getDashboardSummary() {
        List<Performance> all = performanceRepository.findAll();
        Map<String, Object> summary = new HashMap<>();

        double avgTasksCompleted = all.stream()
                .filter(p -> p.getTotalTasks() != null && p.getTotalTasks() > 0)
                .mapToDouble(p -> (p.getTasksCompleted() * 100.0 / p.getTotalTasks()))
                .average().orElse(0);
        
        double avgDelivery = all.stream()
                .filter(p -> p.getOnTimeDelivery() != null)
                .mapToInt(Performance::getOnTimeDelivery)
                .average().orElse(0);
        
        double avgQuality = all.stream()
                .filter(p -> p.getQualityScore() != null)
                .mapToInt(Performance::getQualityScore)
                .average().orElse(0);
        
        double avgOverall = all.stream()
                .filter(p -> p.getOverallScore() != null)
                .mapToDouble(Performance::getOverallScore)
                .average().orElse(0);

        summary.put("tasksCompleted", String.format("%.0f", avgTasksCompleted) + "%");
        summary.put("onTimeDelivery", String.format("%.0f", avgDelivery) + "%");
        summary.put("qualityScore", String.format("%.0f", avgQuality) + "%");
        summary.put("overallScore", String.format("%.1f", avgOverall) + "%");
        summary.put("totalReviews", all.size());
        
        // Add status counts
        long pendingReviews = all.stream()
                .filter(p -> p.getStatus() == ReviewStatus.SUBMITTED)
                .count();
        summary.put("pendingReviews", pendingReviews);
        
        // Add department distribution
        Map<String, Long> departmentCounts = all.stream()
                .filter(p -> p.getDepartment() != null)
                .collect(Collectors.groupingBy(Performance::getDepartment, Collectors.counting()));
        summary.put("departmentCounts", departmentCounts);

        return summary;
    }

    // HR function to generate performance report
    public Map<String, Object> generatePerformanceReport(String department, LocalDate startDate, LocalDate endDate) {
        if (startDate == null || endDate == null) {
            throw new IllegalArgumentException("Start date and end date cannot be null");
        }

        List<Performance> performances = performanceRepository.findAll().stream()
                .filter(p -> department == null || department.isEmpty() || 
                            (p.getDepartment() != null && p.getDepartment().equals(department)))
                .filter(p -> p.getReviewDate() != null)
                .filter(p -> !p.getReviewDate().isBefore(startDate) && !p.getReviewDate().isAfter(endDate))
                .collect(Collectors.toList());

        Map<String, Object> report = new HashMap<>();
        
        // Department summary
        Map<String, Long> deptCount = performances.stream()
                .filter(p -> p.getDepartment() != null)
                .collect(Collectors.groupingBy(Performance::getDepartment, Collectors.counting()));
        report.put("departmentCounts", deptCount);
        
        // Performance level distribution
        Map<String, Long> levelDistribution = performances.stream()
                .filter(p -> p.getPerformanceLevel() != null)
                .collect(Collectors.groupingBy(Performance::getPerformanceLevel, Collectors.counting()));
        report.put("performanceLevels", levelDistribution);
        
        // Average scores
        double avgOverall = performances.stream()
                .filter(p -> p.getOverallScore() != null)
                .mapToDouble(Performance::getOverallScore)
                .average().orElse(0);
        report.put("averageOverallScore", String.format("%.1f", avgOverall) + "%");
        
        // Top performers (overall score >= 90)
        List<Performance> topPerformers = performances.stream()
                .filter(p -> p.getOverallScore() != null && p.getOverallScore() >= 90)
                .collect(Collectors.toList());
        report.put("topPerformers", topPerformers.size());
        
        // Bottom performers (overall score < 60)
        List<Performance> bottomPerformers = performances.stream()
                .filter(p -> p.getOverallScore() != null && p.getOverallScore() < 60)
                .collect(Collectors.toList());
        report.put("bottomPerformers", bottomPerformers.size());
        
        // Status distribution
        Map<String, Long> statusDistribution = performances.stream()
                .filter(p -> p.getStatus() != null)
                .collect(Collectors.groupingBy(
                    p -> p.getStatus().toString(), 
                    Collectors.counting()
                ));
        report.put("statusDistribution", statusDistribution);
        
        // Date range
        report.put("startDate", startDate.toString());
        report.put("endDate", endDate.toString());
        
        // Include department filter if applied
        if (department != null && !department.isEmpty()) {
            report.put("filteredDepartment", department);
        }
        
        report.put("totalReviews", performances.size());
        
        return report;
    }

    // Create a new performance review
    @Transactional
    public Performance createPerformance(Performance performance) {
        if (performance == null) {
            throw new IllegalArgumentException("Performance cannot be null");
        }
        
        // Set default values
        if (performance.getReviewDate() == null) {
            performance.setReviewDate(LocalDate.now());
        }
        if (performance.getStatus() == null) {
            performance.setStatus(ReviewStatus.PENDING);
        }
        if (performance.getProjects() == null) {
            performance.setProjects(new java.util.ArrayList<>());
        }
        
        // Calculate initial metrics
        calculatePerformanceMetrics(performance);
        
        return performanceRepository.save(performance);
    }

    // Delete a performance review
    @Transactional
    public void deletePerformance(Long id) {
        if (!performanceRepository.existsById(id)) {
            throw new RuntimeException("Performance record not found with id: " + id);
        }
        performanceRepository.deleteById(id);
    }

    // Get performance by ID
    public Performance getPerformanceById(Long id) {
        return performanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Performance record not found with id: " + id));
    }
}