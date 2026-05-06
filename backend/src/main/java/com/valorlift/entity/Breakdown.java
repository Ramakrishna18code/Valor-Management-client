package com.valorlift.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "breakdowns")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Breakdown {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "client_id", nullable = false)
    private Client client;

    @ManyToOne
    @JoinColumn(name = "amc_contract_id")
    private AmcContract amcContract;

    @Column(nullable = false, unique = true, length = 30)
    private String ticketNumber;

    @Column(length = 100)
    private String reportedBy;

    @Column(nullable = false)
    private LocalDateTime reportedDate;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String complaintDescription;

    @Column(length = 255)
    private String location;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private Priority priority = Priority.MEDIUM;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private BreakdownStatus status = BreakdownStatus.PENDING;

    @ManyToOne
    @JoinColumn(name = "assigned_technician_id")
    private Technician assignedTechnician;

    private LocalDateTime assignedDate;

    private LocalDateTime completionDate;

    @Column(columnDefinition = "TEXT")
    private String resolutionNotes;

    @Column(length = 255)
    private String sparePartsUsed;

    private Integer responseTimeMinutes;

    private Integer resolutionTimeMinutes;

    @Column(nullable = false)
    @Builder.Default
    private Boolean isAmcCovered = true;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        reportedDate = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public enum BreakdownStatus {
        PENDING, ASSIGNED, IN_PROGRESS, COMPLETED, CANCELLED
    }

    public enum Priority {
        LOW, MEDIUM, HIGH, CRITICAL
    }
}
