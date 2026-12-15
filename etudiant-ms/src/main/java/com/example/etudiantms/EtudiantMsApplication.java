package com.example.etudiantms;

import com.example.etudiantms.entities.Etudiant;
import com.example.etudiantms.repositories.EtudiantRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.util.List;
import java.util.UUID;

@SpringBootApplication
public class EtudiantMsApplication {

    public static void main(String[] args) {
        SpringApplication.run(EtudiantMsApplication.class, args);
    }

    @Bean
    CommandLineRunner start(EtudiantRepository rep) {
        return args -> {
            // Ne réinsère pas les données si la base est déjà remplie
            if (rep.count() == 0) {
                rep.saveAll(List.of(
                        creer("jallali", "ihssane", 19),
                        creer("khabbazi", "fatima-ezzahrae", 19),
                        creer("John", "alece", 20)
                ));
            }

            rep.findAll().forEach(System.out::println);
        };
    }

    private Etudiant creer(String nom, String prenom, int age) {
        return Etudiant.builder()
                .idEtudiant(UUID.randomUUID().toString())
                .nom(nom)
                .prenom(prenom)
                .age(age)
                .build();
    }
}