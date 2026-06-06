
// package com.Ritco_HRMS.dto;

// /**
//  * Used for both mark-arrival and mark-departure requests.
//  * signatureData is optional – only sent on departure.
//  */
// public class FaceVerificationRequest {

//     private Long   employeeId;
//     private String photoData;
//     private Double latitude;
//     private Double longitude;
//     private String signatureData;   // ← added for departure

//     public FaceVerificationRequest() {}

//     public Long getEmployeeId()                     { return employeeId; }
//     public void setEmployeeId(Long employeeId)      { this.employeeId = employeeId; }

//     public String getPhotoData()                    { return photoData; }
//     public void setPhotoData(String photoData)      { this.photoData = photoData; }

//     public Double getLatitude()                     { return latitude; }
//     public void setLatitude(Double latitude)        { this.latitude = latitude; }

//     public Double getLongitude()                    { return longitude; }
//     public void setLongitude(Double longitude)      { this.longitude = longitude; }

//     public String getSignatureData()                { return signatureData; }
//     public void setSignatureData(String signatureData) { this.signatureData = signatureData; }
// }

package com.Ritco_HRMS.dto;

public class FaceVerificationRequest {
    private Long employeeId;
    private String photoData;
    private Double latitude;
    private Double longitude;
    private String signatureData;

    // Getters and Setters
    public Long getEmployeeId() { return employeeId; }
    public void setEmployeeId(Long employeeId) { this.employeeId = employeeId; }

    public String getPhotoData() { return photoData; }
    public void setPhotoData(String photoData) { this.photoData = photoData; }

    public Double getLatitude() { return latitude; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }

    public Double getLongitude() { return longitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }

    public String getSignatureData() { return signatureData; }
    public void setSignatureData(String signatureData) { this.signatureData = signatureData; }
}