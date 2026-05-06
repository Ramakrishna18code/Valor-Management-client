package com.valorlift.repository;

import com.valorlift.entity.Technician;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TechnicianRepository extends JpaRepository<Technician, Long> {
    Optional<Technician> findByEmployeeId(String employeeId);
    
    Optional<Technician> findByUserId(Long userId);
    
    List<Technician> findByAvailabilityStatus(Technician.AvailabilityStatus status);
    
    List<Technician> findByIsVerifiedTrue();
    
    Page<Technician> findByAvailabilityStatus(Technician.AvailabilityStatus status, Pageable pageable);
    
    @Query("SELECT t FROM Technician t WHERE t.specialization LIKE %:searchTerm% OR t.skillTags LIKE %:searchTerm%")
    Page<Technician> searchTechnicians(@Param("searchTerm") String searchTerm, Pageable pageable);
    
    @Query("SELECT t FROM Technician t WHERE t.currentWorkload < t.maxDailyAssignments")
    List<Technician> findAvailableTechnicians();
}
