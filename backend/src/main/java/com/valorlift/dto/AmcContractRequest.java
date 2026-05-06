package com.valorlift.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AmcContractRequest {

    @NotBlank(message = "Contract number is required")
    private String contractNumber;

    @NotNull(message = "Client ID is required")
    private Long clientId;

    private String liftModel;

    private Integer capacityTonnes;

    private LocalDate installationDate;

    @NotNull(message = "AMC start date is required")
    private LocalDate amcStartDate;

    @NotNull(message = "AMC end date is required")
    private LocalDate amcEndDate;

    @NotNull(message = "Monthly charge is required")
    @DecimalMin("0.0")
    private Double monthlyCharge;

    private String coverageType;

    private Integer additionalMonths;

    private String notes;
}
