package com.petcare.dtos;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MedicalRecordResponseDTO {

    private Long id;

    private Long petId;

    private String petName;

    private LocalDate recordDate;

    private String vaccinationHistory;

    private String diagnoses;

    private String prescriptions;
}

