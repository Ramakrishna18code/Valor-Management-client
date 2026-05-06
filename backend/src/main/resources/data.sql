-- Minimal seed data for local development (H2 in-memory)

-- Admin user (local profile uses NoOpPasswordEncoder so password is plain)
INSERT INTO users (id, email, password, first_name, last_name, phone, role, is_active, created_at, updated_at) VALUES
(1, 'admin@valorlift.com', 'password', 'Admin', 'User', '9999999999', 'ADMIN', TRUE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Sample client
INSERT INTO clients (id, company_name, contact_person, email, phone, address, city, state, postal_code, gst_number, monthly_service_charge, created_at, updated_at) VALUES
(1, 'Demo Client Co', 'Ramesh Rao', 'ramesh@demo.com', '9880001111', '12 Demo Street', 'Mumbai', 'Maharashtra', '400001', '29AAAPL1234A1Z9', 25000.00, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Sample AMC contract for client 1
INSERT INTO amc_contracts (id, client_id, contract_number, lift_model, capacity_tonnes, installation_date, amc_start_date, amc_end_date, additional_months, total_amc_months, monthly_charge, coverage_type, status, expiry_alert_sent, notes, created_at, updated_at) VALUES
(1, 1, 'AMC-DEMO-001', 'DemoLift 1000', 1000, '2026-01-10', '2026-02-01', '2027-02-01', 1, 13, 8000.00, 'STANDARD', 'ACTIVE', FALSE, 'Demo AMC contract', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Sample installation (nullable assigned_technician_id)
INSERT INTO installations (id, client_id, project_name, project_number, lift_model, capacity_tonnes, location, planned_start_date, actual_start_date, planned_completion_date, actual_completion_date, status, assigned_technician_id, contractor_name, contract_value, progress_percentage, completion_notes, created_at, updated_at) VALUES
(1, 1, 'Demo Installation', 'INST-DEMO-001', 'DemoLift 1000', 1000, 'Demo Location', '2026-01-10', '2026-01-12', '2026-02-28', '2026-02-25', 'COMPLETED', NULL, 'Demo Contractors', 300000.00, 100, 'Completed successfully', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Sample breakdown ticket
INSERT INTO breakdowns (id, client_id, ticket_number, complaint_description, reported_date, reported_by, location, priority, status, assigned_technician_id, amc_contract_id, created_at, updated_at) VALUES
(1, 1, 'BRK-DEMO-001', 'Elevator not responding', CURRENT_TIMESTAMP, 'Ramesh Rao', 'Demo Location', 'HIGH', 'PENDING', NULL, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Ensure sequences (H2 identity) continue from higher values
ALTER SEQUENCE IF EXISTS users_id_seq RESTART WITH 10;
ALTER SEQUENCE IF EXISTS clients_id_seq RESTART WITH 10;
ALTER SEQUENCE IF EXISTS amc_contracts_id_seq RESTART WITH 10;
ALTER SEQUENCE IF EXISTS installations_id_seq RESTART WITH 10;
ALTER SEQUENCE IF EXISTS breakdowns_id_seq RESTART WITH 10;
