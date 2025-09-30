package com.retotech.personcrud.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.fasterxml.jackson.annotation.JsonFormat;

import java.time.LocalDate;
import java.time.Period;

/**
 * Entidad Person que representa una persona en el sistema
 * Incluye datos personales y dirección completa
 */
@Entity
@Table(name = "persons")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Person {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El RUT es obligatorio")
    @Pattern(regexp = "^[0-9]{7,8}-[0-9Kk]$", message = "El RUT debe tener el formato correcto (ej: 12345678-9)")
    @Column(nullable = false, unique = true, length = 12)
    private String rut;

    @NotBlank(message = "El nombre es obligatorio")
    @Size(min = 2, max = 100, message = "El nombre debe tener entre 2 y 100 caracteres")
    @Column(nullable = false, length = 100)
    private String nombre;

    @NotBlank(message = "El apellido es obligatorio")
    @Size(min = 2, max = 100, message = "El apellido debe tener entre 2 y 100 caracteres")
    @Column(nullable = false, length = 100)
    private String apellido;

    @NotNull(message = "La fecha de nacimiento es obligatoria")
    @Past(message = "La fecha de nacimiento debe ser en el pasado")
    @JsonFormat(pattern = "yyyy-MM-dd")
    @Column(name = "fecha_nacimiento", nullable = false)
    private LocalDate fechaNacimiento;

    @Embedded
    private Direccion direccion;

    /**
     * Calcula y retorna la edad actual de la persona
     * @return edad en años
     */
    @Transient
    public int getEdad() {
        if (fechaNacimiento == null) {
            return 0;
        }
        return Period.between(fechaNacimiento, LocalDate.now()).getYears();
    }

    /**
     * Clase interna embebida para manejar la dirección
     */
    @Embeddable
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Direccion {

        @NotBlank(message = "La calle es obligatoria")
        @Size(max = 200, message = "La calle no puede exceder 200 caracteres")
        @Column(nullable = false, length = 200)
        private String calle;

        @NotBlank(message = "La comuna es obligatoria")
        @Size(max = 100, message = "La comuna no puede exceder 100 caracteres")
        @Column(nullable = false, length = 100)
        private String comuna;

        @NotBlank(message = "La región es obligatoria")
        @Size(max = 100, message = "La región no puede exceder 100 caracteres")
        @Column(nullable = false, length = 100)
        private String region;
    }
}
