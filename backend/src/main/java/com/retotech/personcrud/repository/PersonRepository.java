package com.retotech.personcrud.repository;

import com.retotech.personcrud.model.Person;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repositorio para la entidad Person
 * Provee operaciones CRUD básicas y consultas personalizadas
 */
@Repository
public interface PersonRepository extends JpaRepository<Person, Long> {

    /**
     * Busca una persona por su RUT
     * @param rut RUT de la persona
     * @return Optional con la persona si existe
     */
    Optional<Person> findByRut(String rut);

    /**
     * Verifica si existe una persona con el RUT dado
     * @param rut RUT a verificar
     * @return true si existe, false en caso contrario
     */
    boolean existsByRut(String rut);

    /**
     * Verifica si existe una persona con el RUT dado, excluyendo un ID específico
     * Útil para validaciones en actualizaciones
     * @param rut RUT a verificar
     * @param id ID a excluir
     * @return true si existe otro registro con ese RUT
     */
    boolean existsByRutAndIdNot(String rut, Long id);
}
