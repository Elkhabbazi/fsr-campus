package com.example.etudiantms.mapper;

import com.example.etudiantms.DTOs.EtudiantRequestDTO;
import com.example.etudiantms.DTOs.EtudiantResponseDTO;
import com.example.etudiantms.entities.Etudiant;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import java.util.UUID;
@Component
public class Mapper implements InterfaceMapper {

    @Override
    public Etudiant requestEtudiantDTO2Etudiant(EtudiantRequestDTO e) {
        Etudiant x = new Etudiant();
        BeanUtils.copyProperties(e,x); // copy les attributs de e vers x
        x.setIdEtudiant(UUID.randomUUID().toString());
        // generer un id unique
        return x;
    }

    @Override
    public EtudiantResponseDTO etudiant2ResponseEtudiantDTO(Etudiant e) {

        EtudiantResponseDTO x = new EtudiantResponseDTO();
        BeanUtils.copyProperties(e,x);
        return x;

    }

}
