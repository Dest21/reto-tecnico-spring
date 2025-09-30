import React, { useState, useEffect } from 'react';
import type { Person, PersonResponse } from '../types/Person';
import { validateRut, validatePastDate } from '../utils/validation';

interface PersonFormProps {
  onSubmit: (person: Person) => Promise<void>;
  initialData?: PersonResponse;
  onCancel?: () => void;
}

const PersonForm: React.FC<PersonFormProps> = ({ onSubmit, initialData, onCancel }) => {
  const [formData, setFormData] = useState<Person>({
    rut: '',
    nombre: '',
    apellido: '',
    fechaNacimiento: '',
    direccion: {
      calle: '',
      comuna: '',
      region: '',
    },
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const clearForm = () => {
    setFormData({
      rut: '',
      nombre: '',
      apellido: '',
      fechaNacimiento: '',
      direccion: {
        calle: '',
        comuna: '',
        region: '',
      },
    });
    setErrors({});
  };

  useEffect(() => {
    if (initialData) {
      setFormData({
        id: initialData.id,
        rut: initialData.rut,
        nombre: initialData.nombre,
        apellido: initialData.apellido,
        fechaNacimiento: initialData.fechaNacimiento,
        direccion: initialData.direccion,
      });
    } else {
      clearForm();
    }
  }, [initialData]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.rut.trim()) {
      newErrors.rut = 'El RUT es obligatorio';
    } else if (!validateRut(formData.rut)) {
      newErrors.rut = 'El RUT debe tener el formato correcto (ej: 12345678-9)';
    }

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es obligatorio';
    } else if (formData.nombre.length < 2 || formData.nombre.length > 100) {
      newErrors.nombre = 'El nombre debe tener entre 2 y 100 caracteres';
    }

    if (!formData.apellido.trim()) {
      newErrors.apellido = 'El apellido es obligatorio';
    } else if (formData.apellido.length < 2 || formData.apellido.length > 100) {
      newErrors.apellido = 'El apellido debe tener entre 2 y 100 caracteres';
    }

    if (!formData.fechaNacimiento) {
      newErrors.fechaNacimiento = 'La fecha de nacimiento es obligatoria';
    } else if (!validatePastDate(formData.fechaNacimiento)) {
      newErrors.fechaNacimiento = 'La fecha de nacimiento debe ser en el pasado';
    }

    if (!formData.direccion.calle.trim()) {
      newErrors.calle = 'La calle es obligatoria';
    }

    if (!formData.direccion.comuna.trim()) {
      newErrors.comuna = 'La comuna es obligatoria';
    }

    if (!formData.direccion.region.trim()) {
      newErrors.region = 'La región es obligatoria';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      // Limpiar formulario después de éxito (tanto crear como actualizar)
      clearForm();
    } catch (error) {
      // Los errores se manejan en el componente padre
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name.startsWith('direccion.')) {
      const field = name.split('.')[1];
      setFormData((prev) => ({
        ...prev,
        direccion: {
          ...prev.direccion,
          [field]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    // Limpiar error del campo al escribir
    if (errors[name] || errors[name.split('.')[1]]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        delete newErrors[name.split('.')[1]];
        return newErrors;
      });
    }
  };

  const handleCancel = () => {
    clearForm();
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="person-form">
      <h2>{initialData ? 'Editar Persona' : 'Nueva Persona'}</h2>

      <div className="form-group">
        <label htmlFor="rut">RUT *</label>
        <input
          type="text"
          id="rut"
          name="rut"
          value={formData.rut}
          onChange={handleChange}
          placeholder="12345678-9"
          className={errors.rut ? 'error' : ''}
          autoComplete="off"
        />
        {errors.rut && <span className="error-message">{errors.rut}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="nombre">Nombre *</label>
        <input
          type="text"
          id="nombre"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          placeholder="Ingresa el nombre"
          className={errors.nombre ? 'error' : ''}
          autoComplete="given-name"
        />
        {errors.nombre && <span className="error-message">{errors.nombre}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="apellido">Apellido *</label>
        <input
          type="text"
          id="apellido"
          name="apellido"
          value={formData.apellido}
          onChange={handleChange}
          placeholder="Ingresa el apellido"
          className={errors.apellido ? 'error' : ''}
          autoComplete="family-name"
        />
        {errors.apellido && <span className="error-message">{errors.apellido}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="fechaNacimiento">Fecha de Nacimiento *</label>
        <input
          type="date"
          id="fechaNacimiento"
          name="fechaNacimiento"
          value={formData.fechaNacimiento}
          onChange={handleChange}
          className={errors.fechaNacimiento ? 'error' : ''}
          max={new Date().toISOString().split('T')[0]}
        />
        {errors.fechaNacimiento && (
          <span className="error-message">{errors.fechaNacimiento}</span>
        )}
      </div>

      <div className="form-section">
        <h3>Información de Dirección</h3>

        <div className="form-group">
          <label htmlFor="calle">Calle *</label>
          <input
            type="text"
            id="calle"
            name="direccion.calle"
            value={formData.direccion.calle}
            onChange={handleChange}
            placeholder="Ej: Av. Libertador 123, Depto 45"
            className={errors.calle ? 'error' : ''}
            autoComplete="street-address"
          />
          {errors.calle && <span className="error-message">{errors.calle}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="comuna">Comuna *</label>
          <input
            type="text"
            id="comuna"
            name="direccion.comuna"
            value={formData.direccion.comuna}
            onChange={handleChange}
            placeholder="Ej: Santiago, Providencia, Las Condes"
            className={errors.comuna ? 'error' : ''}
            autoComplete="address-level2"
          />
          {errors.comuna && <span className="error-message">{errors.comuna}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="region">Región *</label>
          <input
            type="text"
            id="region"
            name="direccion.region"
            value={formData.direccion.region}
            onChange={handleChange}
            placeholder="Ej: Región Metropolitana, Valparaíso"
            className={errors.region ? 'error' : ''}
            autoComplete="address-level1"
          />
          {errors.region && <span className="error-message">{errors.region}</span>}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <span className="spinner"></span>
              Guardando...
            </>
          ) : initialData ? (
            'Actualizar Persona'
          ) : (
            'Crear Persona'
          )}
        </button>
        {onCancel && (
          <button type="button" className="btn-secondary" onClick={handleCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default PersonForm;
