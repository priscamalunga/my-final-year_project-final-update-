

// package com.Ritco_HRMS.model;

// import jakarta.persistence.*;
// import lombok.AllArgsConstructor;
// import lombok.Data;
// import lombok.NoArgsConstructor;
// import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
// import com.fasterxml.jackson.annotation.JsonInclude;
// import java.util.ArrayList;
// import java.util.List;

// @Entity
// @Table(name = "branches")
// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @JsonInclude(JsonInclude.Include.NON_NULL)
// public class Branch {
//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long branchId;

//     private String branchName;
//     private String location;
//     private String manager;
//     private Integer totalEmployees;
//     private Integer totalVehicles;
//     private String reportsOrNotes;
//     private String phone;
//     private String email;
//     private String status;

//     @OneToMany(mappedBy = "branch", cascade = {CascadeType.PERSIST, CascadeType.MERGE}, fetch = FetchType.LAZY)
//     @JsonIgnoreProperties({"branch", "hibernateLazyInitializer", "handler"})
//     private List<Employee> employees = new ArrayList<>();

//     @OneToMany(mappedBy = "branch", cascade = {CascadeType.PERSIST, CascadeType.MERGE}, fetch = FetchType.LAZY)
//     @JsonIgnoreProperties({"branch", "hibernateLazyInitializer", "handler"})
//     private List<Vehicle> vehicles = new ArrayList<>();

//     // ==================== EXPLICIT GETTERS & SETTERS ====================
//     public Long getBranchId() { return branchId; }
//     public void setBranchId(Long branchId) { this.branchId = branchId; }

//     public String getBranchName() { return branchName; }
//     public void setBranchName(String branchName) { this.branchName = branchName; }

//     public String getLocation() { return location; }
//     public void setLocation(String location) { this.location = location; }

//     public String getManager() { return manager; }
//     public void setManager(String manager) { this.manager = manager; }

//     public Integer getTotalEmployees() { return totalEmployees; }
//     public void setTotalEmployees(Integer totalEmployees) { this.totalEmployees = totalEmployees; }

//     public Integer getTotalVehicles() { return totalVehicles; }
//     public void setTotalVehicles(Integer totalVehicles) { this.totalVehicles = totalVehicles; }

//     public String getReportsOrNotes() { return reportsOrNotes; }
//     public void setReportsOrNotes(String reportsOrNotes) { this.reportsOrNotes = reportsOrNotes; }

//     public String getPhone() { return phone; }
//     public void setPhone(String phone) { this.phone = phone; }

//     public String getEmail() { return email; }
//     public void setEmail(String email) { this.email = email; }

//     public String getStatus() { return status; }
//     public void setStatus(String status) { this.status = status; }

//     public List<Employee> getEmployees() { return employees; }
//     public void setEmployees(List<Employee> employees) { this.employees = employees; }

//     public List<Vehicle> getVehicles() { return vehicles; }
//     public void setVehicles(List<Vehicle> vehicles) { this.vehicles = vehicles; }

//     // ==================== HELPER METHODS ====================
//     public void addEmployee(Employee employee) {
//         employees.add(employee);
//         employee.setBranch(this);
//     }

//     public void removeEmployee(Employee employee) {
//         employees.remove(employee);
//         employee.setBranch(null);
//     }

//     public void addVehicle(Vehicle vehicle) {
//         vehicles.add(vehicle);
//         vehicle.setBranch(this);
//     }

//     public void removeVehicle(Vehicle vehicle) {
//         vehicles.remove(vehicle);
//         vehicle.setBranch(null);
//     }
    
//     public int getEmployeeCount() {
//         return employees != null ? employees.size() : 0;
//     }
    
//     public int getVehicleCount() {
//         return vehicles != null ? vehicles.size() : 0;
//     }
    
//     public void updateCounts() {
//         this.totalEmployees = getEmployeeCount();
//         this.totalVehicles = getVehicleCount();
//     }
// }

package com.Ritco_HRMS.model;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "branches")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Branch {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "branch_id")
    private Long branchId;

    @Column(name = "branch_name")
    private String branchName;

    // Auto-assigned code derived from branch name (e.g. KGL-001, NOR-002)
    @Column(name = "branch_code", length = 20)
    private String branchCode;

    @Column(name = "location")
    private String location;

    @Column(name = "manager")
    private String manager;

    @Column(name = "total_employees")
    private Integer totalEmployees = 0;

    @Column(name = "total_vehicles")
    private Integer totalVehicles = 0;

    @Column(name = "reports_or_notes", columnDefinition = "TEXT")
    private String reportsOrNotes;

    @Column(name = "phone")
    private String phone;

    @Column(name = "email")
    private String email;

    @Column(name = "status")
    private String status = "Active";

    @OneToMany(mappedBy = "branch", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonManagedReference
    private List<Employee> employees = new ArrayList<>();

    @OneToMany(mappedBy = "branch", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonManagedReference
    private List<Vehicle> vehicles = new ArrayList<>();

    // ── Helpers ───────────────────────────────────────────────────────────────

    public void addEmployee(Employee employee) {
        employees.add(employee);
        employee.setBranch(this);
    }

    public void removeEmployee(Employee employee) {
        employees.remove(employee);
        employee.setBranch(null);
    }

    public void addVehicle(Vehicle vehicle) {
        vehicles.add(vehicle);
        vehicle.setBranch(this);
    }

    public void removeVehicle(Vehicle vehicle) {
        vehicles.remove(vehicle);
        vehicle.setBranch(null);
    }

    /** Sync totalEmployees / totalVehicles counts from actual list sizes. */
    public void updateCounts() {
        this.totalEmployees = employees != null ? employees.size() : 0;
        this.totalVehicles  = vehicles  != null ? vehicles.size()  : 0;
    }
}