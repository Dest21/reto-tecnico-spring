package com.retotech.personcrud.controller;

import com.retotech.personcrud.dto.PersonDTO;
import com.retotech.personcrud.dto.PersonResponseDTO;
import com.retotech.personcrud.service.PersonService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controlador REST para el CRUD de Personas
 * Expone endpoints para crear, leer, actualizar y eliminar personas
 * Consume el servicio PersonService para la lógica de negocio, y expone APIs REST
 * 
 * Base URL: /api/persons
 */
@RestController
@RequestMapping("/api/persons")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000", "http://localhost", "http://frontend:5173"})
public class PersonController {

    private final PersonService personService;

    /**
     * GET /api/persons - Obtiene todas las personas
     * @return Lista de todas las personas con su edad calculada
     */
    @GetMapping
    public ResponseEntity<List<PersonResponseDTO>> getAllPersons() {
        List<PersonResponseDTO> persons = personService.getAllPersons();
        return ResponseEntity.ok(persons);
    }

    /**
     * GET /api/persons/{id} - Obtiene una persona por ID
     * @param id ID de la persona
     * @return Datos de la persona con edad calculada
     */
    @GetMapping("/{id}")
    public ResponseEntity<PersonResponseDTO> getPersonById(@PathVariable Long id) {
        PersonResponseDTO person = personService.getPersonById(id);
        return ResponseEntity.ok(person);
    }

    /**
     * POST /api/persons - Crea una nueva persona
     * @param personDTO Datos de la persona a crear
     * @return Persona creada con código 201
     */
    @PostMapping
    public ResponseEntity<PersonResponseDTO> createPerson(@Valid @RequestBody PersonDTO personDTO) {
        PersonResponseDTO createdPerson = personService.createPerson(personDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdPerson);
    }

    /**
     * PUT /api/persons/{id} - Actualiza una persona existente
     * @param id ID de la persona a actualizar
     * @param personDTO Nuevos datos de la persona
     * @return Persona actualizada
     */
    @PutMapping("/{id}")
    public ResponseEntity<PersonResponseDTO> updatePerson(
            @PathVariable Long id,
            @Valid @RequestBody PersonDTO personDTO) {
        PersonResponseDTO updatedPerson = personService.updatePerson(id, personDTO);
        return ResponseEntity.ok(updatedPerson);
    }

    /**
     * DELETE /api/persons/{id} - Elimina una persona
     * @param id ID de la persona a eliminar
     * @return Código 204 No Content si se elimina exitosamente
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePerson(@PathVariable Long id) {
        personService.deletePerson(id);
        return ResponseEntity.noContent().build();
    }
}
