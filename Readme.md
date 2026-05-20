# Task Manager Full Stack

Mini aplicación Full Stack de gestión de tareas desarrollada con React y Node.js + Express.

La aplicación permite:

- Agregar tareas
- Visualizar tareas
- Eliminar tareas
- Asignar prioridad
- Visualizar contador de tareas

---

# Tecnologías utilizadas

## Frontend
- React
- Vite
- CSS

## Backend
- Node.js
- Express

---

# Estructura del proyecto

```txt
task-manager/
│
├── backend/
│
└── frontend/
```

---

# Instalación y ejecución

## 1. Clonar el repositorio

```bash
git clone https://github.com/TU-USUARIO/task-manager-fullstack.git
```

---

## 2. Abrir la carpeta del proyecto

```bash
cd task-manager-fullstack
```

---

# Configuración del Backend

## Entrar a la carpeta backend

```bash
cd backend
```

## Instalar dependencias

```bash
npm install
```

## Ejecutar servidor

```bash
npm start
```

El backend correrá en:

```txt
http://localhost:3001
```

---

# Configuración del Frontend

Abrir otra terminal.

## Entrar a la carpeta frontend

```bash
cd frontend
```

## Instalar dependencias

```bash
npm install
```

## Ejecutar aplicación

```bash
npm run dev
```

El frontend correrá en:

```txt
http://localhost:5173
```

---

# API REST

La aplicación utiliza una API REST para la comunicación entre frontend y backend.

## Endpoints

### Obtener tareas

```http
GET /tasks
```

### Crear tarea

```http
POST /tasks
```

### Eliminar tarea

```http
DELETE /tasks/:id
```

---

# Funcionalidades implementadas

- CRUD básico de tareas
- Comunicación Frontend ↔ Backend
- Almacenamiento temporal en memoria
- Diseño moderno con CSS
- Prioridad de tareas
- Contador dinámico
- Fecha automática

---

# Inteligencia Artificial utilizada

Durante el desarrollo del proyecto se utilizaron herramientas de inteligencia artificial para:

- Generación inicial de código
- Estructuración del proyecto
- Corrección de errores
- Mejora visual
- Optimización del desarrollo

---

# Autor

Proyecto realizado como actividad académica de Desarrollo Rápido Full Stack Asistido por IA.