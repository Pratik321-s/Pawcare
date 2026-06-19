package com.petcare.repository;

import com.petcare.entities.MedicalRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MedicalRecordRepository extends JpaRepository<MedicalRecord, Long> {

        List<MedicalRecord> findByPetIdOrderByRecordDateDesc(Long petId);
}

