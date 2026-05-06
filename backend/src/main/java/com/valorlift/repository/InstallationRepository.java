package com.valorlift.repository;

import com.valorlift.entity.Installation;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InstallationRepository extends JpaRepository<Installation, Long> {
    Optional<Installation> findByProjectNumber(String projectNumber);
    
    List<Installation> findByClientId(Long clientId);

    Page<Installation> findByAssignedTechnicianUserEmail(String email, Pageable pageable);
    
    List<Installation> findByStatus(Installation.InstallationStatus status);
    
    List<Installation> findByAssignedTechnicianId(Long technicianId);
    
    Page<Installation> findByStatus(Installation.InstallationStatus status, Pageable pageable);
    
    @Query("SELECT i FROM Installation i WHERE i.projectName LIKE %:searchTerm% OR i.location LIKE %:searchTerm%")
    Page<Installation> searchInstallations(@Param("searchTerm") String searchTerm, Pageable pageable);
    
    @Query("SELECT SUM(i.contractValue) FROM Installation i WHERE i.status = 'COMPLETED'")
    Double getTotalCompletedProjectValue();
    
    long countByStatus(Installation.InstallationStatus status);
}
