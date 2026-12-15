package com.example.etudiantms.entities;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.*;

@Entity
@Getter
@Setter
@ToString
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Etudiant {
    @Id  // @GeneratedValue(strategy = GenerationType.IDENTITY)
    private String idEtudiant;
    private String nom;
    private String prenom;
    private Integer age;
    private String email;

    @ManyToOne
    @JoinColumn(name = "module_id")
    @JsonIgnoreProperties("etudiants")
    private Module module;
}