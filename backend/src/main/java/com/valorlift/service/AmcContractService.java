package com.valorlift.service;

import com.valorlift.dto.AmcContractRequest;
import com.valorlift.dto.AmcContractResponse;
import com.valorlift.entity.AmcContract;
import com.valorlift.entity.Client;
import com.valorlift.exception.BadRequestException;
import com.valorlift.exception.ResourceNotFoundException;
import com.valorlift.repository.AmcContractRepository;
import com.valorlift.repository.ClientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class AmcContractService {

    @Autowired
    private AmcContractRepository amcContractRepository;

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private NotificationService notificationService;

    @Value("${amc.expiry-alert-days:30}")
    private int expiryAlertDays;

    public AmcContractResponse createAmcContract(AmcContractRequest request) {
        Client client = clientRepository.findById(request.getClientId())
                .orElseThrow(() -> new ResourceNotFoundException("Client not found"));

        if (request.getAmcEndDate().isBefore(request.getAmcStartDate())) {
            throw new BadRequestException("AMC end date must be after start date");
        }

        // Auto-calculate 12 + 1 months
        LocalDate calculatedEndDate = request.getAmcStartDate().plusMonths(12);
        if (request.getAdditionalMonths() != null && request.getAdditionalMonths() > 0) {
            calculatedEndDate = calculatedEndDate.plusMonths(request.getAdditionalMonths());
        }

        AmcContract contract = AmcContract.builder()
                .client(client)
                .contractNumber(request.getContractNumber())
                .liftModel(request.getLiftModel())
                .capacityTonnes(request.getCapacityTonnes())
                .installationDate(request.getInstallationDate())
                .amcStartDate(request.getAmcStartDate())
                .amcEndDate(calculatedEndDate)
                .monthlyCharge(request.getMonthlyCharge())
                .coverageType(AmcContract.CoverageType.valueOf(request.getCoverageType() != null ? request.getCoverageType() : "STANDARD"))
                .additionalMonths(request.getAdditionalMonths() != null ? request.getAdditionalMonths() : 1)
                .totalAmcMonths(13)
                .status(AmcContract.AmcStatus.ACTIVE)
                .notes(request.getNotes())
                .build();

        AmcContract saved = amcContractRepository.save(contract);
        return mapToResponse(saved);
    }

    public AmcContractResponse updateAmcContract(Long contractId, AmcContractRequest request) {
        AmcContract contract = amcContractRepository.findById(contractId)
                .orElseThrow(() -> new ResourceNotFoundException("AMC Contract not found"));

        contract.setContractNumber(request.getContractNumber());
        contract.setLiftModel(request.getLiftModel());
        contract.setCapacityTonnes(request.getCapacityTonnes());
        contract.setInstallationDate(request.getInstallationDate());
        contract.setAmcStartDate(request.getAmcStartDate());
        contract.setAmcEndDate(request.getAmcEndDate());
        contract.setMonthlyCharge(request.getMonthlyCharge());
        contract.setNotes(request.getNotes());

        AmcContract updated = amcContractRepository.save(contract);
        return mapToResponse(updated);
    }

    public AmcContractResponse getAmcContractById(Long contractId) {
        AmcContract contract = amcContractRepository.findById(contractId)
                .orElseThrow(() -> new ResourceNotFoundException("AMC Contract not found"));
        return mapToResponse(contract);
    }

    public Page<AmcContractResponse> getAllAmcContracts(Pageable pageable) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        boolean isAdmin = authentication != null && authentication.getAuthorities().stream()
            .anyMatch(authority -> authority.getAuthority().equals("ROLE_ADMIN"));

        Page<AmcContract> contracts = isAdmin
            ? amcContractRepository.findAll(pageable)
            : amcContractRepository.findByClientUserEmail(authentication.getName(), pageable);

        return contracts.map(this::mapToResponse);
    }

    public Page<AmcContractResponse> getAmcContractsByStatus(String status, Pageable pageable) {
        return amcContractRepository.findByStatus(AmcContract.AmcStatus.valueOf(status), pageable)
                .map(this::mapToResponse);
    }

    public List<AmcContractResponse> getExpiringContracts() {
        LocalDate expiryDate = LocalDate.now().plusDays(expiryAlertDays);
        return amcContractRepository.findExpiringContracts(expiryDate)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public void checkAndSendExpiryAlerts() {
        LocalDate expiryDate = LocalDate.now().plusDays(expiryAlertDays);
        List<AmcContract> expiringContracts = amcContractRepository.findExpiringContracts(expiryDate);

        for (AmcContract contract : expiringContracts) {
            if (!contract.getExpiryAlertSent()) {
                notificationService.sendAmcExpiryAlert(contract);
                contract.setExpiryAlertSent(true);
                amcContractRepository.save(contract);
            }
        }
    }

    public void deleteAmcContract(Long contractId) {
        AmcContract contract = amcContractRepository.findById(contractId)
                .orElseThrow(() -> new ResourceNotFoundException("AMC Contract not found"));
        amcContractRepository.delete(contract);
    }

    public long getActiveAmcCount() {
        return amcContractRepository.countByStatus(AmcContract.AmcStatus.ACTIVE);
    }

    private int calculateDaysUntilExpiry(LocalDate endDate) {
        if (endDate == null) {
            return 0;
        }
        long days = ChronoUnit.DAYS.between(LocalDate.now(), endDate);
        return (int) Math.max(days, 0);
    }

    private AmcContractResponse mapToResponse(AmcContract contract) {
        return AmcContractResponse.builder()
                .id(contract.getId())
                .clientId(contract.getClient().getId())
                .contractNumber(contract.getContractNumber())
                .liftModel(contract.getLiftModel())
                .capacityTonnes(contract.getCapacityTonnes())
                .installationDate(contract.getInstallationDate())
                .amcStartDate(contract.getAmcStartDate())
                .amcEndDate(contract.getAmcEndDate())
                .monthlyCharge(contract.getMonthlyCharge())
                .coverageType(contract.getCoverageType().toString())
                .status(contract.getStatus().toString())
                .totalAmcMonths(contract.getTotalAmcMonths())
                .additionalMonths(contract.getAdditionalMonths())
                .daysUntilExpiry(calculateDaysUntilExpiry(contract.getAmcEndDate()))
                .expiryAlertSent(contract.getExpiryAlertSent())
                .notes(contract.getNotes())
                .createdAt(contract.getCreatedAt())
                .updatedAt(contract.getUpdatedAt())
                .build();
    }
}
