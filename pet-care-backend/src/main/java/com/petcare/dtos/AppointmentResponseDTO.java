package com.petcare.dtos;

import com.petcare.entities.AppointmentStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AppointmentResponseDTO {

    private Long id;

    private LocalDate appointmentDate;

    private LocalTime appointmentTime;

    private String serviceType;

    private String notes;

    private AppointmentStatus status;

    private Long petId;

    private String petName;

    private Long ownerId;
}


