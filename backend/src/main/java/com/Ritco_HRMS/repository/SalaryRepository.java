
package com.Ritco_HRMS.repository;

import com.Ritco_HRMS.model.Salary;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SalaryRepository extends JpaRepository<Salary, Long> {
    
    // Basic find methods
    List<Salary> findByEmployeeIdNumber(String employeeIdNumber);
    List<Salary> findByEmployeeNameContainingIgnoreCase(String employeeName);
    List<Salary> findByPaymentStatus(String paymentStatus);
    
    // FIXED: Use @Query annotation for custom search
    @Query("SELECT s FROM Salary s WHERE " +
           "s.employeeName LIKE %:keyword% OR " +
           "s.employeeIdNumber LIKE %:keyword% OR " +
           "s.payPeriod LIKE %:keyword% OR " +
           "s.paymentStatus LIKE %:keyword% OR " +
           "s.paymentMethod LIKE %:keyword% OR " +
           "s.remarks LIKE %:keyword%")
    List<Salary> searchSalaries(@Param("keyword") String keyword);
    
    // Optional: Search by employee ID (if you need exact match)
    @Query("SELECT s FROM Salary s WHERE s.employeeIdNumber = :employeeIdNumber")
    List<Salary> findByEmployeeIdNumberExact(@Param("employeeIdNumber") String employeeIdNumber);
    
    // Optional: Search salaries by month/year from paymentDate
    @Query("SELECT s FROM Salary s WHERE YEAR(s.paymentDate) = :year AND MONTH(s.paymentDate) = :month")
    List<Salary> findByMonthAndYear(@Param("year") int year, @Param("month") int month);
}