package com.petcare.dtos;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.time.LocalDate;

@Data
public class MedicalRecordRequestDTO {

    @NotNull(message = "Record date is required")
    private LocalDate recordDate;

    @Size(max = 500, message = "Vaccination history must not exceed 500 characters")
    private String vaccinationHistory;

    @Size(max = 500, message = "Diagnoses must not exceed 500 characters")
    private String diagnoses;

    @Size(max = 500, message = "Prescriptions must not exceed 500 characters")
    private String prescriptions;
}

