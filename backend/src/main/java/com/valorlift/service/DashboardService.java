package com.valorlift.service;

import com.valorlift.dto.DashboardKPI;
import com.valorlift.entity.AmcContract;
import com.valorlift.entity.Installation;
import com.valorlift.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DashboardService {

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private AmcContractRepository amcContractRepository;

    @Autowired
    private BreakdownRepository breakdownRepository;

    @Autowired
    private InstallationRepository installationRepository;

    @Autowired
    private TechnicianRepository technicianRepository;

    public DashboardKPI getDashboardKPI() {
        // Calculate financial metrics
        double moneyGain = calculateMoneyGain();
        double loss = 0.0; // Can be expanded with loss tracking
        double profit = calculateProfit(moneyGain, loss);

        return DashboardKPI.builder()
                .totalClients(clientRepository.count())
                .activeAmc(amcContractRepository.countByStatus(com.valorlift.entity.AmcContract.AmcStatus.ACTIVE))
                .renewalDueAmc(amcContractRepository.countByStatus(com.valorlift.entity.AmcContract.AmcStatus.RENEWAL_DUE))
                .pendingBreakdowns(breakdownRepository.countByStatus(com.valorlift.entity.Breakdown.BreakdownStatus.PENDING))
                .totalInstallations(installationRepository.count())
                .plannedInstallations(installationRepository.countByStatus(com.valorlift.entity.Installation.InstallationStatus.PLANNED))
                .ongoingInstallations(installationRepository.countByStatus(com.valorlift.entity.Installation.InstallationStatus.ONGOING))
                .completedInstallations(installationRepository.countByStatus(com.valorlift.entity.Installation.InstallationStatus.COMPLETED))
                .availableTechnicians(technicianRepository.findAvailableTechnicians().size())
                .moneyGain(moneyGain)
                .profit(profit)
                .loss(loss)
                .build();
    }

    private double calculateMoneyGain() {
        // Sum monthly charges from all active AMC contracts
        List<AmcContract> activeAmc = amcContractRepository.findByStatus(AmcContract.AmcStatus.ACTIVE);
        double amcRevenue = activeAmc.stream()
                .mapToDouble(contract -> contract.getMonthlyCharge() * contract.getTotalAmcMonths())
                .sum();

        // Sum contract values from completed installations
        List<Installation> completedInstallations = installationRepository.findByStatus(Installation.InstallationStatus.COMPLETED);
        double installationRevenue = completedInstallations.stream()
                .filter(inst -> inst.getContractValue() != null)
                .mapToDouble(Installation::getContractValue)
                .sum();

        return amcRevenue + installationRevenue;
    }

    private double calculateProfit(double revenue, double loss) {
        // Assume 20% operational costs
        double operationalCosts = revenue * 0.20;
        return revenue - operationalCosts - loss;
    }
}
