package com.petcare.dtos;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PetResponseDTO {

    private Long id;

    private String name;

    private String breed;

    private Integer age;

    private String gender;

    private Long ownerId;

    private String ownerName;
}

