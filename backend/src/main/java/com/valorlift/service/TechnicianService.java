package com.valorlift.service;

import com.valorlift.entity.Technician;
import com.valorlift.entity.User;
import com.valorlift.exception.ResourceNotFoundException;
import com.valorlift.repository.TechnicianRepository;
import com.valorlift.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class TechnicianService {

    @Autowired
    private TechnicianRepository technicianRepository;

    @Autowired
    private UserRepository userRepository;

    public Technician createTechnician(Long userId, String employeeId, String specialization,
                                      Integer experienceYears, String skillTags) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (user.getRole() != User.UserRole.TECHNICIAN && user.getRole() != User.UserRole.SITE_ENGINEER) {
            throw new IllegalArgumentException("User must have TECHNICIAN or SITE_ENGINEER role");
        }

        Technician technician = Technician.builder()
                .user(user)
                .employeeId(employeeId)
                .specialization(specialization)
                .experienceYears(experienceYears)
                .availabilityStatus(Technician.AvailabilityStatus.AVAILABLE)
                .currentWorkload(0)
                .maxDailyAssignments(5)
                .skillTags(skillTags)
                .isVerified(false)
                .build();

        return technicianRepository.save(technician);
    }

    public Technician updateTechnician(Long technicianId, String specialization, Integer experienceYears, String skillTags) {
        Technician technician = technicianRepository.findById(technicianId)
                .orElseThrow(() -> new ResourceNotFoundException("Technician not found"));

        technician.setSpecialization(specialization);
        technician.setExperienceYears(experienceYears);
        technician.setSkillTags(skillTags);

        return technicianRepository.save(technician);
    }

    public Technician updateAvailabilityStatus(Long technicianId, String status) {
        Technician technician = technicianRepository.findById(technicianId)
                .orElseThrow(() -> new ResourceNotFoundException("Technician not found"));

        technician.setAvailabilityStatus(Technician.AvailabilityStatus.valueOf(status));
        return technicianRepository.save(technician);
    }

    public Technician verifyTechnician(Long technicianId) {
        Technician technician = technicianRepository.findById(technicianId)
                .orElseThrow(() -> new ResourceNotFoundException("Technician not found"));

        technician.setIsVerified(true);
        return technicianRepository.save(technician);
    }

    public Technician getTechnicianById(Long technicianId) {
        return technicianRepository.findById(technicianId)
                .orElseThrow(() -> new ResourceNotFoundException("Technician not found"));
    }

    public Technician getTechnicianByUserId(Long userId) {
        return technicianRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Technician not found"));
    }

    public Page<Technician> getAllTechnicians(Pageable pageable) {
        return technicianRepository.findAll(pageable);
    }

    public Page<Technician> getAvailableTechnicians(Pageable pageable) {
        return technicianRepository.findByAvailabilityStatus(Technician.AvailabilityStatus.AVAILABLE, pageable);
    }

    public List<Technician> getAvailableTechnicians() {
        return technicianRepository.findAvailableTechnicians();
    }

    public List<Technician> getVerifiedTechnicians() {
        return technicianRepository.findByIsVerifiedTrue();
    }

    public void deleteTechnician(Long technicianId) {
        Technician technician = technicianRepository.findById(technicianId)
                .orElseThrow(() -> new ResourceNotFoundException("Technician not found"));
        technicianRepository.delete(technician);
    }
}
