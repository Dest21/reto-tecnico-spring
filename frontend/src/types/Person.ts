// Tipos TypeScript para el modelo de datos

export interface Direccion {
  calle: string;
  comuna: string;
  region: string;
}

export interface Person {
  id?: number;
  rut: string;
  nombre: string;
  apellido: string;
  fechaNacimiento: string; // formato: YYYY-MM-DD
  direccion: Direccion;
}

export interface PersonResponse extends Person {
  edad: number;
}

export interface ValidationError {
  timestamp: string;
  status: number;
  error: string;
  errors?: Record<string, string>;
  message?: string;
}
