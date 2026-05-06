package com.valorlift.repository;

import com.valorlift.entity.AmcContract;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AmcContractRepository extends JpaRepository<AmcContract, Long> {
    Optional<AmcContract> findByContractNumber(String contractNumber);
    
    List<AmcContract> findByClientId(Long clientId);

    Page<AmcContract> findByClientUserEmail(String email, Pageable pageable);
    
    List<AmcContract> findByStatus(AmcContract.AmcStatus status);
    
    Page<AmcContract> findByStatus(AmcContract.AmcStatus status, Pageable pageable);
    
    @Query("SELECT a FROM AmcContract a WHERE a.amcEndDate <= :endDate AND a.status = 'ACTIVE'")
    List<AmcContract> findExpiringContracts(@Param("endDate") LocalDate endDate);
    
    @Query("SELECT a FROM AmcContract a WHERE a.amcEndDate BETWEEN :startDate AND :endDate")
    List<AmcContract> findContractsByDateRange(@Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate);
    
    long countByStatus(AmcContract.AmcStatus status);
}
