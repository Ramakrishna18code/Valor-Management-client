-- Valor Lift Services Database Schema
-- Created: 2026-04-29
-- MySQL Version: 8.0+

-- Create Database
CREATE DATABASE IF NOT EXISTS valor_lift_db;
USE valor_lift_db;

-- ============================================================================
-- USERS TABLE (Base user table for login)
-- ============================================================================
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    phone VARCHAR(20),
    role ENUM('ADMIN', 'TECHNICIAN', 'CLIENT') NOT NULL DEFAULT 'CLIENT',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_is_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- CLIENTS TABLE
-- ============================================================================
CREATE TABLE clients (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT,
    company_name VARCHAR(150) NOT NULL,
    contact_person VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address VARCHAR(255) NOT NULL,
    city VARCHAR(50) NOT NULL,
    state VARCHAR(50) NOT NULL,
    postal_code VARCHAR(10),
    gst_number VARCHAR(20) UNIQUE,
    status ENUM('ACTIVE', 'INACTIVE', 'SUSPENDED') DEFAULT 'ACTIVE',
    monthly_service_charge DECIMAL(10, 2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_company_name (company_name),
    INDEX idx_status (status),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TECHNICIANS TABLE
-- ============================================================================
CREATE TABLE technicians (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL UNIQUE,
    employee_id VARCHAR(20) UNIQUE NOT NULL,
    specialization VARCHAR(100),
    experience_years INT DEFAULT 0,
    availability_status ENUM('AVAILABLE', 'BUSY', 'ON_LEAVE') DEFAULT 'AVAILABLE',
    current_workload INT DEFAULT 0,
    max_daily_assignments INT DEFAULT 5,
    skill_tags VARCHAR(255),
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_availability_status (availability_status),
    INDEX idx_employee_id (employee_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- AMC CONTRACTS TABLE
-- ============================================================================
CREATE TABLE amc_contracts (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    client_id BIGINT NOT NULL,
    contract_number VARCHAR(30) UNIQUE NOT NULL,
    lift_model VARCHAR(100),
    capacity_tonnes INT,
    installation_date DATE,
    amc_start_date DATE NOT NULL,
    amc_end_date DATE NOT NULL,
    additional_months INT DEFAULT 1,
    total_amc_months INT DEFAULT 13,
    monthly_charge DECIMAL(10, 2) NOT NULL,
    coverage_type ENUM('BASIC', 'STANDARD', 'PREMIUM') DEFAULT 'STANDARD',
    status ENUM('ACTIVE', 'EXPIRED', 'RENEWAL_DUE', 'SUSPENDED') DEFAULT 'ACTIVE',
    expiry_alert_sent BOOLEAN DEFAULT FALSE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    INDEX idx_contract_number (contract_number),
    INDEX idx_client_id (client_id),
    INDEX idx_amc_end_date (amc_end_date),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- BREAKDOWNS TABLE
-- ============================================================================
CREATE TABLE breakdowns (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    client_id BIGINT NOT NULL,
    amc_contract_id BIGINT,
    ticket_number VARCHAR(30) UNIQUE NOT NULL,
    reported_by VARCHAR(100),
    reported_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    complaint_description TEXT NOT NULL,
    location VARCHAR(255),
    priority ENUM('LOW', 'MEDIUM', 'HIGH', 'CRITICAL') DEFAULT 'MEDIUM',
    status ENUM('PENDING', 'ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED') DEFAULT 'PENDING',
    assigned_technician_id BIGINT,
    assigned_date TIMESTAMP,
    completion_date TIMESTAMP,
    resolution_notes TEXT,
    spare_parts_used VARCHAR(255),
    response_time_minutes INT,
    resolution_time_minutes INT,
    is_amc_covered BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    FOREIGN KEY (amc_contract_id) REFERENCES amc_contracts(id) ON DELETE SET NULL,
    FOREIGN KEY (assigned_technician_id) REFERENCES technicians(id) ON DELETE SET NULL,
    INDEX idx_ticket_number (ticket_number),
    INDEX idx_client_id (client_id),
    INDEX idx_status (status),
    INDEX idx_assigned_technician_id (assigned_technician_id),
    INDEX idx_reported_date (reported_date),
    INDEX idx_priority (priority)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- INSTALLATIONS TABLE
-- ============================================================================
CREATE TABLE installations (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    client_id BIGINT NOT NULL,
    project_name VARCHAR(150) NOT NULL,
    project_number VARCHAR(30) UNIQUE NOT NULL,
    lift_model VARCHAR(100) NOT NULL,
    capacity_tonnes INT NOT NULL,
    location VARCHAR(255) NOT NULL,
    planned_start_date DATE,
    actual_start_date DATE,
    planned_completion_date DATE,
    actual_completion_date DATE,
    status ENUM('PLANNED', 'ONGOING', 'COMPLETED', 'ON_HOLD', 'CANCELLED') DEFAULT 'PLANNED',
    assigned_technician_id BIGINT,
    contractor_name VARCHAR(100),
    contract_value DECIMAL(12, 2),
    progress_percentage INT DEFAULT 0,
    completion_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_technician_id) REFERENCES technicians(id) ON DELETE SET NULL,
    INDEX idx_project_number (project_number),
    INDEX idx_client_id (client_id),
    INDEX idx_status (status),
    INDEX idx_assigned_technician_id (assigned_technician_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- ACTIVITY LOG TABLE (For audit trail)
-- ============================================================================
CREATE TABLE activity_logs (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT,
    action VARCHAR(255) NOT NULL,
    entity_type VARCHAR(50),
    entity_id BIGINT,
    old_value TEXT,
    new_value TEXT,
    ip_address VARCHAR(45),
    user_agent VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_entity_type (entity_type),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- NOTIFICATIONS TABLE
-- ============================================================================
CREATE TABLE notifications (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    notification_type ENUM('AMC_EXPIRY', 'BREAKDOWN_ASSIGNED', 'INSTALLATION_UPDATE', 'SYSTEM_ALERT') DEFAULT 'SYSTEM_ALERT',
    related_entity_type VARCHAR(50),
    related_entity_id BIGINT,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    read_at TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_is_read (is_read),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- EMAIL QUEUE TABLE (For SMTP integration)
-- ============================================================================
CREATE TABLE email_queue (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    recipient_email VARCHAR(100) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    body TEXT NOT NULL,
    email_type VARCHAR(50),
    status ENUM('PENDING', 'SENT', 'FAILED', 'RETRIED') DEFAULT 'PENDING',
    retry_count INT DEFAULT 0,
    sent_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- REPORTS TABLE (For report generation)
-- ============================================================================
CREATE TABLE reports (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    report_type ENUM('SERVICE_SUMMARY', 'AMC_STATUS', 'TECHNICIAN_PERFORMANCE', 'FINANCIAL') DEFAULT 'SERVICE_SUMMARY',
    generated_by BIGINT,
    from_date DATE,
    to_date DATE,
    file_path VARCHAR(255),
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (generated_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_report_type (report_type),
    INDEX idx_generated_at (generated_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- Insert Sample Data
-- ============================================================================

-- Admin User
INSERT INTO users (email, password, first_name, last_name, phone, role, is_active) 
VALUES ('admin@valorlift.com', '$2a$10$dXJ3SW6G7P50eS3rTmqqXOYvqqq5JPq1XDQxVQJpSC.qK4gW2nWNa', 'Admin', 'User', '9876543210', 'ADMIN', TRUE);

-- Technicians
INSERT INTO users (email, password, first_name, last_name, phone, role, is_active) 
VALUES 
('raj.patel@valorlift.com', '$2a$10$dXJ3SW6G7P50eS3rTmqqXOYvqqq5JPq1XDQxVQJpSC.qK4gW2nWNa', 'Raj', 'Patel', '9876543211', 'TECHNICIAN', TRUE),
('priya.sharma@valorlift.com', '$2a$10$dXJ3SW6G7P50eS3rTmqqXOYvqqq5JPq1XDQxVQJpSC.qK4gW2nWNa', 'Priya', 'Sharma', '9876543212', 'TECHNICIAN', TRUE),
('amit.gupta@valorlift.com', '$2a$10$dXJ3SW6G7P50eS3rTmqqXOYvqqq5JPq1XDQxVQJpSC.qK4gW2nWNa', 'Amit', 'Gupta', '9876543213', 'TECHNICIAN', TRUE);

-- Client User
INSERT INTO users (email, password, first_name, last_name, phone, role, is_active) 
VALUES ('client@corporation.com', '$2a$10$dXJ3SW6G7P50eS3rTmqqXOYvqqq5JPq1XDQxVQJpSC.qK4gW2nWNa', 'John', 'Doe', '9876543214', 'CLIENT', TRUE);

-- Sample Clients
INSERT INTO clients (user_id, company_name, contact_person, email, phone, address, city, state, postal_code, gst_number, status, monthly_service_charge)
VALUES 
(4, 'Mumbai Corporate Tower', 'Mr. Sharma', 'contact@mumbaitower.com', '9123456789', '123 Business Park, Bandra', 'Mumbai', 'Maharashtra', '400051', '27ABCDE1234F2Z5', 'ACTIVE', 50000),
(NULL, 'Delhi Enterprise Solutions', 'Ms. Verma', 'contact@delhibiz.com', '8123456789', '456 Corporate Blvd, Gurgaon', 'Delhi', 'Delhi', '110044', '27GHIJK5678L2Z5', 'ACTIVE', 45000),
(NULL, 'Bangalore Tech Hub', 'Mr. Singh', 'contact@bangtech.com', '8023456789', '789 Innovation Drive, Whitefield', 'Bangalore', 'Karnataka', '560066', '29MNOPQ9012R2Z5', 'ACTIVE', 55000);

-- Sample Technicians
INSERT INTO technicians (user_id, employee_id, specialization, experience_years, availability_status, skill_tags, is_verified)
VALUES 
(2, 'TECH001', 'Lift Maintenance & Repair', 8, 'AVAILABLE', 'Hydraulic, Electric, Installation', TRUE),
(3, 'TECH002', 'Mechanical Systems', 6, 'AVAILABLE', 'Gearbox, Rope, Pulley', TRUE),
(4, 'TECH003', 'Electrical & Safety Systems', 5, 'BUSY', 'Control Panel, Safety, Wiring', TRUE);

-- Sample AMC Contracts
INSERT INTO amc_contracts (client_id, contract_number, lift_model, capacity_tonnes, installation_date, amc_start_date, amc_end_date, additional_months, coverage_type, status)
VALUES 
(1, 'AMC-2024-001', 'Schindler 3100', 1000, '2024-01-15', '2024-01-15', '2025-02-15', 1, 'PREMIUM', 'ACTIVE'),
(2, 'AMC-2024-002', 'Otis Gen2', 1200, '2023-06-20', '2024-01-01', '2025-01-31', 1, 'STANDARD', 'ACTIVE'),
(3, 'AMC-2024-003', 'Kone MonoSpace', 800, '2024-03-10', '2024-03-10', '2025-04-10', 1, 'BASIC', 'ACTIVE');

-- Sample Breakdowns
INSERT INTO breakdowns (client_id, amc_contract_id, ticket_number, reported_by, complaint_description, location, priority, status, assigned_technician_id, is_amc_covered)
VALUES 
(1, 1, 'BRK-2026-001', 'Mr. Sharma', 'Lift not responding to call buttons', 'Floor 15', 'CRITICAL', 'ASSIGNED', 2, TRUE),
(2, 2, 'BRK-2026-002', 'Ms. Verma', 'Door sensor malfunction', 'Ground Floor', 'HIGH', 'PENDING', NULL, TRUE),
(3, 3, 'BRK-2026-003', 'Mr. Singh', 'Unusual noise during operation', 'All Floors', 'MEDIUM', 'IN_PROGRESS', 3, TRUE);

-- Sample Installations
INSERT INTO installations (client_id, project_name, project_number, lift_model, capacity_tonnes, location, planned_start_date, status, assigned_technician_id, contractor_name, contract_value, progress_percentage)
VALUES 
(1, 'New Corporate Office - North Wing', 'INST-2026-001', 'Schindler 3100', 1000, 'Mumbai', '2026-05-01', 'PLANNED', 2, 'BuildTech Solutions', 1500000, 0),
(2, 'Expansion Project - Phase 2', 'INST-2026-002', 'Otis Gen2', 1200, 'Delhi', '2026-06-15', 'ONGOING', 3, 'ConstructCo India', 1800000, 35);

-- Create indexes for common queries
CREATE INDEX idx_clients_city_state ON clients(city, state);
CREATE INDEX idx_breakdowns_status_date ON breakdowns(status, reported_date);
CREATE INDEX idx_amc_contracts_expiry ON amc_contracts(amc_end_date, status);
CREATE INDEX idx_installations_status_date ON installations(status, planned_start_date);
