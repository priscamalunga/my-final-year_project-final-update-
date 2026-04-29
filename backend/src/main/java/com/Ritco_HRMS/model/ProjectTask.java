

// package com.Ritco_HRMS.model;

// import lombok.AllArgsConstructor;
// import lombok.Data;
// import lombok.NoArgsConstructor;
// import jakarta.persistence.*;
// import java.time.LocalDate;

// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Embeddable
// public class ProjectTask {
    
//     private String projectName;
//     private String taskName;
//     private String description;
//     private LocalDate deadline;
//     private LocalDate completedDate;
    
//     @Enumerated(EnumType.STRING)
//     private TaskStatus status;
    
//     private Integer priority; // 1-5
//     private String assignedTo;
//     private Integer progressPercentage; // 0-100
//     private String updates; // Latest progress updates

//     // ==================== ENUM ====================
    
//     public enum TaskStatus {
//         PENDING, IN_PROGRESS, COMPLETED, CANCELLED
//     }

//     // ==================== HELPER METHODS ====================

//     public boolean isCompleted() {
//         return TaskStatus.COMPLETED.equals(status);
//     }

//     public boolean isOverdue() {
//         return deadline != null && 
//                !isCompleted() && 
//                deadline.isBefore(LocalDate.now());
//     }

//     public String getStatusAsString() {
//         return status != null ? status.name() : null;
//     }
    
//     // Add these explicit getters/setters if Lombok isn't generating them
//     public String getProjectName() {
//         return projectName;
//     }
    
//     public void setProjectName(String projectName) {
//         this.projectName = projectName;
//     }
    
//     public Integer getProgressPercentage() {
//         return progressPercentage;
//     }
    
//     public void setProgressPercentage(Integer progressPercentage) {
//         this.progressPercentage = progressPercentage;
//     }
    
//     public String getUpdates() {
//         return updates;
//     }
    
//     public void setUpdates(String updates) {
//         this.updates = updates;
//     }
    
//     public TaskStatus getStatus() {
//         return status;
//     }
    
//     public void setStatus(TaskStatus status) {
//         this.status = status;
//     }
    
//     public LocalDate getCompletedDate() {
//         return completedDate;
//     }
    
//     public void setCompletedDate(LocalDate completedDate) {
//         this.completedDate = completedDate;
//     }
    
//     public LocalDate getDeadline() {
//         return deadline;
//     }
    
//     public void setDeadline(LocalDate deadline) {
//         this.deadline = deadline;
//     }
// }



package com.Ritco_HRMS.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.persistence.*;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "project_tasks")
public class ProjectTask {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String projectName;
    
    @Column(nullable = false)
    private String taskName;
    
    @Column(length = 500)
    private String description;
    
    private LocalDate deadline;
    private LocalDate completedDate;
    
    @Enumerated(EnumType.STRING)
    private TaskStatus status;
    
    private Integer priority; // 1-5
    
    private String assignedTo;
    
    private Integer progressPercentage; // 0-100
    
    @Column(length = 1000)
    private String updates; // Latest progress updates

    // ==================== ENUM ====================
    
    public enum TaskStatus {
        PENDING, IN_PROGRESS, COMPLETED, CANCELLED
    }

    // ==================== HELPER METHODS ====================

    public boolean isCompleted() {
        return TaskStatus.COMPLETED.equals(status);
    }

    public boolean isOverdue() {
        return deadline != null && 
               !isCompleted() && 
               deadline.isBefore(LocalDate.now());
    }

    public String getStatusAsString() {
        return status != null ? status.name() : null;
    }
}