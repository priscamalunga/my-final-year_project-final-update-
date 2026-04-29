
package com.Ritco_HRMS.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.time.LocalDate;

@Entity
@Table(name = "vehicles")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Vehicle {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long vehicleId;

    private String registrationNumber;
    private String makeModel;
    private String category;
    private Integer capacity;
    private String driverName;
    private String fuelType;
    private LocalDate insuranceExpiry;
    private LocalDate serviceDueDate;
    private String status;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "branch_id")
    @JsonIgnoreProperties("vehicles")
    private Branch branch;

    @OneToOne(mappedBy = "assignedVehicle", fetch = FetchType.LAZY)
    @JsonIgnoreProperties("assignedVehicle")
    private Employee assignedTo;

    // ==================== EXPLICIT GETTERS & SETTERS ====================
    public Long getVehicleId() { return vehicleId; }
    public void setVehicleId(Long vehicleId) { this.vehicleId = vehicleId; }

    public String getRegistrationNumber() { return registrationNumber; }
    public void setRegistrationNumber(String registrationNumber) { this.registrationNumber = registrationNumber; }

    public String getMakeModel() { return makeModel; }
    public void setMakeModel(String makeModel) { this.makeModel = makeModel; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public Integer getCapacity() { return capacity; }
    public void setCapacity(Integer capacity) { this.capacity = capacity; }

    public String getDriverName() { return driverName; }
    public void setDriverName(String driverName) { this.driverName = driverName; }

    public String getFuelType() { return fuelType; }
    public void setFuelType(String fuelType) { this.fuelType = fuelType; }

    public LocalDate getInsuranceExpiry() { return insuranceExpiry; }
    public void setInsuranceExpiry(LocalDate insuranceExpiry) { this.insuranceExpiry = insuranceExpiry; }

    public LocalDate getServiceDueDate() { return serviceDueDate; }
    public void setServiceDueDate(LocalDate serviceDueDate) { this.serviceDueDate = serviceDueDate; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Branch getBranch() { return branch; }
    public void setBranch(Branch branch) { this.branch = branch; }

    public Employee getAssignedTo() { return assignedTo; }
    public void setAssignedTo(Employee assignedTo) { this.assignedTo = assignedTo; }

    // ==================== HELPER METHODS ====================
    public Long getBranchId() {
        return branch != null ? branch.getBranchId() : null;
    }

    public boolean isAvailable() {
        return "Active".equalsIgnoreCase(status) && assignedTo == null;
    }

    public String getStatusBadge() {
        switch(status != null ? status.toLowerCase() : "") {
            case "active":
                return "bg-green-100 text-green-800";
            case "in service":
                return "bg-yellow-100 text-yellow-800";
            case "inactive":
                return "bg-gray-100 text-gray-800";
            case "under maintenance":
                return "bg-red-100 text-red-800";
            default:
                return "bg-blue-100 text-blue-800";
        }
    }

    public boolean isInsuranceExpired() {
        return insuranceExpiry != null && insuranceExpiry.isBefore(LocalDate.now());
    }

    public boolean isServiceDue() {
        return serviceDueDate != null && !serviceDueDate.isAfter(LocalDate.now().plusDays(7));
    }
}