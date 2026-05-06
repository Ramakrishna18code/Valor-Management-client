package com.valorlift.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BreakdownResponse {
    private Long id;
    private Long clientId;
    private Long amcContractId;
    private String ticketNumber;
    private String reportedBy;
    private LocalDateTime reportedDate;
    private String complaintDescription;
    private String location;
    private String priority;
    private String status;
    private Long assignedTechnicianId;
    private LocalDateTime assignedDate;
    private LocalDateTime completionDate;
    private String resolutionNotes;
    private String sparePartsUsed;
    private Integer responseTimeMinutes;
    private Integer resolutionTimeMinutes;
    private Boolean isAmcCovered;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
