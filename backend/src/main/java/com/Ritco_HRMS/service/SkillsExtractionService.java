package com.Ritco_HRMS.service;

import org.springframework.stereotype.Service;
import java.util.*;
import java.util.regex.Pattern;

@Service
public class SkillsExtractionService {

    // Common technical skills database
    private static final Set<String> SKILLS_DATABASE = new HashSet<>(Arrays.asList(
        // Programming Languages
        "java", "python", "javascript", "typescript", "c++", "c#", "ruby", "php", "swift", "kotlin",
        "go", "rust", "scala", "perl", "html", "css", "sql", "pl/sql", "r", "matlab",
        
        // Frameworks & Libraries
        "spring", "spring boot", "hibernate", "react", "angular", "vue", "node.js", "express",
        "django", "flask", "laravel", "asp.net", "jquery", "bootstrap", "tailwind",
        
        // Databases
        "mysql", "postgresql", "mongodb", "oracle", "sql server", "redis", "elasticsearch",
        "cassandra", "dynamodb", "firebase", "mariadb",
        
        // Cloud & DevOps
        "aws", "azure", "gcp", "docker", "kubernetes", "jenkins", "git", "github", "gitlab",
        "terraform", "ansible", "prometheus", "grafana", "linux", "unix",
        
        // Soft Skills
        "communication", "teamwork", "leadership", "problem solving", "critical thinking",
        "time management", "project management", "agile", "scrum", "kanban",
        
        // Business & Others
        "excel", "power bi", "tableau", "salesforce", "sap", "oracle erp", "quickbooks",
        "marketing", "sales", "customer service", "negotiation", "presentation"
    ));

    // Education keywords
    private static final Map<String, Integer> EDUCATION_LEVELS = new HashMap<>();
    static {
        EDUCATION_LEVELS.put("phd", 5);
        EDUCATION_LEVELS.put("doctorate", 5);
        EDUCATION_LEVELS.put("master", 4);
        EDUCATION_LEVELS.put("mba", 4);
        EDUCATION_LEVELS.put("bachelor", 3);
        EDUCATION_LEVELS.put("degree", 3);
        EDUCATION_LEVELS.put("diploma", 2);
        EDUCATION_LEVELS.put("certificate", 1);
        EDUCATION_LEVELS.put("high school", 0);
    }

    /**
     * Extract skills, experience, and education from resume text
     */
    public Map<String, Object> extractFromResume(String resumeText) {
        Map<String, Object> extracted = new HashMap<>();
        String lowerText = resumeText.toLowerCase();
        
        // Extract skills
        Set<String> foundSkills = new HashSet<>();
        for (String skill : SKILLS_DATABASE) {
            if (lowerText.contains(skill.toLowerCase())) {
                foundSkills.add(skill);
            }
        }
        extracted.put("skills", foundSkills);
        
        // Extract years of experience
        int experience = extractExperience(lowerText);
        extracted.put("experienceYears", experience);
        
        // Extract education level
        String education = extractEducation(lowerText);
        extracted.put("education", education);
        
        return extracted;
    }

    /**
     * Compare candidate with job requirements for SYSTEM PRE-SELECTION
     */
    public SystemSelectionResult compareWithJob(
            Set<String> candidateSkills, 
            int candidateExperience, 
            String candidateEducation,
            String requiredSkillsStr,
            int minExperience,
            String requiredEducation) {
        
        // Parse required skills
        Set<String> requiredSkills = new HashSet<>();
        if (requiredSkillsStr != null) {
            String[] skills = requiredSkillsStr.split(",");
            for (String skill : skills) {
                requiredSkills.add(skill.trim().toLowerCase());
            }
        }
        
        // Find matching skills
        Set<String> matched = new HashSet<>(candidateSkills);
        matched.retainAll(requiredSkills);
        
        // Find missing skills
        Set<String> missing = new HashSet<>(requiredSkills);
        missing.removeAll(candidateSkills);
        
        // Calculate match score (weighted: 60% skills, 30% experience, 10% education)
        double skillScore = requiredSkills.isEmpty() ? 100 : 
            (matched.size() * 100.0) / requiredSkills.size();
        
        double experienceScore = 100;
        if (candidateExperience >= minExperience) {
            experienceScore = 100;
        } else {
            experienceScore = (candidateExperience * 100.0) / minExperience;
        }
        
        double educationScore = calculateEducationScore(candidateEducation, requiredEducation);
        
        double totalScore = (skillScore * 0.6) + (experienceScore * 0.3) + (educationScore * 0.1);
        
        // System pre-selects if score >= 70%
        boolean systemSelected = totalScore >= 70;
        
        return new SystemSelectionResult(
            totalScore,
            matched,
            missing,
            systemSelected,
            String.format("System selected: %.1f%% match (Skills: %.1f%%, Experience: %.1f%%, Education: %.1f%%)",
                totalScore, skillScore, experienceScore, educationScore)
        );
    }

    private int extractExperience(String text) {
        Pattern pattern = Pattern.compile("(\\d+)[\\s]*\\+?[\\s]*(?:years?|yrs?)");
        var matcher = pattern.matcher(text);
        
        int maxYears = 0;
        while (matcher.find()) {
            try {
                int years = Integer.parseInt(matcher.group(1));
                if (years > maxYears && years < 50) {
                    maxYears = years;
                }
            } catch (NumberFormatException e) {
                // Ignore
            }
        }
        return maxYears;
    }

    private String extractEducation(String text) {
        for (String edu : EDUCATION_LEVELS.keySet()) {
            if (text.contains(edu)) {
                return edu;
            }
        }
        return "Not Specified";
    }

    private double calculateEducationScore(String candidateEdu, String requiredEdu) {
        if (requiredEdu == null || requiredEdu.isEmpty()) return 100;
        
        Integer candidateLevel = EDUCATION_LEVELS.getOrDefault(
            candidateEdu != null ? candidateEdu.toLowerCase() : "", 0
        );
        Integer requiredLevel = EDUCATION_LEVELS.getOrDefault(
            requiredEdu.toLowerCase(), 0
        );
        
        if (candidateLevel >= requiredLevel) {
            return 100;
        } else {
            return (candidateLevel * 100.0) / requiredLevel;
        }
    }

    // Result class for system pre-selection
    public static class SystemSelectionResult {
        public final double matchScore;
        public final Set<String> matchedSkills;
        public final Set<String> missingSkills;
        public final boolean selected;
        public final String notes;
        
        public SystemSelectionResult(double matchScore, Set<String> matchedSkills, 
                                     Set<String> missingSkills, boolean selected, String notes) {
            this.matchScore = matchScore;
            this.matchedSkills = matchedSkills;
            this.missingSkills = missingSkills;
            this.selected = selected;
            this.notes = notes;
        }
    }
}