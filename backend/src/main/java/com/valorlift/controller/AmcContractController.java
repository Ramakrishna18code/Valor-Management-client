package com.valorlift.controller;

import com.valorlift.dto.AmcContractRequest;
import com.valorlift.dto.AmcContractResponse;
import com.valorlift.dto.ApiResponse;
import com.valorlift.service.AmcContractService;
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

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/amc-contracts")
@Tag(name = "AMC Contracts", description = "Annual Maintenance Contract management endpoints")
@SecurityRequirement(name = "bearer-jwt")
public class AmcContractController {

    @Autowired
    private AmcContractService amcContractService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER')")
    @Operation(summary = "Create AMC contract", description = "Create new AMC contract with auto 12+1 months calculation")
    public ResponseEntity<ApiResponse<AmcContractResponse>> createAmcContract(@Valid @RequestBody AmcContractRequest request) {
        AmcContractResponse response = amcContractService.createAmcContract(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(response, "AMC contract created successfully"));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER') or hasRole('CLIENT')")
    @Operation(summary = "Get all AMC contracts", description = "Retrieve all AMC contracts with pagination")
    public ResponseEntity<ApiResponse<Page<AmcContractResponse>>> getAllAmcContracts(
            Principal principal,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<AmcContractResponse> response = amcContractService.getAllAmcContracts(pageable);
        return ResponseEntity.ok(ApiResponse.success(response, "AMC contracts retrieved successfully"));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER') or hasRole('CLIENT')")
    @Operation(summary = "Get AMC contract by ID", description = "Retrieve AMC contract details")
    public ResponseEntity<ApiResponse<AmcContractResponse>> getAmcContractById(@PathVariable Long id) {
        AmcContractResponse response = amcContractService.getAmcContractById(id);
        return ResponseEntity.ok(ApiResponse.success(response, "AMC contract retrieved successfully"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER')")
    @Operation(summary = "Update AMC contract", description = "Update AMC contract details")
    public ResponseEntity<ApiResponse<AmcContractResponse>> updateAmcContract(
            @PathVariable Long id,
            @Valid @RequestBody AmcContractRequest request) {
        AmcContractResponse response = amcContractService.updateAmcContract(id, request);
        return ResponseEntity.ok(ApiResponse.success(response, "AMC contract updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER')")
    @Operation(summary = "Delete AMC contract", description = "Delete AMC contract")
    public ResponseEntity<ApiResponse<Void>> deleteAmcContract(@PathVariable Long id) {
        amcContractService.deleteAmcContract(id);
        return ResponseEntity.ok(ApiResponse.success(null, "AMC contract deleted successfully"));
    }

    @GetMapping("/status/{status}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER')")
    @Operation(summary = "Get AMC contracts by status", description = "Filter AMC contracts by status")
    public ResponseEntity<ApiResponse<Page<AmcContractResponse>>> getByStatus(
            @PathVariable String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<AmcContractResponse> response = amcContractService.getAmcContractsByStatus(status, pageable);
        return ResponseEntity.ok(ApiResponse.success(response, "AMC contracts retrieved successfully"));
    }

    @GetMapping("/expiring/list")
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER')")
    @Operation(summary = "Get expiring AMC contracts", description = "Get list of AMC contracts expiring within configured days")
    public ResponseEntity<ApiResponse<List<AmcContractResponse>>> getExpiringContracts() {
        List<AmcContractResponse> response = amcContractService.getExpiringContracts();
        return ResponseEntity.ok(ApiResponse.success(response, "Expiring contracts retrieved successfully"));
    }

    @PostMapping("/check-expiry")
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER')")
    @Operation(summary = "Check and send expiry alerts", description = "Check expiring contracts and send alerts")
    public ResponseEntity<ApiResponse<String>> checkExpiryAlerts() {
        amcContractService.checkAndSendExpiryAlerts();
        return ResponseEntity.ok(ApiResponse.success(null, "Expiry check completed and alerts sent"));
    }
}
