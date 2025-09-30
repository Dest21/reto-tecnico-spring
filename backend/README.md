# Backend - Person CRUD API

API RESTful desarrollada con Spring Boot 3.5 y Java 21 para gestionar personas.

## 🚀 Tecnologías

- Java 21
- Spring Boot 3.5.0
- Spring Data JPA
- Spring Validation
- MySQL 8.0
- Maven
- Lombok
- Docker

## 📋 Requisitos

- Java 21+
- Maven 3.9+
- MySQL 8.0+ (o usar Docker)

## ⚙️ Configuración

### application.properties

```properties
server.port=8080
spring.datasource.url=jdbc:mysql://localhost:3306/person_db
spring.datasource.username=root
spring.datasource.password=rootpassword
```

## 🏃 Ejecutar

### Con Maven

```bash
./mvnw spring-boot:run
```

### Con Docker

```bash
docker build -t person-crud-backend .
docker run -p 8080:8080 person-crud-backend
```

## 📚 Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /api/persons | Obtener todas las personas |
| GET | /api/persons/{id} | Obtener persona por ID |
| POST | /api/persons | Crear nueva persona |
| PUT | /api/persons/{id} | Actualizar persona |
| DELETE | /api/persons/{id} | Eliminar persona |

## 🧪 Tests

```bash
./mvnw test
```

## 📦 Compilar

```bash
./mvnw clean package
```

El JAR se genera en `target/person-crud-1.0.0.jar`

## 🏗️ Arquitectura

```
com.retotech.personcrud/
├── config/          # Configuración (CORS, etc.)
├── controller/      # Controladores REST
├── dto/             # Data Transfer Objects
├── exception/       # Manejo de excepciones
├── model/           # Entidades JPA
├── repository/      # Repositorios
└── service/         # Lógica de negocio
```

## ✅ Validaciones

- RUT: Formato 12345678-9, único
- Nombre: 2-100 caracteres
- Apellido: 2-100 caracteres
- Fecha de nacimiento: Debe ser en el pasado
- Dirección: Todos los campos obligatorios

## 🔍 Características

- ✅ CRUD completo
- ✅ Validaciones robustas
- ✅ Cálculo automático de edad
- ✅ Manejo de errores global
- ✅ Código limpio y documentado
- ✅ Convenciones Java seguidas
