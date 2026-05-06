package com.valorlift.repository;

import com.valorlift.entity.Client;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ClientRepository extends JpaRepository<Client, Long> {
    Optional<Client> findByEmail(String email);
    
    Optional<Client> findByGstNumber(String gstNumber);
    
    List<Client> findByStatus(Client.ClientStatus status);
    
    List<Client> findByCityAndState(String city, String state);
    
    Page<Client> findByStatus(Client.ClientStatus status, Pageable pageable);
    
    @Query("SELECT c FROM Client c WHERE c.companyName LIKE %:searchTerm% OR c.email LIKE %:searchTerm% OR c.city LIKE %:searchTerm%")
    Page<Client> searchClients(@Param("searchTerm") String searchTerm, Pageable pageable);
    
    long countByStatus(Client.ClientStatus status);
}
