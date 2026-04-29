

package com.Ritco_HRMS.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.LocalDateTime;

@Entity
@Table(name = "attendance")
public class Attendance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "employee_id")
    private Long employeeId;

    @Column(name = "first_name")
    private String firstName;

    @Column(name = "last_name")
    private String lastName;

    @Column(name = "date")
    private LocalDate date;

    @Column(name = "time_arrival")
    private String timeArrival;

    @Column(name = "ending_time")
    private String endingTime;

    @Column(name = "signature_data", columnDefinition = "TEXT")
    private String signatureData;

    @Column(name = "status")
    private String status;

    // Face recognition and location fields
    @Column(name = "arrival_photo", columnDefinition = "TEXT")
    private String arrivalPhoto;

    @Column(name = "departure_photo", columnDefinition = "TEXT")
    private String departurePhoto;

    @Column(name = "arrival_latitude")
    private Double arrivalLatitude;

    @Column(name = "arrival_longitude")
    private Double arrivalLongitude;

    @Column(name = "departure_latitude")
    private Double departureLatitude;

    @Column(name = "departure_longitude")
    private Double departureLongitude;

    @Column(name = "face_match_verified")
    private Boolean faceMatchVerified = false;

    @Column(name = "location_verified")
    private Boolean locationVerified = false;

    @Column(name = "verification_confidence")
    private Double verificationConfidence;

    @Column(name = "verification_time")
    private LocalDateTime verificationTime;

    @Column(name = "created_at")
    private LocalDate createdAt;

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDate.now();
        }
        if (date == null) {
            date = LocalDate.now();
        }
        if (status == null) {
            status = "Present";
        }
    }

    // Helper method to check if attendance is fully verified
    public boolean isFullyVerified() {
        return Boolean.TRUE.equals(faceMatchVerified) && Boolean.TRUE.equals(locationVerified);
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getEmployeeId() { return employeeId; }
    public void setEmployeeId(Long employeeId) { this.employeeId = employeeId; }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }

    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }

    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }

    public String getTimeArrival() { return timeArrival; }
    public void setTimeArrival(String timeArrival) { this.timeArrival = timeArrival; }

    public String getEndingTime() { return endingTime; }
    public void setEndingTime(String endingTime) { this.endingTime = endingTime; }

    public String getSignatureData() { return signatureData; }
    public void setSignatureData(String signatureData) { this.signatureData = signatureData; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getArrivalPhoto() { return arrivalPhoto; }
    public void setArrivalPhoto(String arrivalPhoto) { this.arrivalPhoto = arrivalPhoto; }

    public String getDeparturePhoto() { return departurePhoto; }
    public void setDeparturePhoto(String departurePhoto) { this.departurePhoto = departurePhoto; }

    public Double getArrivalLatitude() { return arrivalLatitude; }
    public void setArrivalLatitude(Double arrivalLatitude) { this.arrivalLatitude = arrivalLatitude; }

    public Double getArrivalLongitude() { return arrivalLongitude; }
    public void setArrivalLongitude(Double arrivalLongitude) { this.arrivalLongitude = arrivalLongitude; }

    public Double getDepartureLatitude() { return departureLatitude; }
    public void setDepartureLatitude(Double departureLatitude) { this.departureLatitude = departureLatitude; }

    public Double getDepartureLongitude() { return departureLongitude; }
    public void setDepartureLongitude(Double departureLongitude) { this.departureLongitude = departureLongitude; }

    public Boolean getFaceMatchVerified() { return faceMatchVerified; }
    public void setFaceMatchVerified(Boolean faceMatchVerified) { this.faceMatchVerified = faceMatchVerified; }

    public Boolean getLocationVerified() { return locationVerified; }
    public void setLocationVerified(Boolean locationVerified) { this.locationVerified = locationVerified; }

    public Double getVerificationConfidence() { return verificationConfidence; }
    public void setVerificationConfidence(Double verificationConfidence) { this.verificationConfidence = verificationConfidence; }

    public LocalDateTime getVerificationTime() { return verificationTime; }
    public void setVerificationTime(LocalDateTime verificationTime) { this.verificationTime = verificationTime; }

    public LocalDate getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDate createdAt) { this.createdAt = createdAt; }
}