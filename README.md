# CRUD de Personas - Desafío Técnico

Sistema completo de gestión de personas (CRUD) desarrollado con Spring Boot, React, TypeScript, MySQL y Docker.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Arquitectura del Proyecto](#arquitectura-del-proyecto)
- [Requisitos Previos](#requisitos-previos)
- [Instalación y Despliegue](#instalación-y-despliegue)
- [Uso de la Aplicación](#uso-de-la-aplicación)
- [API Endpoints](#api-endpoints)
- [Estructura del Proyecto](#estructura-del-proyecto)

## ✨ Características

### Funcionalidades Implementadas

- ✅ **CRUD Completo**: Crear, Leer, Actualizar y Eliminar personas
- ✅ **Validaciones Robustas**: 
  - Validación de formato de RUT (12345678-9)
  - Validación de campos obligatorios
  - Validación de fechas en el pasado
  - Validación de duplicados de RUT
- ✅ **Cálculo Automático de Edad**: La edad se calcula automáticamente a partir de la fecha de nacimiento
- ✅ **Gestión de Dirección Completa**: Calle, Comuna y Región
- ✅ **Manejo de Errores**: Mensajes claros y específicos para cada tipo de error
- ✅ **Interfaz Intuitiva**: Formulario reactivo con validaciones en tiempo real
- ✅ **Persistencia en Base de Datos**: Los datos se almacenan en MySQL

### Datos de Persona

Cada persona contiene:
- **RUT** (formato: 12345678-9)
- **Nombre**
- **Apellido**
- **Fecha de Nacimiento** (se muestra la edad calculada)
- **Dirección**:
  - Calle
  - Comuna
  - Región

## 🛠 Tecnologías

### Backend
- **Java 21**
- **Spring Boot 3.5.0**
  - Spring Web
  - Spring Data JPA
  - Spring Validation
- **Maven** (gestión de dependencias)
- **MySQL 8.0** (base de datos)
- **Lombok** (reducir boilerplate)

### Frontend
- **React 18.3**
- **TypeScript 5.3**
- **Vite 5.1** (bundler)
- **Axios** (cliente HTTP)
- **CSS moderno** (estilos personalizados)

### DevOps
- **Docker** y **Docker Compose**
- **Nginx** (servidor web para producción)

## 🏗 Arquitectura del Proyecto

```
┌─────────────────┐      HTTP/REST      ┌──────────────────┐      JDBC      ┌──────────┐
│                 │ ◄───────────────────►│                  │◄───────────────►│          │
│  React Frontend │                      │  Spring Backend  │                 │  MySQL   │
│  (TypeScript)   │                      │   (Java 21)      │                 │  8.0     │
│                 │                      │                  │                 │          │
└─────────────────┘                      └──────────────────┘                 └──────────┘
     Nginx:80                                 Port:8080                        Port:3306
```

### Flujo de la Aplicación

1. **Frontend (React + TypeScript)**:
   - El usuario interactúa con la interfaz
   - Los componentes React manejan el estado y la lógica de UI
   - Las validaciones se ejecutan en el cliente antes de enviar datos
   - Axios realiza llamadas HTTP al backend

2. **Backend (Spring Boot)**:
   - Los controladores REST reciben las peticiones HTTP
   - Las validaciones se ejecutan con Bean Validation
   - Los servicios implementan la lógica de negocio
   - Los repositorios JPA manejan la persistencia
   - El manejador global de excepciones retorna errores estructurados

3. **Base de Datos (MySQL)**:
   - Almacena las personas de forma persistente
   - Hibernate gestiona el esquema automáticamente
   - Se mantiene la integridad referencial

### Capas del Backend

```
┌─────────────────────────────────────────────┐
│          Controller Layer                    │
│  (PersonController - REST API)               │
└──────────────────┬──────────────────────────┘
                   │
┌──────────────────▼──────────────────────────┐
│          Service Layer                       │
│  (PersonService - Business Logic)            │
└──────────────────┬──────────────────────────┘
                   │
┌──────────────────▼──────────────────────────┐
│       Repository Layer                       │
│  (PersonRepository - Data Access)            │
└──────────────────┬──────────────────────────┘
                   │
┌──────────────────▼──────────────────────────┐
│          Database (MySQL)                    │
└─────────────────────────────────────────────┘
```

## 📦 Requisitos Previos

- **Docker** (versión 20.10 o superior)
- **Docker Compose** (versión 2.0 o superior)

**Nota**: No necesitas tener instalado Java, Node.js, ni MySQL localmente. Docker se encarga de todo.

## 🚀 Instalación y Despliegue

### Opción 1: Despliegue con Docker (Recomendado)

Esta es la forma más sencilla de ejecutar la aplicación completa.

1. **Clonar o descargar el proyecto**:
   ```powershell
   cd C:\Users\user\Documents\Proyectos\reto-tecnico-spring
   ```

2. **Copiar el archivo de variables de entorno** (opcional):
   ```powershell
   Copy-Item .env.example .env
   ```

3. **Construir y levantar todos los servicios**:
   ```powershell
   docker-compose up --build
   ```

   Este comando:
   - Construye las imágenes Docker del backend y frontend
   - Descarga la imagen de MySQL
   - Crea la red entre los servicios
   - Levanta los 3 contenedores

4. **Esperar a que los servicios estén listos**:
   - MySQL: ~10-15 segundos
   - Backend: ~30-40 segundos (espera a que MySQL esté listo)
   - Frontend: ~5 segundos

5. **Acceder a la aplicación**:
   - **Frontend**: http://localhost
   - **Backend API**: http://localhost:8080/api/persons
   - **MySQL**: localhost:3306 (usuario: root, password: rootpassword)

### Detener la Aplicación

```powershell
docker-compose down
```

Para eliminar también los volúmenes (base de datos):
```powershell
docker-compose down -v
```

### Opción 2: Desarrollo Local

Si deseas ejecutar los servicios por separado para desarrollo:

#### Backend

1. **Requisitos**: Java 21 y Maven instalados

2. **Levantar MySQL con Docker**:
   ```powershell
   docker run -d -p 3306:3306 `
     -e MYSQL_ROOT_PASSWORD=rootpassword `
     -e MYSQL_DATABASE=person_db `
     --name mysql-dev mysql:8.0
   ```

3. **Ejecutar el backend**:
   ```powershell
   cd backend
   ./mvnw spring-boot:run
   ```

   El backend estará disponible en: http://localhost:8080

#### Frontend

1. **Requisitos**: Node.js 20+ y npm instalados

2. **Instalar dependencias**:
   ```powershell
   cd frontend
   npm install
   ```

3. **Configurar variables de entorno**:
   ```powershell
   Copy-Item .env.example .env
   ```

4. **Ejecutar en modo desarrollo**:
   ```powershell
   npm run dev
   ```

   El frontend estará disponible en: http://localhost:5173

## 📱 Uso de la Aplicación

### Crear una Persona

1. Completa el formulario en la parte superior de la página
2. Todos los campos son obligatorios
3. El RUT debe tener el formato: 12345678-9 o 12345678-K
4. La fecha de nacimiento debe ser en el pasado
5. Haz clic en "Crear"

### Ver Personas

- La tabla muestra todas las personas registradas
- Se muestra la edad calculada automáticamente
- Puedes ver todos los datos incluyendo la dirección completa

### Editar una Persona

1. Haz clic en el botón "Editar" de la persona que deseas modificar
2. El formulario se llenará con los datos actuales
3. Modifica los campos que desees
4. Haz clic en "Actualizar"

### Eliminar una Persona

1. Haz clic en el botón "Eliminar"
2. Confirma la acción en el diálogo
3. La persona será eliminada permanentemente

## 🔌 API Endpoints

El backend expone los siguientes endpoints REST:

### GET /api/persons
Obtiene todas las personas registradas.

**Respuesta exitosa** (200):
```json
[
  {
    "id": 1,
    "rut": "12345678-9",
    "nombre": "Juan",
    "apellido": "Pérez",
    "fechaNacimiento": "1990-05-15",
    "edad": 34,
    "direccion": {
      "calle": "Av. Libertador 123",
      "comuna": "Santiago",
      "region": "Región Metropolitana"
    }
  }
]
```

### GET /api/persons/{id}
Obtiene una persona específica por su ID.

**Parámetros**:
- `id` (path): ID de la persona

**Respuesta exitosa** (200): Objeto Person
**Error** (404): Persona no encontrada

### POST /api/persons
Crea una nueva persona.

**Body**:
```json
{
  "rut": "12345678-9",
  "nombre": "Juan",
  "apellido": "Pérez",
  "fechaNacimiento": "1990-05-15",
  "direccion": {
    "calle": "Av. Libertador 123",
    "comuna": "Santiago",
    "region": "Región Metropolitana"
  }
}
```

**Respuesta exitosa** (201): Objeto Person creado
**Error** (400): Errores de validación
**Error** (409): RUT ya existe

### PUT /api/persons/{id}
Actualiza una persona existente.

**Parámetros**:
- `id` (path): ID de la persona

**Body**: Igual que POST

**Respuesta exitosa** (200): Objeto Person actualizado
**Error** (404): Persona no encontrada
**Error** (409): RUT ya existe para otra persona

### DELETE /api/persons/{id}
Elimina una persona.

**Parámetros**:
- `id` (path): ID de la persona

**Respuesta exitosa** (204): Sin contenido
**Error** (404): Persona no encontrada

### Manejo de Errores

Todos los errores siguen este formato:

```json
{
  "timestamp": "2025-09-30T10:30:00",
  "status": 400,
  "error": "Validation Failed",
  "errors": {
    "rut": "El RUT debe tener el formato correcto",
    "nombre": "El nombre es obligatorio"
  }
}
```

## 📁 Estructura del Proyecto

```
reto-tecnico-spring/
├── backend/                          # Aplicación Spring Boot
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/retotech/personcrud/
│   │   │   │   ├── PersonCrudApplication.java      # Clase principal
│   │   │   │   ├── config/
│   │   │   │   │   └── WebConfig.java              # Configuración CORS
│   │   │   │   ├── controller/
│   │   │   │   │   └── PersonController.java       # Endpoints REST
│   │   │   │   ├── dto/
│   │   │   │   │   ├── PersonDTO.java              # DTO entrada
│   │   │   │   │   └── PersonResponseDTO.java      # DTO salida
│   │   │   │   ├── exception/
│   │   │   │   │   ├── BusinessException.java
│   │   │   │   │   ├── ResourceNotFoundException.java
│   │   │   │   │   └── GlobalExceptionHandler.java # Manejo errores
│   │   │   │   ├── model/
│   │   │   │   │   └── Person.java                 # Entidad JPA
│   │   │   │   ├── repository/
│   │   │   │   │   └── PersonRepository.java       # Repositorio JPA
│   │   │   │   └── service/
│   │   │   │       └── PersonService.java          # Lógica de negocio
│   │   │   └── resources/
│   │   │       └── application.properties          # Configuración
│   │   └── test/                                    # Tests unitarios
│   ├── Dockerfile                                   # Imagen Docker backend
│   └── pom.xml                                      # Dependencias Maven
│
├── frontend/                         # Aplicación React
│   ├── src/
│   │   ├── components/
│   │   │   ├── PersonForm.tsx                      # Formulario CRUD
│   │   │   └── PersonList.tsx                      # Lista de personas
│   │   ├── services/
│   │   │   └── personService.ts                    # Cliente API
│   │   ├── types/
│   │   │   └── Person.ts                           # Tipos TypeScript
│   │   ├── utils/
│   │   │   └── validation.ts                       # Validaciones
│   │   ├── App.tsx                                 # Componente principal
│   │   ├── App.css                                 # Estilos
│   │   ├── main.tsx                                # Punto de entrada
│   │   └── vite-env.d.ts                          # Tipos de Vite
│   ├── public/                                      # Assets estáticos
│   ├── Dockerfile                                   # Imagen Docker frontend
│   ├── nginx.conf                                   # Configuración Nginx
│   ├── index.html                                   # HTML principal
│   ├── package.json                                 # Dependencias npm
│   ├── tsconfig.json                               # Configuración TypeScript
│   └── vite.config.ts                              # Configuración Vite
│
├── docker-compose.yml                # Orquestación de servicios
├── .env.example                      # Variables de entorno ejemplo
├── .gitignore                        # Archivos ignorados por Git
└── README.md                         # Este archivo
```

## 🔧 Configuración Avanzada

### Variables de Entorno

Puedes personalizar la configuración creando un archivo `.env` basado en `.env.example`:

```env
# MySQL
MYSQL_ROOT_PASSWORD=tu_password_seguro
MYSQL_DATABASE=person_db

# Backend
SPRING_DATASOURCE_URL=jdbc:mysql://mysql:3306/person_db
SPRING_DATASOURCE_USERNAME=root
SPRING_DATASOURCE_PASSWORD=tu_password_seguro

# Frontend
VITE_API_URL=http://localhost:8080/api
```

### Persistencia de Datos

Los datos de MySQL se almacenan en un volumen Docker llamado `mysql_data`. Esto significa que los datos persisten incluso si detienes y vuelves a levantar los contenedores.

Para borrar todos los datos:
```powershell
docker-compose down -v
```

## 🧪 Testing

### Backend

Para ejecutar los tests del backend:

```powershell
cd backend
./mvnw test
```

### Frontend

Para ejecutar los tests del frontend:

```powershell
cd frontend
npm test
```

## 📊 Validaciones Implementadas

### Backend (Bean Validation)
- RUT: Formato válido chileno, único en el sistema
- Nombre: Obligatorio, 2-100 caracteres
- Apellido: Obligatorio, 2-100 caracteres
- Fecha de Nacimiento: Obligatoria, debe ser en el pasado
- Calle: Obligatoria, máximo 200 caracteres
- Comuna: Obligatoria, máximo 100 caracteres
- Región: Obligatoria, máximo 100 caracteres

### Frontend (Validación en tiempo real)
- Todas las validaciones del backend
- Feedback visual inmediato
- Mensajes de error específicos
- Prevención de envío si hay errores

## 🐛 Troubleshooting

### El backend no se conecta a MySQL
- Verifica que MySQL esté levantado: `docker ps`
- Espera 10-15 segundos después de levantar MySQL
- Revisa los logs: `docker logs person-crud-backend`

### El frontend no puede conectarse al backend
- Verifica que el backend esté corriendo en el puerto 8080
- Revisa la configuración de CORS en `WebConfig.java`
- Verifica la variable `VITE_API_URL` en el frontend

### Puerto ya en uso
Si algún puerto (80, 8080, 3306) está ocupado:
```powershell
# Modificar docker-compose.yml
# Cambiar "80:80" por "8081:80" por ejemplo
```

## 👨‍💻 Comentarios del Desarrollo

### Decisiones Técnicas

1. **Spring Boot 3.5**: Utiliza las últimas características de Java 21 y mejoras de rendimiento
2. **TypeScript**: Proporciona type safety y mejor experiencia de desarrollo
3. **Vite**: Build tool moderno, más rápido que Create React App
4. **Docker Multi-stage**: Optimiza el tamaño de las imágenes (build y runtime separados)
5. **Nginx**: Servidor web eficiente para servir el frontend en producción
6. **Bean Validation**: Validaciones declarativas y consistentes
7. **DTOs**: Separación clara entre la capa de presentación y el modelo de dominio

### Posibles Mejoras Futuras

- Agregar autenticación y autorización (Spring Security + JWT)
- Implementar paginación para grandes volúmenes de datos
- Agregar búsqueda y filtros avanzados
- Implementar tests end-to-end con Selenium o Cypress
- Agregar observabilidad (métricas, logs estructurados, tracing)
- Implementar caché con Redis
- Agregar CI/CD con GitHub Actions o GitLab CI

## 📄 Licencia

Este proyecto fue desarrollado como parte de un desafío técnico.

---

**Desarrollado con ❤️ usando Spring Boot, React, TypeScript y Docker**
