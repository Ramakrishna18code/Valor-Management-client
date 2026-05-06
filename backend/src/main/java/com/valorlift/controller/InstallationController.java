package com.valorlift.controller;

import com.valorlift.dto.ApiResponse;
import com.valorlift.dto.InstallationRequest;
import com.valorlift.dto.InstallationResponse;
import com.valorlift.entity.Installation;
import com.valorlift.service.InstallationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/installations")
@Tag(name = "Installations", description = "Installation project management endpoints")
@SecurityRequirement(name = "bearer-jwt")
public class InstallationController {

    @Autowired
    private InstallationService installationService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('INSTALLATION_MANAGER')")
    @Operation(summary = "Create installation", description = "Create a new installation project")
    public ResponseEntity<ApiResponse<InstallationResponse>> createInstallation(
            @Valid @RequestBody InstallationRequest request) {
        Installation installation = installationService.createInstallation(
                request.getProjectName(),
                request.getProjectNumber(),
                request.getLiftModel(),
                request.getCapacityTonnes(),
                request.getLocation(),
                request.getClientId(),
                request.getPlannedStartDate(),
                request.getContractValue(),
                request.getContractorName());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(mapToResponse(installation), "Installation created successfully"));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('INSTALLATION_MANAGER') or hasRole('SITE_ENGINEER') or hasRole('TECHNICIAN')")
    @Operation(summary = "Get installations", description = "Retrieve installations with pagination")
    public ResponseEntity<ApiResponse<Page<InstallationResponse>>> getAllInstallations(
            Principal principal,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<InstallationResponse> response = installationService.getAllInstallations(pageable)
                .map(this::mapToResponse);
        return ResponseEntity.ok(ApiResponse.success(response, "Installations retrieved successfully"));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('INSTALLATION_MANAGER') or hasRole('SITE_ENGINEER') or hasRole('TECHNICIAN')")
    @Operation(summary = "Get installation by ID", description = "Retrieve installation details")
    public ResponseEntity<ApiResponse<InstallationResponse>> getInstallationById(@PathVariable Long id) {
        Installation installation = installationService.getInstallationById(id);
        return ResponseEntity.ok(ApiResponse.success(mapToResponse(installation), "Installation retrieved successfully"));
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN') or hasRole('INSTALLATION_MANAGER') or hasRole('SITE_ENGINEER')")
    @Operation(summary = "Update installation status", description = "Update the status of an installation")
    public ResponseEntity<ApiResponse<InstallationResponse>> updateInstallationStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        Installation installation = installationService.updateInstallationStatus(id, status);
        return ResponseEntity.ok(ApiResponse.success(mapToResponse(installation), "Installation status updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('INSTALLATION_MANAGER')")
    @Operation(summary = "Delete installation", description = "Delete an installation record")
    public ResponseEntity<ApiResponse<Void>> deleteInstallation(@PathVariable Long id) {
        installationService.deleteInstallation(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Installation deleted successfully"));
    }

    @GetMapping("/status/{status}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('INSTALLATION_MANAGER') or hasRole('SITE_ENGINEER') or hasRole('TECHNICIAN')")
    @Operation(summary = "Get installations by status", description = "Filter installations by status")
    public ResponseEntity<ApiResponse<Page<InstallationResponse>>> getByStatus(
            @PathVariable String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<InstallationResponse> response = installationService.getInstallationsByStatus(status, pageable)
                .map(this::mapToResponse);
        return ResponseEntity.ok(ApiResponse.success(response, "Installations retrieved successfully"));
    }

    private InstallationResponse mapToResponse(Installation installation) {
        return InstallationResponse.builder()
                .id(installation.getId())
                .clientId(installation.getClient() != null ? installation.getClient().getId() : null)
                .clientName(installation.getClient() != null ? installation.getClient().getCompanyName() : null)
                .projectName(installation.getProjectName())
                .projectNumber(installation.getProjectNumber())
                .liftModel(installation.getLiftModel())
                .capacityTonnes(installation.getCapacityTonnes())
                .location(installation.getLocation())
                .plannedStartDate(installation.getPlannedStartDate())
                .actualStartDate(installation.getActualStartDate())
                .plannedCompletionDate(installation.getPlannedCompletionDate())
                .actualCompletionDate(installation.getActualCompletionDate())
                .status(installation.getStatus() != null ? installation.getStatus().name() : null)
                .assignedTechnicianName(installation.getAssignedTechnician() != null && installation.getAssignedTechnician().getUser() != null ?
                        installation.getAssignedTechnician().getUser().getFirstName() + " " + installation.getAssignedTechnician().getUser().getLastName() : null)
                .contractorName(installation.getContractorName())
                .contractValue(installation.getContractValue())
                .progressPercentage(installation.getProgressPercentage())
                .createdAt(installation.getCreatedAt())
                .updatedAt(installation.getUpdatedAt())
                .build();
    }
}
