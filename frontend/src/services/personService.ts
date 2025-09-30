import axios from 'axios';
import type { Person, PersonResponse } from '../types/Person';

// URL base de la API - se puede configurar mediante variable de entorno
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Servicio para interactuar con la API de Personas
 */
export const personService = {
  /**
   * Obtiene todas las personas
   */
  getAll: async (): Promise<PersonResponse[]> => {
    const response = await api.get<PersonResponse[]>('/persons');
    return response.data;
  },

  /**
   * Obtiene una persona por su ID
   */
  getById: async (id: number): Promise<PersonResponse> => {
    const response = await api.get<PersonResponse>(`/persons/${id}`);
    return response.data;
  },

  /**
   * Crea una nueva persona
   */
  create: async (person: Person): Promise<PersonResponse> => {
    const response = await api.post<PersonResponse>('/persons', person);
    return response.data;
  },

  /**
   * Actualiza una persona existente
   */
  update: async (id: number, person: Person): Promise<PersonResponse> => {
    const response = await api.put<PersonResponse>(`/persons/${id}`, person);
    return response.data;
  },

  /**
   * Elimina una persona
   */
  delete: async (id: number): Promise<void> => {
    await api.delete(`/persons/${id}`);
  },
};

export default api;
