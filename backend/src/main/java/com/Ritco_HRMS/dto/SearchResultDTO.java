package com.Ritco_HRMS.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

import com.Ritco_HRMS.model.Attendance;
import com.Ritco_HRMS.model.Employee;
import com.Ritco_HRMS.model.Branch;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SearchResultDTO {
    private List<Attendance> bookings;
    private List<Employee> guests;
    private List<Branch> hotels;

    public boolean isEmpty() {
        return (bookings == null || bookings.isEmpty()) &&
               (guests == null || guests.isEmpty()) &&
               (hotels == null || hotels.isEmpty());
    }

    public int getTotalResults() {
        return (bookings != null ? bookings.size() : 0) +
               (guests != null ? guests.size() : 0) +
               (hotels != null ? hotels.size() : 0);
    }
}