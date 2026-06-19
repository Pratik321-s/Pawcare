package com.petcare.controller;

import com.petcare.dtos.MedicalRecordRequestDTO;
import com.petcare.dtos.ApiResponse;
import com.petcare.dtos.MedicalRecordResponseDTO;
import com.petcare.service.MedicalRecordService;
import org.springframework.validation.annotation.Validated;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@Validated
public class MedicalRecordController {

    private final MedicalRecordService medicalRecordService;

    @GetMapping("/pets/{petId}/medical-records")
    public ResponseEntity<List<MedicalRecordResponseDTO>> getMedicalRecordsByPetId(
            @PathVariable Long petId) {
        return ResponseEntity.ok(medicalRecordService.getMedicalRecordsByPetId(petId));
    }

    @PostMapping("/pets/{petId}/medical-records")
    public ResponseEntity<MedicalRecordResponseDTO> createMedicalRecord(
            @PathVariable Long petId,
            @Valid @RequestBody MedicalRecordRequestDTO request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(medicalRecordService.createMedicalRecord(petId, request));
    }

    @GetMapping("/medical-records/{id}")
    public ResponseEntity<MedicalRecordResponseDTO> getMedicalRecordById(
            @PathVariable Long id) {
        return ResponseEntity.ok(medicalRecordService.getMedicalRecordById(id));
    }

    @PutMapping("/medical-records/{id}")
    public ResponseEntity<MedicalRecordResponseDTO> updateMedicalRecord(
            @PathVariable Long id,
            @Valid @RequestBody MedicalRecordRequestDTO request) {
        return ResponseEntity.ok(medicalRecordService.updateMedicalRecord(id, request));
    }

    @DeleteMapping("/medical-records/{id}")
    public ResponseEntity<?> deleteMedicalRecord(
            @PathVariable Long id) {
        medicalRecordService.deleteMedicalRecord(id);
        return ResponseEntity.ok(new ApiResponse("Medical record deleted successfully", "Success"));
    }
}
