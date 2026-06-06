
// package com.Ritco_HRMS.model;

// import com.fasterxml.jackson.annotation.JsonManagedReference;
// import jakarta.persistence.*;
// import lombok.Data;
// import lombok.NoArgsConstructor;
// import lombok.AllArgsConstructor;

// import java.util.ArrayList;
// import java.util.List;

// @Entity
// @Table(name = "branches")
// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// public class Branch {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     @Column(name = "branch_id")
//     private Long branchId;

//     @Column(name = "branch_name")
//     private String branchName;

//     // Auto-assigned code derived from branch name (e.g. KGL-001, NOR-002)
//     @Column(name = "branch_code", length = 20)
//     private String branchCode;

//     @Column(name = "location")
//     private String location;

//     @Column(name = "manager")
//     private String manager;

//     @Column(name = "total_employees")
//     private Integer totalEmployees = 0;

//     @Column(name = "total_vehicles")
//     private Integer totalVehicles = 0;

//     @Column(name = "reports_or_notes", columnDefinition = "TEXT")
//     private String reportsOrNotes;

//     @Column(name = "phone")
//     private String phone;

//     @Column(name = "email")
//     private String email;

//     @Column(name = "status")
//     private String status = "Active";

//     @OneToMany(mappedBy = "branch", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
//     @JsonManagedReference
//     private List<Employee> employees = new ArrayList<>();

//     @OneToMany(mappedBy = "branch", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
//     @JsonManagedReference
//     private List<Vehicle> vehicles = new ArrayList<>();

//     // ── Helpers ───────────────────────────────────────────────────────────────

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

//     /** Sync totalEmployees / totalVehicles counts from actual list sizes. */
//     public void updateCounts() {
//         this.totalEmployees = employees != null ? employees.size() : 0;
//         this.totalVehicles  = vehicles  != null ? vehicles.size()  : 0;
//     }
// }


package com.Ritco_HRMS.model;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.util.HashSet;
import java.util.Set;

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

    // IMPORTANT: Use Set instead of List to avoid MultipleBagFetchException
    @OneToMany(mappedBy = "branch", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonManagedReference
    private Set<Employee> employees = new HashSet<>();

    @OneToMany(mappedBy = "branch", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonManagedReference
    private Set<Vehicle> vehicles = new HashSet<>();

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

    public void updateCounts() {
        this.totalEmployees = employees != null ? employees.size() : 0;
        this.totalVehicles  = vehicles  != null ? vehicles.size()  : 0;
    }
}