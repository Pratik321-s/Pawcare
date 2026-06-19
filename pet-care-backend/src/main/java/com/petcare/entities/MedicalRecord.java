package com.petcare.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;


@Entity
@Table(name = "medical_records", indexes = {
        @Index(name = "idx_medical_record_pet", columnList = "pet_id"),
        @Index(name = "idx_medical_record_date", columnList = "record_date")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MedicalRecord extends BaseEntity {

   
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "pet_id", nullable = false)
    private Pet pet;

  
    @Column(name = "record_date", nullable = false)
    private LocalDate recordDate;

    
    @Column(name = "vaccination_history", length = 500)
    private String vaccinationHistory;

    
    @Column(name = "diagnoses", length = 500)
    private String diagnoses;

    
    @Column(name = "prescriptions", length = 500)
    private String prescriptions;
}
