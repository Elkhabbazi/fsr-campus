package com.example.etudiantms.entities;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@ToString
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Module {
    @Id
    private String idModule;
    private String nom;
    private String code;
    private Integer semestre; // 1 ou 2
    private String master;    // ex : Master IDLD

    @OneToMany(mappedBy = "module")
    @JsonIgnoreProperties("module")
    @ToString.Exclude
    @Builder.Default
    private List<Etudiant> etudiants = new ArrayList<>();

    public void addEtudiant(Etudiant e) {
        etudiants.add(e);
        e.setModule(this);
    }

    public void removeEtudiant(Etudiant e) {
        etudiants.remove(e);
        e.setModule(null);
    }
}