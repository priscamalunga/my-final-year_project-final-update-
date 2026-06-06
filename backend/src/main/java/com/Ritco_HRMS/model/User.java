
// package com.Ritco_HRMS.model;

// import jakarta.persistence.*;
// import java.time.LocalDateTime;
// import java.util.HashSet;
// import java.util.Set;

// @Entity
// @Table(name = "users")
// public class User {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     @Column(nullable = false, unique = true)
//     private String username;

//     @Column(nullable = false, unique = true)
//     private String email;

//     @Column(nullable = false)
//     private String password;

//     @Column(name = "phone_number")
//     private String phoneNumber;
    
//     private String department;
    
//     private String position;
    
//     @Column(name = "hire_date")
//     private LocalDateTime hireDate;
    
//     @Column(name = "employee_id")
//     private String employeeId;
    
//     @Column(name = "two_factor_secret")
//     private String twoFactorSecret;

//     @OneToMany(mappedBy = "user", fetch = FetchType.EAGER, cascade = CascadeType.ALL)
//     private Set<UserRole> userRoles = new HashSet<>();

//     // Single hasRole method (keep only this one)
//     public boolean hasRole(String role) {
//         if (userRoles == null) return false;
//         return userRoles.stream()
//                 .anyMatch(userRole -> userRole.getRole().equalsIgnoreCase(role));
//     }

//     // Helper method to add role
//     public void addRole(String role) {
//         if (userRoles == null) {
//             userRoles = new HashSet<>();
//         }
//         UserRole userRole = new UserRole();
//         userRole.setUser(this);
//         userRole.setRole(role);
//         userRoles.add(userRole);
//     }

//     // Get all roles as Set<String>
//     public Set<String> getRoles() {
//         Set<String> roles = new HashSet<>();
//         if (userRoles != null) {
//             for (UserRole userRole : userRoles) {
//                 roles.add(userRole.getRole());
//             }
//         }
//         return roles;
//     }

//     // ==================== GETTERS & SETTERS ====================

//     public Long getId() {
//         return id;
//     }

//     public void setId(Long id) {
//         this.id = id;
//     }

//     public String getUsername() {
//         return username;
//     }

//     public void setUsername(String username) {
//         this.username = username;
//     }

//     public String getEmail() {
//         return email;
//     }

//     public void setEmail(String email) {
//         this.email = email;
//     }

//     public String getPassword() {
//         return password;
//     }

//     public void setPassword(String password) {
//         this.password = password;
//     }

//     public String getPhoneNumber() {
//         return phoneNumber;
//     }

//     public void setPhoneNumber(String phoneNumber) {
//         this.phoneNumber = phoneNumber;
//     }

//     public String getDepartment() {
//         return department;
//     }

//     public void setDepartment(String department) {
//         this.department = department;
//     }

//     public String getPosition() {
//         return position;
//     }

//     public void setPosition(String position) {
//         this.position = position;
//     }

//     public LocalDateTime getHireDate() {
//         return hireDate;
//     }

//     public void setHireDate(LocalDateTime hireDate) {
//         this.hireDate = hireDate;
//     }

//     public String getEmployeeId() {
//         return employeeId;
//     }

//     public void setEmployeeId(String employeeId) {
//         this.employeeId = employeeId;
//     }

//     public String getTwoFactorSecret() {
//         return twoFactorSecret;
//     }

//     public void setTwoFactorSecret(String twoFactorSecret) {
//         this.twoFactorSecret = twoFactorSecret;
//     }

//     public Set<UserRole> getUserRoles() {
//         return userRoles;
//     }

//     public void setUserRoles(Set<UserRole> userRoles) {
//         this.userRoles = userRoles;
//     }

//     public boolean getTwoFactorEnabled() {
//         return twoFactorSecret != null && !twoFactorSecret.isBlank();
//     }
// }


package com.Ritco_HRMS.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(name = "phone_number")
    private String phoneNumber;
    
    private String department;
    
    private String position;
    
    @Column(name = "hire_date")
    private LocalDateTime hireDate;
    
    @Column(name = "employee_id")
    private String employeeId;
    
    // 🔥 NEW: Numeric employee_id for foreign key constraints
    @Column(name = "employee_id_number")
    private Long employeeIdNumber;
    
    @Column(name = "two_factor_secret")
    private String twoFactorSecret;

    @OneToMany(mappedBy = "user", fetch = FetchType.EAGER, cascade = CascadeType.ALL)
    private Set<UserRole> userRoles = new HashSet<>();

    // Single hasRole method (keep only this one)
    public boolean hasRole(String role) {
        if (userRoles == null) return false;
        return userRoles.stream()
                .anyMatch(userRole -> userRole.getRole().equalsIgnoreCase(role));
    }

    // Helper method to add role
    public void addRole(String role) {
        if (userRoles == null) {
            userRoles = new HashSet<>();
        }
        UserRole userRole = new UserRole();
        userRole.setUser(this);
        userRole.setRole(role);
        userRoles.add(userRole);
    }

    // Get all roles as Set<String>
    public Set<String> getRoles() {
        Set<String> roles = new HashSet<>();
        if (userRoles != null) {
            for (UserRole userRole : userRoles) {
                roles.add(userRole.getRole());
            }
        }
        return roles;
    }

    // ==================== GETTERS & SETTERS ====================

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getPosition() {
        return position;
    }

    public void setPosition(String position) {
        this.position = position;
    }

    public LocalDateTime getHireDate() {
        return hireDate;
    }

    public void setHireDate(LocalDateTime hireDate) {
        this.hireDate = hireDate;
    }

    public String getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(String employeeId) {
        this.employeeId = employeeId;
    }
    
    // 🔥 NEW: Getter and Setter for numeric employee_id
    public Long getEmployeeIdNumber() {
        return employeeIdNumber;
    }
    
    public void setEmployeeIdNumber(Long employeeIdNumber) {
        this.employeeIdNumber = employeeIdNumber;
    }

    public String getTwoFactorSecret() {
        return twoFactorSecret;
    }

    public void setTwoFactorSecret(String twoFactorSecret) {
        this.twoFactorSecret = twoFactorSecret;
    }

    public Set<UserRole> getUserRoles() {
        return userRoles;
    }

    public void setUserRoles(Set<UserRole> userRoles) {
        this.userRoles = userRoles;
    }

    public boolean getTwoFactorEnabled() {
        return twoFactorSecret != null && !twoFactorSecret.isBlank();
    }
}