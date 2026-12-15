package com.example.etudiantms.DTOs;

import lombok.*;
//pour récupérer certains attributs

@Getter
@Setter
@ToString
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class EtudiantResponseDTO {
    public String nom;
    public String prenom;

}
