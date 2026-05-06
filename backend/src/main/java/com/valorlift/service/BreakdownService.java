package com.valorlift.service;

import com.valorlift.dto.BreakdownRequest;
import com.valorlift.dto.BreakdownResponse;
import com.valorlift.entity.Breakdown;
import com.valorlift.entity.Client;
import com.valorlift.entity.Technician;
import com.valorlift.entity.AmcContract;
import com.valorlift.exception.ResourceNotFoundException;
import com.valorlift.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@Transactional
public class BreakdownService {

    @Autowired
    private BreakdownRepository breakdownRepository;

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private TechnicianRepository technicianRepository;

    @Autowired
    private AmcContractRepository amcContractRepository;

    @Autowired
    private NotificationService notificationService;

    public BreakdownResponse createBreakdown(BreakdownRequest request) {
        Client client = clientRepository.findById(request.getClientId())
                .orElseThrow(() -> new ResourceNotFoundException("Client not found"));

        AmcContract amcContract = null;
        if (request.getAmcContractId() != null) {
            amcContract = amcContractRepository.findById(request.getAmcContractId()).orElse(null);
        }

        String ticketNumber = "BRK-" + System.currentTimeMillis();

        Breakdown breakdown = Breakdown.builder()
                .client(client)
                .amcContract(amcContract)
                .ticketNumber(ticketNumber)
                .reportedBy(request.getReportedBy())
                .reportedDate(LocalDateTime.now())
                .complaintDescription(request.getComplaintDescription())
                .location(request.getLocation())
                .priority(Breakdown.Priority.valueOf(request.getPriority() != null ? request.getPriority() : "MEDIUM"))
                .status(Breakdown.BreakdownStatus.PENDING)
                .isAmcCovered(amcContract != null)
                .build();

        Breakdown saved = breakdownRepository.save(breakdown);
        return mapToResponse(saved);
    }

    public BreakdownResponse assignTechnician(Long breakdownId, Long technicianId) {
        Breakdown breakdown = breakdownRepository.findById(breakdownId)
                .orElseThrow(() -> new ResourceNotFoundException("Breakdown not found"));

        Technician technician = technicianRepository.findById(technicianId)
                .orElseThrow(() -> new ResourceNotFoundException("Technician not found"));

        breakdown.setAssignedTechnician(technician);
        breakdown.setAssignedDate(LocalDateTime.now());
        breakdown.setStatus(Breakdown.BreakdownStatus.ASSIGNED);

        // Increase technician workload
        technician.setCurrentWorkload(technician.getCurrentWorkload() + 1);
        technicianRepository.save(technician);

        // Send notification
        notificationService.sendBreakdownAssignmentAlert(breakdown.getTicketNumber(), technicianId, breakdownId);

        Breakdown updated = breakdownRepository.save(breakdown);
        return mapToResponse(updated);
    }

    public BreakdownResponse updateBreakdownStatus(Long breakdownId, String status) {
        Breakdown breakdown = breakdownRepository.findById(breakdownId)
                .orElseThrow(() -> new ResourceNotFoundException("Breakdown not found"));

        Breakdown.BreakdownStatus newStatus = Breakdown.BreakdownStatus.valueOf(status);
        breakdown.setStatus(newStatus);

        if (newStatus == Breakdown.BreakdownStatus.IN_PROGRESS) {
            // Calculate response time
            long responseTimeMinutes = java.time.temporal.ChronoUnit.MINUTES.between(breakdown.getReportedDate(), LocalDateTime.now());
            breakdown.setResponseTimeMinutes((int) responseTimeMinutes);
        } else if (newStatus == Breakdown.BreakdownStatus.COMPLETED) {
            breakdown.setCompletionDate(LocalDateTime.now());
            // Calculate resolution time
            long resolutionTimeMinutes = java.time.temporal.ChronoUnit.MINUTES.between(breakdown.getReportedDate(), LocalDateTime.now());
            breakdown.setResolutionTimeMinutes((int) resolutionTimeMinutes);

            // Decrease technician workload
            if (breakdown.getAssignedTechnician() != null) {
                Technician technician = breakdown.getAssignedTechnician();
                technician.setCurrentWorkload(Math.max(0, technician.getCurrentWorkload() - 1));
                technicianRepository.save(technician);
            }
        }

        Breakdown updated = breakdownRepository.save(breakdown);
        return mapToResponse(updated);
    }

