package com.petcare.entities;

import jakarta.persistence.*;
import lombok.*;


@Entity
@Table(name = "pets", indexes = {
        @Index(name = "idx_pet_owner", columnList = "owner_id")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Pet extends BaseEntity {

  
    @Column(name = "name", nullable = false, length = 100)
    private String name;

   
    @Column(name = "breed", nullable = false, length = 100)
    private String breed;


    @Column(name = "age", nullable = false)
    private Integer age;

   
    @Column(name = "gender", nullable = false, length = 10)
    private String gender;

    
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "owner_id", nullable = false)
    private User owner;
}
