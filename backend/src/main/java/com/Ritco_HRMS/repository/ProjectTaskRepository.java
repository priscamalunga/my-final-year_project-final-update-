package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.ProjectTask;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProjectTaskRepository extends JpaRepository<ProjectTask, Long> {
    List<ProjectTask> findByProjectName(String projectName);
    List<ProjectTask> findByStatus(ProjectTask.TaskStatus status);
    List<ProjectTask> findByAssignedTo(String assignedTo);
}