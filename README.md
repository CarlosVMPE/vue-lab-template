# Task Manager — Vue 3 + TypeScript + Pinia Starter Kit

Plantilla base de arquitectura frontend construida con **Vue 3 (`<script setup>`)**, **TypeScript**, **Pinia**, **Vue Router** y **Vitest**. Diseñada como referencia limpia para desarrollo modular, consumo tipado de APIs REST y pruebas unitarias.

---

## Arquitectura del Proyecto

```text
src/
├── components/              # Componentes UI reutilizables y desacoplados del store
│   ├── __tests__/
│   │   └── TaskCard.spec.ts
│   ├── TaskCard.vue         # Tarjeta de tarea (props + emits)
│   ├── TaskSearchInput.vue  # Input de búsqueda con feedback de debounce (inject)
│   └── TaskToolbar.vue      # Barra de filtros y acciones de vista (inject)
├── composables/             # Lógica reactiva reutilizable
│   └── useDebouncedRef.ts   # Retraso reactivo con limpieza en onScopeDispose
├── injection/               # Claves tipadas para provide / inject
│   └── taskFiltersKey.ts    # InjectionKey<TaskFiltersContext>
├── router/                  # Configuración de rutas y navegación
│   └── index.ts             # Rutas /tasks y /tasks/:id
├── services/                # Capa de comunicación HTTP externa
│   └── taskService.ts       # Cliente fetch tipado, AbortSignal y mapeo de DTOs
├── stores/                  # Estado global con Pinia (Setup Stores)
│   ├── __tests__/
│   │   └── useTaskStore.spec.ts
│   └── useTaskStore.ts      # Estado, computed filters, debounce y acciones async
├── types/                   # Contratos e interfaces TypeScript
│   └── task.ts              # TaskDto, CreateTaskPayload, TaskFilter, TaskStatus
├── views/                   # Vistas conectadas al router y al store
│   ├── __tests__/
│   │   └── TaskDetailView.spec.ts
│   ├── TaskDetailView.vue   # Detalle dinámico por route.params.id
│   └── TaskView.vue         # Vista principal, formulario y proveedor de filtros
├── App.vue                  # Layout principal con <RouterView/>
└── main.ts                  # Inicialización de Vue, Pinia y Vue Router

```

## Requisitos
- Node.js 18+
- npm

1. Instalar dependencias

```npm install```

2. Variables de entorno

```VITE_API_BASE_URL=[https://jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com)```

3. Scripts disponibles

# Levantar servidor local de desarrollo (Vite)
npm run dev

# Ejecutar la suite completa de pruebas unitarias una vez
npm test

# Ejecutar Vitest en modo interactivo (watch)
npm run test:watch

# Verificar tipos de TypeScript y generar bundle de producción
npm run build