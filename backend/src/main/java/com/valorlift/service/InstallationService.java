package com.valorlift.service;

import com.valorlift.entity.Installation;
import com.valorlift.entity.Client;
import com.valorlift.entity.Technician;
import com.valorlift.exception.ResourceNotFoundException;
import com.valorlift.repository.InstallationRepository;
import com.valorlift.repository.ClientRepository;
import com.valorlift.repository.TechnicianRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Service
@Transactional
public class InstallationService {

    @Autowired
    private InstallationRepository installationRepository;

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private TechnicianRepository technicianRepository;

    @Autowired
    private NotificationService notificationService;

    public Installation createInstallation(String projectName, String projectNumber, String liftModel,
                                          Integer capacityTonnes, String location, Long clientId, 
                                          LocalDate plannedStartDate, Double contractValue, String contractorName) {
        Client client = clientRepository.findById(clientId)
                .orElseThrow(() -> new ResourceNotFoundException("Client not found"));

        Installation installation = Installation.builder()
                .client(client)
                .projectName(projectName)
                .projectNumber(projectNumber)
                .liftModel(liftModel)
                .capacityTonnes(capacityTonnes)
                .location(location)
                .plannedStartDate(plannedStartDate)
                .status(Installation.InstallationStatus.PLANNED)
                .contractValue(contractValue)
                .contractorName(contractorName)
                .progressPercentage(0)
                .build();

        return installationRepository.save(installation);
    }

    public Installation updateInstallationStatus(Long installationId, String status) {
        Installation installation = installationRepository.findById(installationId)
                .orElseThrow(() -> new ResourceNotFoundException("Installation not found"));

        Installation.InstallationStatus newStatus = Installation.InstallationStatus.valueOf(status);
        installation.setStatus(newStatus);

        if (newStatus == Installation.InstallationStatus.ONGOING) {
            installation.setActualStartDate(LocalDate.now());
            notificationService.sendInstallationUpdate(installation.getProjectName(), "Installation has started", installationId);
        } else if (newStatus == Installation.InstallationStatus.COMPLETED) {
            installation.setActualCompletionDate(LocalDate.now());
            installation.setProgressPercentage(100);
            notificationService.sendInstallationUpdate(installation.getProjectName(), "Installation completed", installationId);
        }

        return installationRepository.save(installation);
    }

    public Installation updateInstallationProgress(Long installationId, Integer progressPercentage) {
        Installation installation = installationRepository.findById(installationId)
                .orElseThrow(() -> new ResourceNotFoundException("Installation not found"));

        installation.setProgressPercentage(progressPercentage);
        return installationRepository.save(installation);
    }

    public Installation assignTechnicianToInstallation(Long installationId, Long technicianId) {
        Installation installation = installationRepository.findById(installationId)
                .orElseThrow(() -> new ResourceNotFoundException("Installation not found"));

        Technician technician = technicianRepository.findById(technicianId)
                .orElseThrow(() -> new ResourceNotFoundException("Technician not found"));

        installation.setAssignedTechnician(technician);
        return installationRepository.save(installation);
    }

    public Installation getInstallationById(Long installationId) {
        return installationRepository.findById(installationId)
                .orElseThrow(() -> new ResourceNotFoundException("Installation not found"));
    }

    public Page<Installation> getAllInstallations(Pageable pageable) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        boolean isAdmin = authentication != null && authentication.getAuthorities().stream()
            .anyMatch(authority -> authority.getAuthority().equals("ROLE_ADMIN"));

        return isAdmin
            ? installationRepository.findAll(pageable)
            : installationRepository.findByAssignedTechnicianUserEmail(authentication.getName(), pageable);
    }

    public Page<Installation> getInstallationsByStatus(String status, Pageable pageable) {
        return installationRepository.findByStatus(Installation.InstallationStatus.valueOf(status), pageable);
    }

    public void deleteInstallation(Long installationId) {
        Installation installation = installationRepository.findById(installationId)
                .orElseThrow(() -> new ResourceNotFoundException("Installation not found"));
        installationRepository.delete(installation);
    }

    public long getTotalInstallations() {
        return installationRepository.count();
    }

    public long getCompletedInstallations() {
        return installationRepository.countByStatus(Installation.InstallationStatus.COMPLETED);
    }
}
