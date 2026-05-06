package com.valorlift.controller;

import com.valorlift.dto.DashboardKPI;
import com.valorlift.dto.ApiResponse;
import com.valorlift.service.DashboardService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/dashboard")
@Tag(name = "Dashboard", description = "Dashboard and KPI endpoints")
@SecurityRequirement(name = "bearer-jwt")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    @GetMapping("/kpi")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get dashboard KPIs", description = "Get key performance indicators for dashboard")
    public ResponseEntity<ApiResponse<DashboardKPI>> getDashboardKPI() {
        DashboardKPI kpi = dashboardService.getDashboardKPI();
        return ResponseEntity.ok(ApiResponse.success(kpi, "Dashboard KPI retrieved successfully"));
    }
}
