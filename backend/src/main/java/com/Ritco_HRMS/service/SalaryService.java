
// src/main/java/com/Ritco_HRMS/service/SalaryService.java
package com.Ritco_HRMS.service;

import com.Ritco_HRMS.dto.SalaryRequestDTO;
import com.Ritco_HRMS.model.Salary;
import com.Ritco_HRMS.model.Employee;
import com.Ritco_HRMS.repository.EmployeeRepository;
import com.Ritco_HRMS.repository.SalaryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class SalaryService {

    @Autowired
    private SalaryRepository salaryRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    public List<Salary> getAllSalaries() {
        return salaryRepository.findAll();
    }

    public Salary getSalaryById(Long id) {
        return salaryRepository.findById(id).orElse(null);
    }

    // In SalaryService.java
public Salary createSalary(SalaryRequestDTO dto) {
    // Get employee from database to get their name
    Employee employee = employeeRepository.findById(dto.getEmployeeId())
        .orElseThrow(() -> new RuntimeException("Employee not found"));
    
    // Format the employee ID number
    String employeeIdNumber = "RT25-" + String.format("%04d", employee.getEmployeeId());
    String employeeName = employee.getFirstName() + " " + employee.getLastName();

    Salary salary = new Salary();
    salary.setEmployeeIdNumber(employeeIdNumber);
    salary.setEmployeeName(employeeName);
    salary.setPayPeriod(dto.getPayPeriod());
    salary.setBasicSalary(dto.getBasicSalary());
    salary.setOvertimePay(dto.getOvertimePay());
    salary.setAllowances(dto.getAllowances());
    salary.setDeductions(dto.getDeductions());
    salary.setPaymentDate(dto.getPaymentDate() != null ? dto.getPaymentDate() : LocalDate.now());
    salary.setPaymentStatus(dto.getPaymentStatus());
    salary.setPaymentMethod(dto.getPaymentMethod());
    salary.setRemarks(dto.getRemarks());

    // Calculate gross and net
    calculateGrossAndNet(salary);
    
    return salaryRepository.save(salary);
}

public Salary updateSalary(Long id, SalaryRequestDTO dto) {
    Optional<Salary> optionalSalary = salaryRepository.findById(id);
    if (optionalSalary.isEmpty()) {
        return null;
    }

    Salary salary = optionalSalary.get();
    
    // Update employee info if employeeId changed
    if (dto.getEmployeeId() != null && !dto.getEmployeeId().equals(salary.extractEmployeeId())) {
        Employee employee = employeeRepository.findById(dto.getEmployeeId())
            .orElseThrow(() -> new RuntimeException("Employee not found"));
        
        String employeeIdNumber = "RT25-" + String.format("%04d", employee.getEmployeeId());
        String employeeName = employee.getFirstName() + " " + employee.getLastName();
        
        salary.setEmployeeIdNumber(employeeIdNumber);
        salary.setEmployeeName(employeeName);
    }

    salary.setPayPeriod(dto.getPayPeriod());
    salary.setBasicSalary(dto.getBasicSalary());
    salary.setOvertimePay(dto.getOvertimePay());
    salary.setAllowances(dto.getAllowances());
    salary.setDeductions(dto.getDeductions());
    salary.setPaymentDate(dto.getPaymentDate());
    salary.setPaymentStatus(dto.getPaymentStatus());
    salary.setPaymentMethod(dto.getPaymentMethod());
    salary.setRemarks(dto.getRemarks());

    calculateGrossAndNet(salary);
    return salaryRepository.save(salary);
}

   public List<Salary> getSalariesByEmployeeId(Long employeeId) {
    // Format the employee ID to match your database format
    String formattedId = String.format("RT25-%04d", employeeId);
    return salaryRepository.findByEmployeeIdNumber(formattedId);
}

    public void deleteSalary(Long id) {
        salaryRepository.deleteById(id);
    }

   public List<Salary> searchSalaries(String query) {
    if (query == null || query.trim().isEmpty()) {
        return salaryRepository.findAll();
    }
    return salaryRepository.searchSalaries(query);
}

   // Update this method in SalaryService.java
public List<Salary> getSalariesByMonth(int year, int month) {
    // Use the repository method we just added
    return salaryRepository.findByMonthAndYear(year, month);
}

    // Helper method to calculate gross and net salary
    private void calculateGrossAndNet(Salary salary) {
        BigDecimal basic = salary.getBasicSalary() != null ? salary.getBasicSalary() : BigDecimal.ZERO;
        BigDecimal allowances = salary.getAllowances() != null ? salary.getAllowances() : BigDecimal.ZERO;
        BigDecimal overtime = salary.getOvertimePay() != null ? salary.getOvertimePay() : BigDecimal.ZERO;
        BigDecimal deductions = salary.getDeductions() != null ? salary.getDeductions() : BigDecimal.ZERO;

        BigDecimal gross = basic.add(allowances).add(overtime);
        BigDecimal net = gross.subtract(deductions);

        salary.setGrossPay(gross);
        salary.setNetSalary(net);
    }
}