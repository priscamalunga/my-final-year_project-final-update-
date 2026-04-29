package com.Ritco_HRMS.service;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class DashboardSummaryDTO {
    private final long totalBookings;
    private final long todaysBookings;
    private final double totalRevenue;
    private final double monthlyRevenue;
}