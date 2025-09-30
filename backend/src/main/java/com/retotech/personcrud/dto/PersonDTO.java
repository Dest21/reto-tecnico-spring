package com.retotech.personcrud.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

/**
 * DTO para crear o actualizar una persona
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PersonDTO {

    private Long id;

    @NotBlank(message = "El RUT es obligatorio")
    @Pattern(regexp = "^[0-9]{7,8}-[0-9Kk]$", message = "El RUT debe tener el formato correcto (ej: 12345678-9)")
    private String rut;

    @NotBlank(message = "El nombre es obligatorio")
    @Size(min = 2, max = 100, message = "El nombre debe tener entre 2 y 100 caracteres")
    private String nombre;

    @NotBlank(message = "El apellido es obligatorio")
    @Size(min = 2, max = 100, message = "El apellido debe tener entre 2 y 100 caracteres")
    private String apellido;

    @NotNull(message = "La fecha de nacimiento es obligatoria")
    @Past(message = "La fecha de nacimiento debe ser en el pasado")
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate fechaNacimiento;

    @Valid
    @NotNull(message = "La dirección es obligatoria")
    private DireccionDTO direccion;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class DireccionDTO {

        @NotBlank(message = "La calle es obligatoria")
        @Size(max = 200, message = "La calle no puede exceder 200 caracteres")
        private String calle;

        @NotBlank(message = "La comuna es obligatoria")
        @Size(max = 100, message = "La comuna no puede exceder 100 caracteres")
        private String comuna;

        @NotBlank(message = "La región es obligatoria")
        @Size(max = 100, message = "La región no puede exceder 100 caracteres")
        private String region;
    }
}
