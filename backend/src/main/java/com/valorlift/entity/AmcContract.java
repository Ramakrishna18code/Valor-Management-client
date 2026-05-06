package com.valorlift.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "amc_contracts")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AmcContract {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "client_id", nullable = false)
    private Client client;

    @Column(nullable = false, unique = true, length = 30)
    private String contractNumber;

    @Column(length = 100)
    private String liftModel;

    private Integer capacityTonnes;

    private LocalDate installationDate;

    @Column(nullable = false)
    private LocalDate amcStartDate;

    @Column(nullable = false)
    private LocalDate amcEndDate;

    @Column(nullable = false)
    @Builder.Default
    private Integer additionalMonths = 1;

    @Column(nullable = false)
    @Builder.Default
    private Integer totalAmcMonths = 13;

    @Column(nullable = false)
    private Double monthlyCharge;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private CoverageType coverageType = CoverageType.STANDARD;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private AmcStatus status = AmcStatus.ACTIVE;

    @Column(nullable = false)
    @Builder.Default
    private Boolean expiryAlertSent = false;

    @Column(columnDefinition = "TEXT")
    private String notes;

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

    public enum AmcStatus {
        ACTIVE, EXPIRED, RENEWAL_DUE, SUSPENDED
    }

    public enum CoverageType {
        BASIC, STANDARD, PREMIUM
    }
}
