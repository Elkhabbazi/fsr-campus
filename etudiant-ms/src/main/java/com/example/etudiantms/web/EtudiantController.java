package com.example.etudiantms.web;

import com.example.etudiantms.entities.Etudiant;
import com.example.etudiantms.entities.Module;
import com.example.etudiantms.repositories.EtudiantRepository;
import com.example.etudiantms.repositories.ModuleRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api")
public class EtudiantController {

    private final EtudiantRepository etudiantRepository;
    private final ModuleRepository moduleRepository;

    // Données reçues de React : on ne lit que l'identifiant du module
    public record ModuleRef(String idModule) {}

    public record EtudiantForm(String nom, String prenom, Integer age,
                               String email, ModuleRef module) {}

    public EtudiantController(EtudiantRepository etudiantRepository,
                              ModuleRepository moduleRepository) {
        this.etudiantRepository = etudiantRepository;
        this.moduleRepository = moduleRepository;
    }

    // GET http://localhost:6060/api/etudiants
    @GetMapping("/etudiants")
    public List<Etudiant> findAllEtudiants() {
        return etudiantRepository.findAll();
    }

    // GET http://localhost:6060/api/etudiant/{id}
    @GetMapping("/etudiant/{id}")
    public Etudiant findEtudiant(@PathVariable String id) {
        return findOrThrow(id);
    }

    // POST : le backend génère l'identifiant
    @PostMapping("/etudiants")
    public Etudiant newEtudiant(@RequestBody EtudiantForm form) {
        Etudiant etudiant = new Etudiant();
        etudiant.setIdEtudiant(UUID.randomUUID().toString());
        remplir(etudiant, form);
        return etudiantRepository.save(etudiant);
    }

    // PUT : modifie l'étudiant désigné par l'id de l'URL
    @PutMapping("/etudiants/{id}")
    public Etudiant modifieEtudiant(@PathVariable String id, @RequestBody EtudiantForm form) {
        Etudiant existing = findOrThrow(id);
        remplir(existing, form);
        return etudiantRepository.save(existing);
    }

    @DeleteMapping("/etudiants/{id}")
    public void deleteEtudiant(@PathVariable String id) {
        etudiantRepository.delete(findOrThrow(id));
    }

    private Etudiant findOrThrow(String id) {
        return etudiantRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Étudiant introuvable"));
    }

    private void remplir(Etudiant etudiant, EtudiantForm form) {
        etudiant.setNom(form.nom());
        etudiant.setPrenom(form.prenom());
        etudiant.setAge(form.age());
        etudiant.setEmail(form.email());
        etudiant.setModule(chargerModule(form.module()));
    }

    // Relation étudiant -> module : on charge le vrai module à partir de son id
    private Module chargerModule(ModuleRef ref) {
        if (ref == null || ref.idModule() == null) {
            return null;
        }
        return moduleRepository.findById(ref.idModule())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Module introuvable"));
    }
}