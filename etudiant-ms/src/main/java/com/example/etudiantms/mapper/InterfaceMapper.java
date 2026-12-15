package com.example.etudiantms.mapper;

import com.example.etudiantms.DTOs.EtudiantRequestDTO;
import com.example.etudiantms.DTOs.EtudiantResponseDTO;
import com.example.etudiantms.entities.Etudiant;
import org.springframework.stereotype.Component;

public interface InterfaceMapper {
    public Etudiant  requestEtudiantDTO2Etudiant(EtudiantRequestDTO e);
    public EtudiantResponseDTO etudiant2ResponseEtudiantDTO(Etudiant e);
}
