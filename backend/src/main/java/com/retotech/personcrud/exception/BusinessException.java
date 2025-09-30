package com.retotech.personcrud.exception;

/**
 * Excepción personalizada para conflictos de negocio (duplicados, etc.)
 */
public class BusinessException extends RuntimeException {
    
    public BusinessException(String message) {
        super(message);
    }
}
