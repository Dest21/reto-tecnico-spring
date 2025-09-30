# Frontend - Person CRUD

Aplicación web desarrollada con React 18, TypeScript y Vite para gestionar personas.

## 🚀 Tecnologías

- React 18.3
- TypeScript 5.3
- Vite 5.1
- Axios
- CSS moderno
- Docker + Nginx

## 📋 Requisitos

- Node.js 20+
- npm 10+

## ⚙️ Configuración

### Variables de Entorno

Crear archivo `.env`:

```env
VITE_API_URL=http://localhost:8080/api
```

## 🏃 Ejecutar

### Modo Desarrollo

```bash
npm install
npm run dev
```

La aplicación estará en: http://localhost:5173

### Modo Producción

```bash
npm run build
npm run preview
```

### Con Docker

```bash
docker build -t person-crud-frontend .
docker run -p 80:80 person-crud-frontend
```

## 📦 Scripts

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Compilar para producción
- `npm run preview` - Preview de build de producción
- `npm run lint` - Linter de código

## 🏗️ Estructura

```
src/
├── components/      # Componentes React
│   ├── PersonForm.tsx
│   └── PersonList.tsx
├── services/        # Servicios API
│   └── personService.ts
├── types/           # Tipos TypeScript
│   └── Person.ts
├── utils/           # Utilidades
│   └── validation.ts
├── App.tsx          # Componente principal
├── App.css          # Estilos globales
└── main.tsx         # Punto de entrada
```

## 🎨 Características

- ✅ Interfaz moderna y responsive
- ✅ Validación en tiempo real
- ✅ Manejo de errores
- ✅ Feedback visual
- ✅ Formularios controlados
- ✅ Type safety con TypeScript
- ✅ Código modular y reutilizable

## 🔍 Componentes

### PersonForm
Formulario para crear y editar personas con validaciones.

### PersonList
Tabla para visualizar, editar y eliminar personas.

### App
Componente principal que orquesta la aplicación.

## 📱 Responsive

La aplicación es completamente responsive y se adapta a:
- Desktop (1280px+)
- Tablet (768px - 1279px)
- Mobile (< 768px)

## 🎨 Estilos

Se utiliza CSS vanilla con:
- Variables CSS
- Flexbox y Grid
- Media queries
- Transiciones suaves
- Dark mode por defecto

## 🧪 Validaciones Frontend

- RUT: Formato correcto chileno
- Nombre: Obligatorio, 2-100 caracteres
- Apellido: Obligatorio, 2-100 caracteres
- Fecha: Obligatoria, en el pasado
- Dirección: Todos los campos obligatorios

## 🔧 Configuración Vite

El proyecto usa Vite como bundler por su velocidad y simplicidad:
- Hot Module Replacement (HMR)
- Build optimizado
- TypeScript out-of-the-box
- Plugin React oficial
