// src/main/java/com/Ritco_HRMS/model/RequiredSkill.java
package com.Ritco_HRMS.model;

import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Embeddable
public class RequiredSkill {
    private String skillName;
    private Boolean mandatory;
    private Integer minRating;
}