/**
 * Utilidades de validación para formularios
 */

/**
 * Valida el formato del RUT chileno (12345678-9 o 12345678-K)
 */
export const validateRut = (rut: string): boolean => {
  const rutPattern = /^[0-9]{7,8}-[0-9Kk]$/;
  return rutPattern.test(rut);
};

/**
 * Valida que la fecha sea del pasado
 */
export const validatePastDate = (date: string): boolean => {
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selectedDate < today;
};

/**
 * Formatea errores de validación del servidor
 */
export const formatValidationErrors = (errors: Record<string, string>): string => {
  return Object.entries(errors)
    .map(([field, message]) => `${field}: ${message}`)
    .join('\n');
};
