package com.valorlift.controller;

import com.valorlift.dto.ClientRequest;
import com.valorlift.dto.ClientResponse;
import com.valorlift.dto.ApiResponse;
import com.valorlift.service.ClientService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/clients")
@Tag(name = "Clients", description = "Client management endpoints")
@SecurityRequirement(name = "bearer-jwt")
public class ClientController {

    @Autowired
    private ClientService clientService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Create client", description = "Create new client (Admin only)")
    public ResponseEntity<ApiResponse<ClientResponse>> createClient(@Valid @RequestBody ClientRequest request) {
        ClientResponse response = clientService.createClient(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(response, "Client created successfully"));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER') or hasRole('CLIENT')")
    @Operation(summary = "Get all clients", description = "Retrieve all clients with pagination")
    public ResponseEntity<ApiResponse<Page<ClientResponse>>> getAllClients(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<ClientResponse> response = clientService.getAllClients(pageable);
        return ResponseEntity.ok(ApiResponse.success(response, "Clients retrieved successfully"));
    }

    @GetMapping("/search")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Search clients", description = "Search clients by company name, email, or city")
    public ResponseEntity<ApiResponse<Page<ClientResponse>>> searchClients(
            @RequestParam String searchTerm,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<ClientResponse> response = clientService.searchClients(searchTerm, pageable);
        return ResponseEntity.ok(ApiResponse.success(response, "Search completed"));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER') or hasRole('CLIENT')")
    @Operation(summary = "Get client by ID", description = "Retrieve client details by ID")
    public ResponseEntity<ApiResponse<ClientResponse>> getClientById(@PathVariable Long id) {
        ClientResponse response = clientService.getClientById(id);
        return ResponseEntity.ok(ApiResponse.success(response, "Client retrieved successfully"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Update client", description = "Update client details")
    public ResponseEntity<ApiResponse<ClientResponse>> updateClient(
            @PathVariable Long id,
            @Valid @RequestBody ClientRequest request) {
        ClientResponse response = clientService.updateClient(id, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Client updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete client", description = "Delete client by ID")
    public ResponseEntity<ApiResponse<Void>> deleteClient(@PathVariable Long id) {
        clientService.deleteClient(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Client deleted successfully"));
    }

    @GetMapping("/status/{status}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('AMC_MANAGER')")
    @Operation(summary = "Get clients by status", description = "Retrieve clients filtered by status")
    public ResponseEntity<ApiResponse<Page<ClientResponse>>> getClientsByStatus(
            @PathVariable String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<ClientResponse> response = clientService.getClientsByStatus(status, pageable);
        return ResponseEntity.ok(ApiResponse.success(response, "Clients retrieved successfully"));
    }
}
