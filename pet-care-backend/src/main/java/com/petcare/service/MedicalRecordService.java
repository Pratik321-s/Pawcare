package com.petcare.service;
import com.petcare.dtos.MedicalRecordRequestDTO;
import com.petcare.dtos.MedicalRecordResponseDTO;
import java.util.List;

public interface MedicalRecordService {
    List<MedicalRecordResponseDTO> getMedicalRecordsByPetId(Long petId);
    MedicalRecordResponseDTO getMedicalRecordById(Long id);
    MedicalRecordResponseDTO createMedicalRecord(Long petId, MedicalRecordRequestDTO request);
    MedicalRecordResponseDTO updateMedicalRecord(Long id, MedicalRecordRequestDTO request);
    void deleteMedicalRecord(Long id);
}
