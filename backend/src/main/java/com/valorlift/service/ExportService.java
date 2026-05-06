package com.valorlift.service;

import com.valorlift.entity.*;
import com.valorlift.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExportService {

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

    public String exportClientsCSV() {
        List<Client> clients = clientRepository.findAll();
        StringBuilder csv = new StringBuilder();
        csv.append("ID,Company Name,Contact Person,Email,Phone,City,State,Monthly Charge\n");
        
        for (Client client : clients) {
            csv.append(String.format("%d,\"%s\",\"%s\",\"%s\",\"%s\",\"%s\",\"%s\",%f\n",
                    client.getId(),
                    client.getCompanyName(),
                    client.getContactPerson(),
                    client.getEmail(),
                    client.getPhone(),
                    client.getCity(),
                    client.getState(),
                    client.getMonthlyServiceCharge() != null ? client.getMonthlyServiceCharge() : 0
            ));
        }
        return csv.toString();
    }

    public String exportAMCContractsCSV() {
        List<AmcContract> contracts = amcContractRepository.findAll();
        StringBuilder csv = new StringBuilder();
        csv.append("ID,Contract Number,Client Name,Lift Model,Monthly Charge,Start Date,End Date,Coverage Type,Status\n");
        
        for (AmcContract contract : contracts) {
            csv.append(String.format("%d,\"%s\",\"%s\",\"%s\",%f,%s,%s,\"%s\",\"%s\"\n",
                    contract.getId(),
                    contract.getContractNumber(),
                    contract.getClient().getCompanyName(),
                    contract.getLiftModel(),
                    contract.getMonthlyCharge(),
                    contract.getAmcStartDate(),
                    contract.getAmcEndDate(),
                    contract.getCoverageType(),
                    contract.getStatus()
            ));
        }
        return csv.toString();
    }

    public String exportBreakdownsCSV() {
        List<Breakdown> breakdowns = breakdownRepository.findAll();
        StringBuilder csv = new StringBuilder();
        csv.append("ID,Ticket Number,Client Name,Description,Priority,Status,Reported Date,Technician\n");
        
        for (Breakdown breakdown : breakdowns) {
            String techName = "Unassigned";
            if (breakdown.getAssignedTechnician() != null && 
                    breakdown.getAssignedTechnician().getUser() != null) {
                User user = breakdown.getAssignedTechnician().getUser();
                techName = user.getFirstName() + " " + user.getLastName();
            }
            csv.append(String.format("%d,\"%s\",\"%s\",\"%s\",\"%s\",\"%s\",%s,\"%s\"\n",
                    breakdown.getId(),
                    breakdown.getTicketNumber(),
                    breakdown.getClient().getCompanyName(),
                    breakdown.getComplaintDescription(),
                    breakdown.getPriority(),
                    breakdown.getStatus(),
                    breakdown.getReportedDate(),
                    techName
            ));
        }
        return csv.toString();
    }

    public String exportInstallationsCSV() {
        List<Installation> installations = installationRepository.findAll();
        StringBuilder csv = new StringBuilder();
        csv.append("ID,Project Number,Client Name,Lift Model,Location,Status,Contract Value,Progress %\n");
        
        for (Installation installation : installations) {
            csv.append(String.format("%d,\"%s\",\"%s\",\"%s\",\"%s\",\"%s\",%f,%d\n",
                    installation.getId(),
                    installation.getProjectNumber(),
                    installation.getClient().getCompanyName(),
                    installation.getLiftModel(),
                    installation.getLocation(),
                    installation.getStatus(),
                    installation.getContractValue() != null ? installation.getContractValue() : 0,
                    installation.getProgressPercentage()
            ));
        }
        return csv.toString();
    }

    public String exportDashboardSummaryCSV() {
        StringBuilder csv = new StringBuilder();
        csv.append("Metric,Value\n");
        csv.append(String.format("Total Clients,%d\n", clientRepository.count()));
        csv.append(String.format("Active AMC Contracts,%d\n", 
                amcContractRepository.countByStatus(AmcContract.AmcStatus.ACTIVE)));
        csv.append(String.format("Pending Breakdowns,%d\n", 
                breakdownRepository.countByStatus(Breakdown.BreakdownStatus.PENDING)));
        csv.append(String.format("Total Installations,%d\n", installationRepository.count()));
        csv.append(String.format("Completed Installations,%d\n", 
                installationRepository.countByStatus(Installation.InstallationStatus.COMPLETED)));
        csv.append(String.format("Available Technicians,%d\n", 
                technicianRepository.findAvailableTechnicians().size()));
        
        return csv.toString();
    }
}
