package com.valorlift.config;

import com.valorlift.entity.*;
import com.valorlift.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;
import org.springframework.boot.CommandLineRunner;

import java.time.LocalDate;
import java.util.Optional;

@Component
@Profile("local")
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private AmcContractRepository amcContractRepository;

    @Autowired
    private InstallationRepository installationRepository;

    @Autowired
    private BreakdownRepository breakdownRepository;

    @Autowired
    private TechnicianRepository technicianRepository;

    @Override
    public void run(String... args) throws Exception {
        if (clientRepository.count() > 0) {
            return; // already seeded
        }

        // Admin user
        Optional<User> existingAdmin = userRepository.findByEmail("admin@valorlift.com");
        User admin = existingAdmin.orElseGet(() -> userRepository.save(User.builder()
                .email("admin@valorlift.com")
                .password("password")
                .firstName("Admin")
                .lastName("User")
                .phone("9999999999")
                .role(User.UserRole.ADMIN)
                .isActive(true)
                .build()));
        System.out.println("[DataSeeder] Saved admin user: " + admin.getEmail());

        Optional<User> existingAmcManager = userRepository.findByEmail("amc.manager@valorlift.com");
        User amcManager = existingAmcManager.orElseGet(() -> userRepository.save(User.builder()
                .email("amc.manager@valorlift.com")
                .password("password")
                .firstName("AMC")
                .lastName("Manager")
                .phone("9999999998")
                .role(User.UserRole.AMC_MANAGER)
                .isActive(true)
                .build()));
        System.out.println("[DataSeeder] Saved AMC manager user: " + amcManager.getEmail());

        Optional<User> existingInstallationManager = userRepository.findByEmail("installation.manager@valorlift.com");
        User installationManager = existingInstallationManager.orElseGet(() -> userRepository.save(User.builder()
                .email("installation.manager@valorlift.com")
                .password("password")
                .firstName("Installation")
                .lastName("Manager")
                .phone("9999999997")
                .role(User.UserRole.INSTALLATION_MANAGER)
                .isActive(true)
                .build()));
        System.out.println("[DataSeeder] Saved installation manager user: " + installationManager.getEmail());

        Optional<User> existingSiteEngineer = userRepository.findByEmail("site.engineer@valorlift.com");
        User siteEngineer = existingSiteEngineer.orElseGet(() -> userRepository.save(User.builder()
                .email("site.engineer@valorlift.com")
                .password("password")
                .firstName("Site")
                .lastName("Engineer")
                .phone("9999999996")
                .role(User.UserRole.SITE_ENGINEER)
                .isActive(true)
                .build()));
        System.out.println("[DataSeeder] Saved site engineer user: " + siteEngineer.getEmail());

        Optional<User> existingAccountant = userRepository.findByEmail("accountant@valorlift.com");
        User accountant = existingAccountant.orElseGet(() -> userRepository.save(User.builder()
                .email("accountant@valorlift.com")
                .password("password")
                .firstName("Account")
                .lastName("Manager")
                .phone("9999999995")
                .role(User.UserRole.ACCOUNTANT)
                .isActive(true)
                .build()));
        System.out.println("[DataSeeder] Saved accountant user: " + accountant.getEmail());

        Optional<User> existingClientUser = userRepository.findByEmail("client.user@valorlift.com");
        User clientUser = existingClientUser.orElseGet(() -> userRepository.save(User.builder()
                .email("client.user@valorlift.com")
                .password("password")
                .firstName("Client")
                .lastName("User")
                .phone("9880001111")
                .role(User.UserRole.CLIENT)
                .isActive(true)
                .build()));
        System.out.println("[DataSeeder] Saved client user: " + clientUser.getEmail());

        // Sample client
        Client client = Client.builder()
                .user(clientUser)
                .companyName("Demo Client Co")
                .contactPerson("Ramesh Rao")
                .email("ramesh@demo.com")
                .phone("9880001111")
                .address("12 Demo Street")
                .city("Mumbai")
                .state("Maharashtra")
                .postalCode("400001")
                .gstNumber("29AAAPL1234A1Z9")
                .monthlyServiceCharge(25000.00)
                .build();
        clientRepository.save(client);
        System.out.println("[DataSeeder] Saved client: " + client.getCompanyName());

        // Sample AMC
        AmcContract amc = AmcContract.builder()
                .client(client)
                .contractNumber("AMC-DEMO-001")
                .liftModel("DemoLift 1000")
                .capacityTonnes(1000)
                .installationDate(LocalDate.of(2026,1,10))
                .amcStartDate(LocalDate.of(2026,2,1))
                .amcEndDate(LocalDate.of(2027,2,1))
                .additionalMonths(1)
                .totalAmcMonths(13)
                .monthlyCharge(8000.00)
                .coverageType(AmcContract.CoverageType.STANDARD)
                .status(AmcContract.AmcStatus.ACTIVE)
                .notes("Demo AMC contract")
                .build();
        amcContractRepository.save(amc);
        System.out.println("[DataSeeder] Saved amc: " + amc.getContractNumber());

        // Sample Technician user and technician record
        Optional<User> existingTech = userRepository.findByEmail("tech1@valorlift.com");
        User techUser = existingTech.orElseGet(() -> userRepository.save(User.builder()
                .email("tech1@valorlift.com")
                .password("password")
                .firstName("Tech")
                .lastName("One")
                .phone("9881112222")
                .role(User.UserRole.TECHNICIAN)
                .isActive(true)
                .build()));
        System.out.println("[DataSeeder] Saved technician user: " + techUser.getEmail());

        Technician tech = Technician.builder()
                .user(techUser)
                .employeeId("TECH-001")
                .specialization("Elevator Maintenance")
                .experienceYears(5)
                .availabilityStatus(Technician.AvailabilityStatus.AVAILABLE)
                .currentWorkload(0)
                .maxDailyAssignments(5)
                .isVerified(true)
                .build();
        technicianRepository.save(tech);
        System.out.println("[DataSeeder] Saved technician record: " + tech.getEmployeeId());

        Technician siteEngineerTechnician = Technician.builder()
                .user(siteEngineer)
                .employeeId("SITE-001")
                .specialization("Site Execution")
                .experienceYears(4)
                .availabilityStatus(Technician.AvailabilityStatus.AVAILABLE)
                .currentWorkload(0)
                .maxDailyAssignments(5)
                .isVerified(true)
                .build();
        technicianRepository.save(siteEngineerTechnician);
        System.out.println("[DataSeeder] Saved site engineer technician record: " + siteEngineerTechnician.getEmployeeId());

        // Sample Installation
        Installation inst = Installation.builder()
                .client(client)
                .projectName("Demo Installation")
                .projectNumber("INST-DEMO-001")
                .liftModel("DemoLift 1000")
                .capacityTonnes(1000)
                .location("Demo Location")
                .actualStartDate(LocalDate.of(2026,1,12))
                .actualCompletionDate(LocalDate.of(2026,2,25))
                .status(Installation.InstallationStatus.COMPLETED)
                .assignedTechnician(siteEngineerTechnician)
                .contractorName("Demo Contractors")
                .contractValue(300000.00)
                .progressPercentage(100)
                .completionNotes("Completed successfully")
                .build();
        installationRepository.save(inst);
        System.out.println("[DataSeeder] Saved installation: " + inst.getProjectNumber());

        // Sample Breakdown
        Breakdown brk = Breakdown.builder()
                .client(client)
                .amcContract(amc)
                .ticketNumber("BRK-DEMO-001")
                .reportedBy(client.getContactPerson())
                .complaintDescription("Elevator not responding")
                .location("Demo Location")
                .priority(Breakdown.Priority.HIGH)
                .status(Breakdown.BreakdownStatus.PENDING)
                .isAmcCovered(true)
                .build();
        breakdownRepository.save(brk);
        System.out.println("[DataSeeder] Saved breakdown: " + brk.getTicketNumber());
    }
}
