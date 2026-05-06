package com.valorlift.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BreakdownRequest {

    @NotNull(message = "Client ID is required")
    private Long clientId;

    private Long amcContractId;

    @NotBlank(message = "Complaint description is required")
    private String complaintDescription;

    @NotBlank(message = "Location is required")
    private String location;

    private String priority;

    private String reportedBy;

    private Long assignedTechnicianId;

    private String status;
}
