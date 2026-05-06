package com.valorlift.controller;

import com.valorlift.dto.BreakdownRequest;
import com.valorlift.dto.BreakdownResponse;
import com.valorlift.dto.ApiResponse;
import com.valorlift.service.BreakdownService;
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

@RestController
@RequestMapping("/breakdowns")
@Tag(name = "Breakdowns", description = "Breakdown service management endpoints")
@SecurityRequirement(name = "bearer-jwt")
public class BreakdownController {

    @Autowired
    private BreakdownService breakdownService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER') or hasRole('CLIENT')")
    @Operation(summary = "Create breakdown complaint", description = "Create new breakdown complaint ticket")
    public ResponseEntity<ApiResponse<BreakdownResponse>> createBreakdown(@Valid @RequestBody BreakdownRequest request) {
        BreakdownResponse response = breakdownService.createBreakdown(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(response, "Breakdown complaint created successfully"));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER') or hasRole('TECHNICIAN')")
    @Operation(summary = "Get all breakdowns", description = "Retrieve all breakdown complaints with pagination")
    public ResponseEntity<ApiResponse<Page<BreakdownResponse>>> getAllBreakdowns(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<BreakdownResponse> response = breakdownService.getAllBreakdowns(pageable);
        return ResponseEntity.ok(ApiResponse.success(response, "Breakdowns retrieved successfully"));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER') or hasRole('TECHNICIAN')")
    @Operation(summary = "Get breakdown by ID", description = "Retrieve breakdown complaint details")
    public ResponseEntity<ApiResponse<BreakdownResponse>> getBreakdownById(@PathVariable Long id) {
        BreakdownResponse response = breakdownService.getBreakdownById(id);
        return ResponseEntity.ok(ApiResponse.success(response, "Breakdown retrieved successfully"));
    }

    @PutMapping("/{id}/assign")
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER')")
    @Operation(summary = "Assign technician", description = "Assign technician to breakdown complaint")
    public ResponseEntity<ApiResponse<BreakdownResponse>> assignTechnician(
            @PathVariable Long id,
            @RequestParam Long technicianId) {
        BreakdownResponse response = breakdownService.assignTechnician(id, technicianId);
        return ResponseEntity.ok(ApiResponse.success(response, "Technician assigned successfully"));
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER') or hasRole('TECHNICIAN')")
    @Operation(summary = "Update breakdown status", description = "Update status: PENDING, ASSIGNED, IN_PROGRESS, COMPLETED, CANCELLED")
    public ResponseEntity<ApiResponse<BreakdownResponse>> updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        BreakdownResponse response = breakdownService.updateBreakdownStatus(id, status);
        return ResponseEntity.ok(ApiResponse.success(response, "Status updated successfully"));
    }

    @PutMapping("/{id}/resolution")
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER') or hasRole('TECHNICIAN')")
    @Operation(summary = "Update resolution notes", description = "Add resolution notes and spare parts used")
    public ResponseEntity<ApiResponse<BreakdownResponse>> updateResolutionNotes(
            @PathVariable Long id,
            @RequestParam String resolutionNotes,
            @RequestParam(required = false) String sparePartsUsed) {
        BreakdownResponse response = breakdownService.updateBreakdownNotes(id, resolutionNotes, sparePartsUsed);
        return ResponseEntity.ok(ApiResponse.success(response, "Resolution notes updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER')")
    @Operation(summary = "Delete breakdown", description = "Delete breakdown complaint")
    public ResponseEntity<ApiResponse<Void>> deleteBreakdown(@PathVariable Long id) {
        breakdownService.deleteBreakdown(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Breakdown deleted successfully"));
    }

    @GetMapping("/status/{status}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER') or hasRole('TECHNICIAN')")
    @Operation(summary = "Get breakdowns by status", description = "Filter breakdowns by status")
    public ResponseEntity<ApiResponse<Page<BreakdownResponse>>> getByStatus(
            @PathVariable String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<BreakdownResponse> response = breakdownService.getBreakdownsByStatus(status, pageable);
        return ResponseEntity.ok(ApiResponse.success(response, "Breakdowns retrieved successfully"));
    }

    @GetMapping("/technician/{technicianId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER') or hasRole('TECHNICIAN')")
    @Operation(summary = "Get technician breakdowns", description = "Get breakdowns assigned to specific technician")
    public ResponseEntity<ApiResponse<Page<BreakdownResponse>>> getTechnicianBreakdowns(
            @PathVariable Long technicianId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<BreakdownResponse> response = breakdownService.getBreakdownsByTechnician(technicianId, pageable);
        return ResponseEntity.ok(ApiResponse.success(response, "Breakdowns retrieved successfully"));
    }

    @GetMapping("/client/{clientId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER') or hasRole('CLIENT')")
    @Operation(summary = "Get client breakdowns", description = "Get all breakdowns for specific client")
    public ResponseEntity<ApiResponse<Page<BreakdownResponse>>> getClientBreakdowns(
            @PathVariable Long clientId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<BreakdownResponse> response = breakdownService.getBreakdownsByClient(clientId, pageable);
        return ResponseEntity.ok(ApiResponse.success(response, "Breakdowns retrieved successfully"));
    }
}
