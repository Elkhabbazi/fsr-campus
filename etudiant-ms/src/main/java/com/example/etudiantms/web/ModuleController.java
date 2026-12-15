package com.example.etudiantms.web;

import com.example.etudiantms.entities.Module;
import com.example.etudiantms.repositories.ModuleRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/modules")
public class ModuleController {

    private final ModuleRepository moduleRepository;

    public ModuleController(ModuleRepository moduleRepository) {
        this.moduleRepository = moduleRepository;
    }

    @GetMapping
    public List<Module> findAllModules() {
        return moduleRepository.findAll();
    }

    @PostMapping
    public Module newModule(@RequestBody Module module) {
        module.setIdModule(UUID.randomUUID().toString());
        return moduleRepository.save(module);
    }

    @PutMapping("/{id}")
    public Module modifieModule(@PathVariable String id, @RequestBody Module module) {
        Module existing = findOrThrow(id);
        existing.setNom(module.getNom());
        existing.setCode(module.getCode());
        existing.setSemestre(module.getSemestre());
        existing.setMaster(module.getMaster());
        return moduleRepository.save(existing);
    }

    // Détache d'abord les étudiants, sinon PostgreSQL refuse (clé étrangère)
    @DeleteMapping("/{id}")
    @Transactional
    public void deleteModule(@PathVariable String id) {
        Module module = findOrThrow(id);
        module.getEtudiants().forEach(e -> e.setModule(null));
        moduleRepository.delete(module);
    }

    private Module findOrThrow(String id) {
        return moduleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException(String.format("module %s not found", id)));
    }
}