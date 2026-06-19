package com.petcare.dtos;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class PetRequestDTO {

    @NotBlank(message = "Pet name is required")
    @Size(min = 1, max = 100, message = "Pet name must be between 1 and 100 characters")
    private String name;

    @NotBlank(message = "Breed is required")
    @Size(min = 1, max = 100, message = "Breed must be between 1 and 100 characters")
    private String breed;

    @NotNull(message = "Age is required")
    @Min(value = 0, message = "Age cannot be negative")
    @Max(value = 50, message = "Age must be a realistic value")
    private Integer age;

    @NotBlank(message = "Gender is required")
    @Pattern(regexp = "^(Male|Female|Unknown)$",
             message = "Gender must be Male, Female, or Unknown")
    private String gender;
}

