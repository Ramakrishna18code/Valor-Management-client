package com.valorlift.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InstallationResponse {
    private Long id;
    private Long clientId;
    private String clientName;
    private String projectName;
    private String projectNumber;
    private String liftModel;
    private Integer capacityTonnes;
    private String location;
    private LocalDate plannedStartDate;
    private LocalDate actualStartDate;
    private LocalDate plannedCompletionDate;
    private LocalDate actualCompletionDate;
    private String status;
    private String assignedTechnicianName;
    private String contractorName;
    private Double contractValue;
    private Integer progressPercentage;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
