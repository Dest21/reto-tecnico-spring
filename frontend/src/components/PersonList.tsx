import React from 'react';
import type { PersonResponse } from '../types/Person';

interface PersonListProps {
  persons: PersonResponse[];
  onEdit: (person: PersonResponse) => void;
  onDelete: (id: number) => void;
  isLoading: boolean;
}

const PersonList: React.FC<PersonListProps> = ({ persons, onEdit, onDelete, isLoading }) => {
  if (isLoading) {
    return (
      <div className="person-list">
        <div className="loading">
          <span>Cargando personas...</span>
        </div>
      </div>
    );
  }

  if (persons.length === 0) {
    return (
      <div className="person-list">
        <h2>Lista de Personas (0)</h2>
        <div className="empty-state">
          <p>No hay personas registradas.</p>
          <p>¡Utiliza el formulario de arriba para crear la primera!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="person-list">
      <h2>Lista de Personas ({persons.length})</h2>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>RUT</th>
              <th>Nombre Completo</th>
              <th>Fecha de Nacimiento</th>
              <th>Edad</th>
              <th>Dirección</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {persons.map((person) => (
              <tr key={person.id}>
                <td>
                  <span className="rut-badge">{person.rut}</span>
                </td>
                <td>
                  <div className="person-name">
                    <strong>{person.nombre} {person.apellido}</strong>
                  </div>
                </td>
                <td>
                  <span className="date-display">
                    {new Date(person.fechaNacimiento).toLocaleDateString('es-CL', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                </td>
                <td>
                  <span className="age-badge">{person.edad} años</span>
                </td>
                <td>
                  <div className="address-display">
                    <div className="address-street">{person.direccion.calle}</div>
                    <div className="address-location">
                      {person.direccion.comuna}, {person.direccion.region}
                    </div>
                  </div>
                </td>
                <td>
                  <div className="actions">
                    <button
                      onClick={() => onEdit(person)}
                      className="btn-edit"
                      title={`Editar ${person.nombre} ${person.apellido}`}
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => {
                        if (
                          window.confirm(
                            `¿Está seguro de eliminar a ${person.nombre} ${person.apellido}?\n\nEsta acción no se puede deshacer.`
                          )
                        ) {
                          onDelete(person.id!);
                        }
                      }}
                      className="btn-danger"
                      title={`Eliminar ${person.nombre} ${person.apellido}`}
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PersonList;