    public BreakdownResponse updateBreakdownNotes(Long breakdownId, String resolutionNotes, String sparePartsUsed) {
        Breakdown breakdown = breakdownRepository.findById(breakdownId)
                .orElseThrow(() -> new ResourceNotFoundException("Breakdown not found"));

        breakdown.setResolutionNotes(resolutionNotes);
        breakdown.setSparePartsUsed(sparePartsUsed);

        Breakdown updated = breakdownRepository.save(breakdown);
        return mapToResponse(updated);
    }

    public BreakdownResponse getBreakdownById(Long breakdownId) {
        Breakdown breakdown = breakdownRepository.findById(breakdownId)
                .orElseThrow(() -> new ResourceNotFoundException("Breakdown not found"));
        return mapToResponse(breakdown);
    }

    public Page<BreakdownResponse> getAllBreakdowns(Pageable pageable) {
        return breakdownRepository.findAll(pageable)
                .map(this::mapToResponse);
    }

    public Page<BreakdownResponse> getBreakdownsByStatus(String status, Pageable pageable) {
        return breakdownRepository.findByStatus(Breakdown.BreakdownStatus.valueOf(status), pageable)
                .map(this::mapToResponse);
    }

    public Page<BreakdownResponse> getBreakdownsByTechnician(Long technicianId, Pageable pageable) {
        return breakdownRepository.findByAssignedTechnicianId(technicianId, pageable)
                .map(this::mapToResponse);
    }

    public Page<BreakdownResponse> getBreakdownsByClient(Long clientId, Pageable pageable) {
        return breakdownRepository.findByClientId(clientId, pageable)
                .map(this::mapToResponse);
    }

    public void deleteBreakdown(Long breakdownId) {
        Breakdown breakdown = breakdownRepository.findById(breakdownId)
                .orElseThrow(() -> new ResourceNotFoundException("Breakdown not found"));
        breakdownRepository.delete(breakdown);
    }

    public long getPendingBreakdownsCount() {
        return breakdownRepository.countByStatus(Breakdown.BreakdownStatus.PENDING);
    }

    private BreakdownResponse mapToResponse(Breakdown breakdown) {
        return BreakdownResponse.builder()
                .id(breakdown.getId())
                .clientId(breakdown.getClient().getId())
                .amcContractId(breakdown.getAmcContract() != null ? breakdown.getAmcContract().getId() : null)
                .ticketNumber(breakdown.getTicketNumber())
                .reportedBy(breakdown.getReportedBy())
                .reportedDate(breakdown.getReportedDate())
                .complaintDescription(breakdown.getComplaintDescription())
                .location(breakdown.getLocation())
                .priority(breakdown.getPriority().toString())
                .status(breakdown.getStatus().toString())
                .assignedTechnicianId(breakdown.getAssignedTechnician() != null ? breakdown.getAssignedTechnician().getId() : null)
                .assignedDate(breakdown.getAssignedDate())
                .completionDate(breakdown.getCompletionDate())
                .resolutionNotes(breakdown.getResolutionNotes())
                .sparePartsUsed(breakdown.getSparePartsUsed())
                .responseTimeMinutes(breakdown.getResponseTimeMinutes())
                .resolutionTimeMinutes(breakdown.getResolutionTimeMinutes())
                .isAmcCovered(breakdown.getIsAmcCovered())
                .createdAt(breakdown.getCreatedAt())
                .updatedAt(breakdown.getUpdatedAt())
                .build();
    }
}
