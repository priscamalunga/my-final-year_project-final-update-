

package com.Ritco_HRMS.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "performances")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Performance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "employee_id")
    private Long employeeId;

    @Column(name = "employee_name")
    private String employeeName;

    @Column(name = "employee_email")
    private String employeeEmail;

    @Column(name = "department")
    private String department;

    @Column(name = "review_date")
    private LocalDate reviewDate;

    @Column(name = "quality_score")
    private Integer qualityScore;

    @Column(name = "productivity_score")
    private Integer productivityScore;

    @Column(name = "teamwork_score")
    private Integer teamworkScore;

    @Column(name = "communication_score")
    private Integer communicationScore;

    @Column(name = "overall_score")
    private Double overallScore;

    @Column(name = "performance_level")
    private String performanceLevel;

    @Column(name = "tasks_completed")
    private Integer tasksCompleted;

    @Column(name = "total_tasks")
    private Integer totalTasks;

    @Column(name = "on_time_delivery")
    private Integer onTimeDelivery;

    @Column(name = "manager_comments", columnDefinition = "TEXT")
    private String managerComments;

    @Column(name = "employee_comments", columnDefinition = "TEXT")
    private String employeeComments;

    @Enumerated(EnumType.STRING)
    @Column(name = "status")
    private ReviewStatus status;

    @ElementCollection
    @CollectionTable(name = "performance_projects", joinColumns = @JoinColumn(name = "performance_id"))
    private List<ProjectTask> projects = new ArrayList<>();

    // ==================== HELPER METHODS ====================

    /**
     * Calculate overall score based on individual scores
     */
    public void calculateOverallScore() {
        int total = 0;
        int count = 0;
        
        if (qualityScore != null) {
            total += qualityScore;
            count++;
        }
        if (productivityScore != null) {
            total += productivityScore;
            count++;
        }
        if (teamworkScore != null) {
            total += teamworkScore;
            count++;
        }
        if (communicationScore != null) {
            total += communicationScore;
            count++;
        }
        
        if (count > 0) {
            this.overallScore = (double) total / count;
        }
    }

    /**
     * Determine performance level based on overall score
     */
    public String determinePerformanceLevel() {
        if (overallScore == null) {
            return "Not Rated";
        }
        
        if (overallScore >= 4.5) {
            return "Excellent";
        } else if (overallScore >= 3.5) {
            return "Good";
        } else if (overallScore >= 2.5) {
            return "Satisfactory";
        } else if (overallScore >= 1.5) {
            return "Needs Improvement";
        } else {
            return "Unsatisfactory";
        }
    }

    /**
     * Calculate task completion rate
     */
    public double getTaskCompletionRate() {
        if (totalTasks == null || totalTasks == 0) {
            return 0.0;
        }
        return (double) (tasksCompleted != null ? tasksCompleted : 0) / totalTasks;
    }

    /**
     * Calculate on-time delivery rate
     */
    public double getOnTimeDeliveryRate() {
        if (totalTasks == null || totalTasks == 0) {
            return 0.0;
        }
        return (double) (onTimeDelivery != null ? onTimeDelivery : 0) / totalTasks;
    }

    /**
     * Add a project task
     */
    public void addProject(ProjectTask task) {
        if (projects == null) {
            projects = new ArrayList<>();
        }
        projects.add(task);
        updateTaskCounts();
    }

    /**
     * Update task counts based on projects list
     */
    public void updateTaskCounts() {
        if (projects != null) {
            this.totalTasks = projects.size();
            this.tasksCompleted = (int) projects.stream()
                    .filter(t -> t.getStatus() == ProjectTask.TaskStatus.COMPLETED)
                    .count();
            this.onTimeDelivery = (int) projects.stream()
                    .filter(t -> t.isCompleted() && !t.isOverdue())
                    .count();
        }
    }

    @Override
    public String toString() {
        return "Performance{" +
                "id=" + id +
                ", employeeName='" + employeeName + '\'' +
                ", department='" + department + '\'' +
                ", reviewDate=" + reviewDate +
                ", overallScore=" + overallScore +
                ", performanceLevel='" + performanceLevel + '\'' +
                ", status=" + status +
                '}';
    }
}