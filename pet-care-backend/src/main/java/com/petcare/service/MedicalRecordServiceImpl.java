package com.petcare.service;

import com.petcare.dtos.MedicalRecordRequestDTO;
import com.petcare.dtos.MedicalRecordResponseDTO;
import com.petcare.custom_exceptions.ResourceNotFoundException;
import com.petcare.custom_exceptions.UnauthorizedException;
import com.petcare.entities.MedicalRecord;
import com.petcare.entities.Pet;
import com.petcare.entities.Role;
import com.petcare.entities.User;
import com.petcare.repository.MedicalRecordRepository;
import com.petcare.repository.PetRepository;
import com.petcare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class MedicalRecordServiceImpl implements MedicalRecordService {

    private final MedicalRecordRepository medicalRecordRepository;
    private final PetRepository petRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public List<MedicalRecordResponseDTO> getMedicalRecordsByPetId(Long petId) {
        Pet pet = findPetOrThrow(petId);
        checkPetOwnership(pet);

        List<MedicalRecord> records = medicalRecordRepository.findByPetIdOrderByRecordDateDesc(petId);
        return records.stream().map(this::toResponseDTO).toList();
    }

    @Transactional(readOnly = true)
    public MedicalRecordResponseDTO getMedicalRecordById(Long id) {
        MedicalRecord record = findRecordOrThrow(id);
        checkPetOwnership(record.getPet());
        return toResponseDTO(record);
    }

    @Transactional
    public MedicalRecordResponseDTO createMedicalRecord(Long petId, MedicalRecordRequestDTO request) {
        Pet pet = findPetOrThrow(petId);
        checkPetOwnership(pet);

        MedicalRecord record = MedicalRecord.builder()
                .pet(pet)
                .recordDate(request.getRecordDate())
                .vaccinationHistory(request.getVaccinationHistory())
                .diagnoses(request.getDiagnoses())
                .prescriptions(request.getPrescriptions())
                .build();

        MedicalRecord saved = medicalRecordRepository.save(record);
        log.info("Medical record created for pet ID {} ('{}')", pet.getId(), pet.getName());
        return toResponseDTO(saved);
    }

    @Transactional
    public MedicalRecordResponseDTO updateMedicalRecord(Long id, MedicalRecordRequestDTO request) {
        MedicalRecord record = findRecordOrThrow(id);
        checkPetOwnership(record.getPet());

        record.setRecordDate(request.getRecordDate());
        record.setVaccinationHistory(request.getVaccinationHistory());
        record.setDiagnoses(request.getDiagnoses());
        record.setPrescriptions(request.getPrescriptions());

        MedicalRecord updated = medicalRecordRepository.save(record);
        log.info("Medical record ID {} updated", id);
        return toResponseDTO(updated);
    }

    @Transactional
    public void deleteMedicalRecord(Long id) {
        MedicalRecord record = findRecordOrThrow(id);
        checkPetOwnership(record.getPet());

        medicalRecordRepository.delete(record);
        log.info("Medical record ID {} deleted", id);
    }

    private Pet findPetOrThrow(Long petId) {
        return petRepository.findById(petId)
                .orElseThrow(() -> new ResourceNotFoundException("Pet not found with id: " + petId));
    }

    private MedicalRecord findRecordOrThrow(Long id) {
        return medicalRecordRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("MedicalRecord not found with id: " + id));
    }

    private void checkPetOwnership(Pet pet) {
        User currentUser = getCurrentUser();
        if (currentUser.getRole() != Role.ADMIN &&
                !pet.getOwner().getId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You do not have permission to access medical records for this pet");
        }
    }

    private User getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }

    private MedicalRecordResponseDTO toResponseDTO(MedicalRecord record) {
        return MedicalRecordResponseDTO.builder()
                .id(record.getId())
                .petId(record.getPet().getId())
                .petName(record.getPet().getName())
                .recordDate(record.getRecordDate())
                .vaccinationHistory(record.getVaccinationHistory())
                .diagnoses(record.getDiagnoses())
                .prescriptions(record.getPrescriptions())
                .build();
    }
}

