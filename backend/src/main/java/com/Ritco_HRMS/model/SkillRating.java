// src/main/java/com/Ritco_HRMS/model/SkillRating.java
package com.Ritco_HRMS.model;

import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Embeddable
public class SkillRating {
    private String skillName;
    private Integer rating;
    private String comments;
}