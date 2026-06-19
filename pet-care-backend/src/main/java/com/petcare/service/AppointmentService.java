package com.petcare.service;
import com.petcare.dtos.AppointmentRequestDTO;
import com.petcare.dtos.AppointmentResponseDTO;
import com.petcare.entities.AppointmentStatus;
import java.util.List;

public interface AppointmentService {
    List<AppointmentResponseDTO> getAllAppointments();
    AppointmentResponseDTO getAppointmentById(Long id);
    AppointmentResponseDTO createAppointment(AppointmentRequestDTO request);
    AppointmentResponseDTO updateAppointment(Long id, AppointmentRequestDTO request);
    AppointmentResponseDTO updateAppointmentStatus(Long id, AppointmentStatus status);
    void deleteAppointment(Long id);
}
