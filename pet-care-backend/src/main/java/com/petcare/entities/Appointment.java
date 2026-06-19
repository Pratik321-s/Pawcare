package com.petcare.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "appointments", indexes = {
        @Index(name = "idx_appt_pet", columnList = "pet_id"),
        @Index(name = "idx_appt_date", columnList = "appointment_date")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Appointment extends BaseEntity {

  
    @Column(name = "appointment_date", nullable = false)
    private LocalDate appointmentDate;

   
    @Column(name = "appointment_time", nullable = false)
    private LocalTime appointmentTime;

  
    @Column(name = "service_type", nullable = false, length = 100)
    private String serviceType;

    
    @Column(name = "notes", length = 500)
    private String notes;

   
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 20)
    @Builder.Default
    private AppointmentStatus status = AppointmentStatus.PENDING;

    
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "pet_id", nullable = false)
    private Pet pet;
}
