package com.retotech.personcrud.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

/**
 * DTO de respuesta para Person que incluye la edad calculada
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PersonResponseDTO {

    private Long id;
    private String rut;
    private String nombre;
    private String apellido;
    
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate fechaNacimiento;
    
    private int edad;
    private DireccionResponseDTO direccion;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class DireccionResponseDTO {
        private String calle;
        private String comuna;
        private String region;
    }
}
