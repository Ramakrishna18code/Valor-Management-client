package com.valorlift.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardKPI {
    private long totalClients;
    private long activeAmc;
    private long renewalDueAmc;
    private long pendingBreakdowns;
    private long totalInstallations;
    private long plannedInstallations;
    private long ongoingInstallations;
    private long completedInstallations;
    private long availableTechnicians;
    private double moneyGain;
    private double profit;
    private double loss;
}
