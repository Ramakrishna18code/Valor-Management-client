package com.valorlift.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "installations")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Installation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "client_id", nullable = false)
    private Client client;

    @Column(nullable = false, length = 150)
    private String projectName;

    @Column(nullable = false, unique = true, length = 30)
    private String projectNumber;

    @Column(nullable = false, length = 100)
    private String liftModel;

    @Column(nullable = false)
    private Integer capacityTonnes;

    @Column(nullable = false)
    private String location;

    private LocalDate plannedStartDate;

    private LocalDate actualStartDate;

    private LocalDate plannedCompletionDate;

    private LocalDate actualCompletionDate;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private InstallationStatus status = InstallationStatus.PLANNED;

    @ManyToOne
    @JoinColumn(name = "assigned_technician_id")
    private Technician assignedTechnician;

    @Column(length = 100)
    private String contractorName;

    private Double contractValue;

    @Column(nullable = false)
    @Builder.Default
    private Integer progressPercentage = 0;

    @Column(columnDefinition = "TEXT")
    private String completionNotes;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public enum InstallationStatus {
        PLANNED, ONGOING, COMPLETED, ON_HOLD, CANCELLED
    }
}
