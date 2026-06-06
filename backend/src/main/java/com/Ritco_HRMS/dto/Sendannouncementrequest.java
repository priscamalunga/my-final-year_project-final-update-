// package com.Ritco_HRMS.dto;

// import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
// import java.time.LocalDateTime;
// import java.util.List;

// @JsonIgnoreProperties(ignoreUnknown = true)
// public class Sendannouncementrequest {

//     private String title;
//     private String message;
//     private String priority;
//     private String status;
//     private LocalDateTime scheduledAt;
//     private List<String> channels;
//     private List<TargetDto> targets;

//     // Getters & setters
  

package com.Ritco_HRMS.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.datatype.jsr310.deser.LocalDateTimeDeserializer;
import java.time.LocalDateTime;
import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public class Sendannouncementrequest {

    private String title;
    private String message;
    private String priority;
    private String status;
    
    @JsonDeserialize(using = LocalDateTimeDeserializer.class)
    private LocalDateTime scheduledAt;
    
    private List<String> channels;
    private List<TargetDto> targets;

     public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getScheduledAt() { return scheduledAt; }
    public void setScheduledAt(LocalDateTime scheduledAt) { this.scheduledAt = scheduledAt; }

    public List<String> getChannels() { return channels; }
    public void setChannels(List<String> channels) { this.channels = channels; }

    public List<TargetDto> getTargets() { return targets; }
    public void setTargets(List<TargetDto> targets) { this.targets = targets; }

    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class TargetDto {
        private String targetType;
        private String targetValue;

        public String getTargetType() { return targetType; }
        public void setTargetType(String targetType) { this.targetType = targetType; }

        public String getTargetValue() { return targetValue; }
        public void setTargetValue(String targetValue) { this.targetValue = targetValue; }
    }
}

