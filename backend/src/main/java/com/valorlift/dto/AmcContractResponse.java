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
public class AmcContractResponse {
    private Long id;
    private Long clientId;
    private String contractNumber;
    private String liftModel;
    private Integer capacityTonnes;
    private LocalDate installationDate;
    private LocalDate amcStartDate;
    private LocalDate amcEndDate;
    private Double monthlyCharge;
    private String coverageType;
    private String status;
    private Integer totalAmcMonths;
    private Integer additionalMonths;
    private Integer daysUntilExpiry;
    private Boolean expiryAlertSent;
    private String notes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
