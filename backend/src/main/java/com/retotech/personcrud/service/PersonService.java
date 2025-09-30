package com.retotech.personcrud.service;

import com.retotech.personcrud.dto.PersonDTO;
import com.retotech.personcrud.dto.PersonResponseDTO;
import com.retotech.personcrud.exception.BusinessException;
import com.retotech.personcrud.exception.ResourceNotFoundException;
import com.retotech.personcrud.model.Person;
import com.retotech.personcrud.repository.PersonRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Servicio que implementa la lógica de negocio del CRUD de personas
 * Incluye validaciones personalizadas y transformación de DTOs
 */
@Service
@RequiredArgsConstructor
@Transactional
public class PersonService {

    private final PersonRepository personRepository;

    /**
     * Obtiene todas las personas registradas
     * @return Lista de PersonResponseDTO con edad calculada
     */
    @Transactional(readOnly = true)
    public List<PersonResponseDTO> getAllPersons() {
        return personRepository.findAll().stream()
                .map(this::convertToResponseDTO)
                .collect(Collectors.toList());
    }

    /**
     * Obtiene una persona por su ID
     * @param id ID de la persona
     * @return PersonResponseDTO con edad calculada
     * @throws ResourceNotFoundException si no se encuentra la persona
     */
    @Transactional(readOnly = true)
    public PersonResponseDTO getPersonById(Long id) {
        Person person = personRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Persona no encontrada con ID: " + id));
        return convertToResponseDTO(person);
    }

    /**
     * Crea una nueva persona
     * @param personDTO Datos de la persona a crear
     * @return PersonResponseDTO de la persona creada
     * @throws BusinessException si el RUT ya existe
     */
    public PersonResponseDTO createPerson(PersonDTO personDTO) {
        // Validar que el RUT no exista
        if (personRepository.existsByRut(personDTO.getRut())) {
            throw new BusinessException(
                    "Ya existe una persona registrada con el RUT: " + personDTO.getRut());
        }

        Person person = convertToEntity(personDTO);
        Person savedPerson = personRepository.save(person);
        return convertToResponseDTO(savedPerson);
    }

    /**
     * Actualiza una persona existente
     * @param id ID de la persona a actualizar
     * @param personDTO Nuevos datos de la persona
     * @return PersonResponseDTO de la persona actualizada
     * @throws ResourceNotFoundException si no se encuentra la persona
     * @throws BusinessException si el RUT ya existe para otra persona
     */
    public PersonResponseDTO updatePerson(Long id, PersonDTO personDTO) {
        // Verificar que la persona existe
        Person existingPerson = personRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Persona no encontrada con ID: " + id));

        // Validar que el RUT no esté en uso por otra persona
        if (personRepository.existsByRutAndIdNot(personDTO.getRut(), id)) {
            throw new BusinessException(
                    "El RUT " + personDTO.getRut() + " ya está siendo utilizado por otra persona");
        }

        // Actualizar datos
        existingPerson.setRut(personDTO.getRut());
        existingPerson.setNombre(personDTO.getNombre());
        existingPerson.setApellido(personDTO.getApellido());
        existingPerson.setFechaNacimiento(personDTO.getFechaNacimiento());
        
        Person.Direccion direccion = new Person.Direccion(
                personDTO.getDireccion().getCalle(),
                personDTO.getDireccion().getComuna(),
                personDTO.getDireccion().getRegion()
        );
        existingPerson.setDireccion(direccion);

        Person updatedPerson = personRepository.save(existingPerson);
        return convertToResponseDTO(updatedPerson);
    }

    /**
     * Elimina una persona por su ID
     * @param id ID de la persona a eliminar
     * @throws ResourceNotFoundException si no se encuentra la persona
     */
    public void deletePerson(Long id) {
        if (!personRepository.existsById(id)) {
            throw new ResourceNotFoundException(
                    "Persona no encontrada con ID: " + id);
        }
        personRepository.deleteById(id);
    }

    /**
     * Convierte PersonDTO a entidad Person
     */
    private Person convertToEntity(PersonDTO dto) {
        Person person = new Person();
        person.setRut(dto.getRut());
        person.setNombre(dto.getNombre());
        person.setApellido(dto.getApellido());
        person.setFechaNacimiento(dto.getFechaNacimiento());
        
        Person.Direccion direccion = new Person.Direccion(
                dto.getDireccion().getCalle(),
                dto.getDireccion().getComuna(),
                dto.getDireccion().getRegion()
        );
        person.setDireccion(direccion);
        
        return person;
    }

    /**
     * Convierte entidad Person a PersonResponseDTO incluyendo edad calculada
     */
    private PersonResponseDTO convertToResponseDTO(Person person) {
        PersonResponseDTO dto = new PersonResponseDTO();
        dto.setId(person.getId());
        dto.setRut(person.getRut());
        dto.setNombre(person.getNombre());
        dto.setApellido(person.getApellido());
        dto.setFechaNacimiento(person.getFechaNacimiento());
        dto.setEdad(person.getEdad()); // Calcula la edad automáticamente
        
        if (person.getDireccion() != null) {
            PersonResponseDTO.DireccionResponseDTO direccionDTO = 
                    new PersonResponseDTO.DireccionResponseDTO(
                            person.getDireccion().getCalle(),
                            person.getDireccion().getComuna(),
                            person.getDireccion().getRegion()
                    );
            dto.setDireccion(direccionDTO);
        }
        
        return dto;
    }
}
