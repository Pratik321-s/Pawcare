package com.petcare.repository;

import com.petcare.entities.Appointment;
import com.petcare.entities.AppointmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

        List<Appointment> findByPetId(Long petId);

        @Query("SELECT a FROM Appointment a JOIN a.pet p WHERE p.owner.id = :ownerId")
    List<Appointment> findAllByPetOwnerId(@Param("ownerId") Long ownerId);
}

