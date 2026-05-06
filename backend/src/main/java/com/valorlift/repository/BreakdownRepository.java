package com.valorlift.repository;

import com.valorlift.entity.Breakdown;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface BreakdownRepository extends JpaRepository<Breakdown, Long> {
    Optional<Breakdown> findByTicketNumber(String ticketNumber);
    
    List<Breakdown> findByClientId(Long clientId);
    
    Page<Breakdown> findByClientId(Long clientId, Pageable pageable);
    
    List<Breakdown> findByStatus(Breakdown.BreakdownStatus status);
    
    List<Breakdown> findByAssignedTechnicianId(Long technicianId);
    
    Page<Breakdown> findByStatus(Breakdown.BreakdownStatus status, Pageable pageable);
    
    Page<Breakdown> findByAssignedTechnicianId(Long technicianId, Pageable pageable);
    
    @Query("SELECT b FROM Breakdown b WHERE b.reportedDate BETWEEN :startDate AND :endDate")
    List<Breakdown> findBreakdownsByDateRange(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT b FROM Breakdown b WHERE b.priority = :priority AND b.status != 'COMPLETED'")
    List<Breakdown> findPendingByPriority(@Param("priority") Breakdown.Priority priority);
    
    long countByStatus(Breakdown.BreakdownStatus status);
}
