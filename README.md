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