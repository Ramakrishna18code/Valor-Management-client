package com.valorlift.service;

import com.valorlift.dto.ClientRequest;
import com.valorlift.dto.ClientResponse;
import com.valorlift.entity.Client;
import com.valorlift.exception.ResourceNotFoundException;
import com.valorlift.repository.ClientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ClientService {

    @Autowired
    private ClientRepository clientRepository;

    public ClientResponse createClient(ClientRequest request) {
        Client client = Client.builder()
                .companyName(request.getCompanyName())
                .contactPerson(request.getContactPerson())
                .email(request.getEmail())
                .phone(request.getPhone())
                .address(request.getAddress())
                .city(request.getCity())
                .state(request.getState())
                .postalCode(request.getPostalCode())
                .gstNumber(request.getGstNumber())
                .monthlyServiceCharge(request.getMonthlyServiceCharge() != null ? request.getMonthlyServiceCharge() : 0.0)
                .status(Client.ClientStatus.ACTIVE)
                .build();

        Client saved = clientRepository.save(client);
        return mapToResponse(saved);
    }

    public ClientResponse updateClient(Long clientId, ClientRequest request) {
        Client client = clientRepository.findById(clientId)
                .orElseThrow(() -> new ResourceNotFoundException("Client not found with ID: " + clientId));

        client.setCompanyName(request.getCompanyName());
        client.setContactPerson(request.getContactPerson());
        client.setEmail(request.getEmail());
        client.setPhone(request.getPhone());
        client.setAddress(request.getAddress());
        client.setCity(request.getCity());
        client.setState(request.getState());
        client.setPostalCode(request.getPostalCode());
        client.setGstNumber(request.getGstNumber());
        client.setMonthlyServiceCharge(request.getMonthlyServiceCharge());
        if (request.getStatus() != null) {
            client.setStatus(Client.ClientStatus.valueOf(request.getStatus()));
        }

        Client updated = clientRepository.save(client);
        return mapToResponse(updated);
    }

    public ClientResponse getClientById(Long clientId) {
        Client client = clientRepository.findById(clientId)
                .orElseThrow(() -> new ResourceNotFoundException("Client not found with ID: " + clientId));
        return mapToResponse(client);
    }

    public Page<ClientResponse> getAllClients(Pageable pageable) {
        return clientRepository.findAll(pageable)
                .map(this::mapToResponse);
    }

    public Page<ClientResponse> searchClients(String searchTerm, Pageable pageable) {
        return clientRepository.searchClients(searchTerm, pageable)
                .map(this::mapToResponse);
    }

    public Page<ClientResponse> getClientsByStatus(String status, Pageable pageable) {
        return clientRepository.findByStatus(Client.ClientStatus.valueOf(status), pageable)
                .map(this::mapToResponse);
    }

    public void deleteClient(Long clientId) {
        Client client = clientRepository.findById(clientId)
                .orElseThrow(() -> new ResourceNotFoundException("Client not found with ID: " + clientId));
        clientRepository.delete(client);
    }

    public long getTotalClients() {
        return clientRepository.count();
    }

    public long getActiveClientsCount() {
        return clientRepository.countByStatus(Client.ClientStatus.ACTIVE);
    }

    private ClientResponse mapToResponse(Client client) {
        return ClientResponse.builder()
                .id(client.getId())
                .companyName(client.getCompanyName())
                .contactPerson(client.getContactPerson())
                .email(client.getEmail())
                .phone(client.getPhone())
                .address(client.getAddress())
                .city(client.getCity())
                .state(client.getState())
                .postalCode(client.getPostalCode())
                .gstNumber(client.getGstNumber())
                .monthlyServiceCharge(client.getMonthlyServiceCharge())
                .status(client.getStatus().toString())
                .createdAt(client.getCreatedAt())
                .updatedAt(client.getUpdatedAt())
                .build();
    }
}
