package com.valorlift.controller;

import com.valorlift.service.ExportService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/export")
@Tag(name = "Export", description = "Data export endpoints")
@SecurityRequirement(name = "bearer-jwt")
public class ExportController {

    @Autowired
    private ExportService exportService;

    @GetMapping("/clients/csv")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Export clients to CSV", description = "Export all clients data as CSV file")
    public ResponseEntity<byte[]> exportClientsCSV() {
        String csv = exportService.exportClientsCSV();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=clients.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csv.getBytes());
    }

    @GetMapping("/amc-contracts/csv")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Export AMC contracts to CSV", description = "Export all AMC contracts data as CSV file")
    public ResponseEntity<byte[]> exportAMCContractsCSV() {
        String csv = exportService.exportAMCContractsCSV();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=amc-contracts.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csv.getBytes());
    }

    @GetMapping("/breakdowns/csv")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Export breakdowns to CSV", description = "Export all breakdowns data as CSV file")
    public ResponseEntity<byte[]> exportBreakdownsCSV() {
        String csv = exportService.exportBreakdownsCSV();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=breakdowns.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csv.getBytes());
    }

    @GetMapping("/installations/csv")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Export installations to CSV", description = "Export all installations data as CSV file")
    public ResponseEntity<byte[]> exportInstallationsCSV() {
        String csv = exportService.exportInstallationsCSV();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=installations.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csv.getBytes());
    }

    @GetMapping("/dashboard-summary/csv")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Export dashboard summary to CSV", description = "Export dashboard KPI metrics as CSV file")
    public ResponseEntity<byte[]> exportDashboardSummaryCSV() {
        String csv = exportService.exportDashboardSummaryCSV();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=dashboard-summary.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csv.getBytes());
    }
}
