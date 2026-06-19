package com.petcare.service;
import com.petcare.dtos.PetRequestDTO;
import com.petcare.dtos.PetResponseDTO;
import java.util.List;

public interface PetService {
    List<PetResponseDTO> getAllPets();
    PetResponseDTO getPetById(Long id);
    PetResponseDTO createPet(PetRequestDTO request);
    PetResponseDTO updatePet(Long id, PetRequestDTO request);
    void deletePet(Long id);
}
