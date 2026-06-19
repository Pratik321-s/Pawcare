package com.petcare.service;

import com.petcare.dtos.AppointmentRequestDTO;
import com.petcare.dtos.AppointmentResponseDTO;
import com.petcare.custom_exceptions.ResourceNotFoundException;
import com.petcare.custom_exceptions.UnauthorizedException;
import com.petcare.entities.Appointment;
import com.petcare.entities.AppointmentStatus;
import com.petcare.entities.Pet;
import com.petcare.entities.Role;
import com.petcare.entities.User;
import com.petcare.repository.AppointmentRepository;
import com.petcare.repository.PetRepository;
import com.petcare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class AppointmentServiceImpl implements AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PetRepository petRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public List<AppointmentResponseDTO> getAllAppointments() {
        User currentUser = getCurrentUser();
        List<Appointment> appointments;

        if (currentUser.getRole() == Role.ADMIN) {
            appointments = appointmentRepository.findAll();
        } else {
            appointments = appointmentRepository.findAllByPetOwnerId(currentUser.getId());
        }

        return appointments.stream().map(this::toResponseDTO).toList();
    }

    @Transactional(readOnly = true)
    public AppointmentResponseDTO getAppointmentById(Long id) {
        Appointment appointment = findAppointmentOrThrow(id);
        checkOwnership(appointment);
        return toResponseDTO(appointment);
    }

    @Transactional
    public AppointmentResponseDTO createAppointment(AppointmentRequestDTO request) {
        User currentUser = getCurrentUser();
        Pet pet = petRepository.findById(request.getPetId())
                .orElseThrow(() -> new ResourceNotFoundException("Pet not found with id: " + request.getPetId()));

        if (currentUser.getRole() != Role.ADMIN &&
                !pet.getOwner().getId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You cannot book an appointment for a pet you do not own");
        }

        Appointment appointment = Appointment.builder()
                .appointmentDate(request.getAppointmentDate())
                .appointmentTime(request.getAppointmentTime())
                .serviceType(request.getServiceType())
                .notes(request.getNotes())
                .status(AppointmentStatus.PENDING)
                .pet(pet)
                .build();

        Appointment saved = appointmentRepository.save(appointment);
        log.info("Appointment {} created for pet {} by user {}",
                saved.getId(), pet.getId(), currentUser.getEmail());
        return toResponseDTO(saved);
    }

    @Transactional
    public AppointmentResponseDTO updateAppointment(Long id, AppointmentRequestDTO request) {
        Appointment appointment = findAppointmentOrThrow(id);
        checkOwnership(appointment);

        Pet pet = petRepository.findById(request.getPetId())
                .orElseThrow(() -> new ResourceNotFoundException("Pet not found with id: " + request.getPetId()));

        User currentUser = getCurrentUser();
        if (currentUser.getRole() != Role.ADMIN &&
                !pet.getOwner().getId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You cannot assign an appointment to a pet you do not own");
        }

        appointment.setAppointmentDate(request.getAppointmentDate());
        appointment.setAppointmentTime(request.getAppointmentTime());
        appointment.setServiceType(request.getServiceType());
        appointment.setNotes(request.getNotes());
        appointment.setPet(pet);

        Appointment updated = appointmentRepository.save(appointment);
        log.info("Appointment {} updated", id);
        return toResponseDTO(updated);
    }

    @Transactional
    public AppointmentResponseDTO updateAppointmentStatus(Long id, AppointmentStatus status) {
        Appointment appointment = findAppointmentOrThrow(id);
        User currentUser = getCurrentUser();

        if (currentUser.getRole() != Role.ADMIN) {
            if (status != AppointmentStatus.CANCELLED) {
                throw new UnauthorizedException("Only admin users can set status to " + status);
            }
            if (!appointment.getPet().getOwner().getId().equals(currentUser.getId())) {
                throw new UnauthorizedException("You do not have permission to modify this appointment");
            }
        }

        appointment.setStatus(status);
        Appointment updated = appointmentRepository.save(appointment);
        log.info("Appointment {} status updated to {}", id, status);
        return toResponseDTO(updated);
    }

    @Transactional
    public void deleteAppointment(Long id) {
        Appointment appointment = findAppointmentOrThrow(id);
        checkOwnership(appointment);
        appointmentRepository.delete(appointment);
        log.info("Appointment {} deleted", id);
    }

    private Appointment findAppointmentOrThrow(Long id) {
        return appointmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found with id: " + id));
    }

    private void checkOwnership(Appointment appointment) {
        User currentUser = getCurrentUser();
        if (currentUser.getRole() != Role.ADMIN &&
                !appointment.getPet().getOwner().getId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You do not have permission to access this appointment");
        }
    }

    private User getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }

    private AppointmentResponseDTO toResponseDTO(Appointment a) {
        return AppointmentResponseDTO.builder()
                .id(a.getId())
                .appointmentDate(a.getAppointmentDate())
                .appointmentTime(a.getAppointmentTime())
                .serviceType(a.getServiceType())
                .notes(a.getNotes())
                .status(a.getStatus())
                .petId(a.getPet().getId())
                .petName(a.getPet().getName())
                .ownerId(a.getPet().getOwner().getId())
                .build();
    }
}

