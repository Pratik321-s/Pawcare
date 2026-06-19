package com.petcare.service;

import com.petcare.dtos.PetRequestDTO;
import com.petcare.dtos.PetResponseDTO;
import com.petcare.custom_exceptions.ResourceNotFoundException;
import com.petcare.custom_exceptions.UnauthorizedException;
import com.petcare.entities.Pet;
import com.petcare.entities.Role;
import com.petcare.entities.User;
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
public class PetServiceImpl implements PetService {

    private final PetRepository petRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public List<PetResponseDTO> getAllPets() {
        User currentUser = getCurrentUser();
        List<Pet> pets;

        if (currentUser.getRole() == Role.ADMIN) {
            pets = petRepository.findAll();
        } else {
            pets = petRepository.findByOwnerId(currentUser.getId());
        }

        return pets.stream().map(this::toResponseDTO).toList();
    }

    @Transactional(readOnly = true)
    public PetResponseDTO getPetById(Long id) {
        Pet pet = findPetOrThrow(id);
        checkOwnership(pet);
        return toResponseDTO(pet);
    }

    @Transactional
    public PetResponseDTO createPet(PetRequestDTO request) {
        User owner = getCurrentUser();

        Pet pet = Pet.builder()
                .name(request.getName())
                .breed(request.getBreed())
                .age(request.getAge())
                .gender(request.getGender())
                .owner(owner)
                .build();

        Pet saved = petRepository.save(pet);
        log.info("Pet '{}' created for user {}", saved.getName(), owner.getEmail());
        return toResponseDTO(saved);
    }

    @Transactional
    public PetResponseDTO updatePet(Long id, PetRequestDTO request) {
        Pet pet = findPetOrThrow(id);
        checkOwnership(pet);

        pet.setName(request.getName());
        pet.setBreed(request.getBreed());
        pet.setAge(request.getAge());
        pet.setGender(request.getGender());

        Pet updated = petRepository.save(pet);
        log.info("Pet {} updated", id);
        return toResponseDTO(updated);
    }

    @Transactional
    public void deletePet(Long id) {
        Pet pet = findPetOrThrow(id);
        checkOwnership(pet);
        petRepository.delete(pet);
        log.info("Pet {} deleted", id);
    }

    private Pet findPetOrThrow(Long id) {
        return petRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pet not found with id: " + id));
    }

    private void checkOwnership(Pet pet) {
        User currentUser = getCurrentUser();
        if (currentUser.getRole() != Role.ADMIN &&
                !pet.getOwner().getId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You do not have permission to access this pet");
        }
    }

    private User getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }

    private PetResponseDTO toResponseDTO(Pet pet) {
        return PetResponseDTO.builder()
                .id(pet.getId())
                .name(pet.getName())
                .breed(pet.getBreed())
                .age(pet.getAge())
                .gender(pet.getGender())
                .ownerId(pet.getOwner().getId())
                .ownerName(pet.getOwner().getFullName())
                .build();
    }
}

