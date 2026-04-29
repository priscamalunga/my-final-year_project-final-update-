// src/main/java/com/Ritco_HRMS/controller/SalaryController.java
package com.Ritco_HRMS.controller;

import com.Ritco_HRMS.dto.SalaryRequestDTO;
import com.Ritco_HRMS.model.Salary;
import com.Ritco_HRMS.service.SalaryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/salaries")
@CrossOrigin(origins = "http://localhost:5173")
public class SalaryController {

    @Autowired
    private SalaryService salaryService;

    @GetMapping
    public List<Salary> getAllSalaries() {
        return salaryService.getAllSalaries();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Salary> getSalaryById(@PathVariable Long id) {
        Salary salary = salaryService.getSalaryById(id);
        return salary != null ? ResponseEntity.ok(salary) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<Salary> createSalary(@RequestBody SalaryRequestDTO dto) {
        try {
            Salary salary = salaryService.createSalary(dto);
            return ResponseEntity.ok(salary);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Salary> updateSalary(@PathVariable Long id, @RequestBody SalaryRequestDTO dto) {
        Salary updated = salaryService.updateSalary(id, dto);
        return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
    }

    // New endpoint to get salaries by employee
    @GetMapping("/employee/{employeeId}")
    public List<Salary> getSalariesByEmployee(@PathVariable Long employeeId) {
        return salaryService.getSalariesByEmployeeId(employeeId);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSalary(@PathVariable Long id) {
        salaryService.deleteSalary(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/search")
    public List<Salary> search(@RequestParam String q) {
        return salaryService.searchSalaries(q);
    }

    // Example: /api/salaries/month?year=2025&month=11
    @GetMapping("/month")
    public List<Salary> getByMonth(@RequestParam int year, @RequestParam int month) {
        return salaryService.getSalariesByMonth(year, month);
    }
}