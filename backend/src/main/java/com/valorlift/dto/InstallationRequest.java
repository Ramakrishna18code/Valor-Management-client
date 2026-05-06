package com.valorlift.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InstallationRequest {

    @NotBlank
    private String projectName;

    @NotBlank
    private String projectNumber;

    @NotBlank
    private String liftModel;

    @NotNull
    private Integer capacityTonnes;

    @NotBlank
    private String location;

    @NotNull
    private Long clientId;

    private LocalDate plannedStartDate;

    private String contractorName;

    private Double contractValue;
}
