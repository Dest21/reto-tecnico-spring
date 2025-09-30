import { useState, useEffect } from 'react';
import PersonForm from './components/PersonForm';
import PersonList from './components/PersonList';
import { personService } from './services/personService';
import type { Person, PersonResponse, ValidationError } from './types/Person';
import './App.css';

function App() {
  const [persons, setPersons] = useState<PersonResponse[]>([]);
  const [editingPerson, setEditingPerson] = useState<PersonResponse | undefined>();
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar personas al montar el componente
  useEffect(() => {
    loadPersons();
  }, []);

  // Auto-limpiar mensajes después de 5 segundos
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const loadPersons = async () => {
    try {
      setIsLoading(true);
      const data = await personService.getAll();
      setPersons(data);
    } catch (error) {
      showMessage('error', 'Error al cargar las personas');
      console.error('Error loading persons:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
  };

  const handleCreate = async (person: Person) => {
    try {
      await personService.create(person);
      showMessage('success', 'Persona creada exitosamente');
      await loadPersons();
      // No lanzamos error para que el formulario se limpie
    } catch (error: any) {
      const errorData = error.response?.data as ValidationError;
      if (errorData?.errors) {
        const errorMessages = Object.values(errorData.errors).join(', ');
        showMessage('error', `Error de validación: ${errorMessages}`);
      } else if (errorData?.message) {
        showMessage('error', errorData.message);
      } else {
        showMessage('error', 'Error al crear la persona');
      }
      throw error;
    }
  };

  const handleUpdate = async (person: Person) => {
    try {
      if (!editingPerson?.id) return;
      await personService.update(editingPerson.id, person);
      showMessage('success', 'Persona actualizada exitosamente');
      setEditingPerson(undefined);
      await loadPersons();
      // No lanzamos error para que el formulario se limpie
    } catch (error: any) {
      const errorData = error.response?.data as ValidationError;
      if (errorData?.errors) {
        const errorMessages = Object.values(errorData.errors).join(', ');
        showMessage('error', `Error de validación: ${errorMessages}`);
      } else if (errorData?.message) {
        showMessage('error', errorData.message);
      } else {
        showMessage('error', 'Error al actualizar la persona');
      }
      throw error;
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await personService.delete(id);
      showMessage('success', 'Persona eliminada exitosamente');
      await loadPersons();
    } catch (error: any) {
      const errorData = error.response?.data as ValidationError;
      showMessage('error', errorData?.message || 'Error al eliminar la persona');
    }
  };

  const handleEdit = (person: PersonResponse) => {
    setEditingPerson(person);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingPerson(undefined);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>CRUD de Personas</h1>
        <p>Sistema de gestión de personas - Reto Técnico Spring Boot + React</p>
        <div className="app-stats">
          <div className="stat-item">
            <span className="stat-number">{persons.length}</span>
            <span className="stat-label">Personas Registradas</span>
          </div>
        </div>
      </header>

      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <main className="app-main">
        <section className="form-section-container">
          <PersonForm
            onSubmit={editingPerson ? handleUpdate : handleCreate}
            initialData={editingPerson}
            onCancel={editingPerson ? handleCancelEdit : undefined}
          />
        </section>

        <section className="list-section-container">
          <PersonList
            persons={persons}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isLoading={isLoading}
          />
        </section>
      </main>

      <footer className="app-footer">
        <p>© 2025 - Desarrollado usando Spring Boot + React + TypeScript</p>
      </footer>
    </div>
  );
}

export default App;
