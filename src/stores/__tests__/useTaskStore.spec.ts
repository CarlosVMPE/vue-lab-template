import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';
import { taskService } from '@/services/taskService';
import { useTaskStore } from '@/stores/useTaskStore';
import type { TaskDto } from '@/types/task';

vi.mock('@/services/taskService', () => ({
     taskService: {
          getTasks: vi.fn(),
          createTask: vi.fn(),
          updateStatus: vi.fn(),
          deleteTask: vi.fn(),
     },
}));

const sampleTasks: TaskDto[] = [
     {
          id: 1,
          title: 'Configurar endpoint en .NET',
          description: 'Crear controlador y DTOs',
          status: 'pending',
          priority: 'high',
     },
     {
          id: 2,
          title: 'Probar store con Vitest',
          description: 'Cubrir casos de éxito y error',
          status: 'completed',
          priority: 'medium',
     },
];

describe('useTaskStore', () => {
     beforeEach(() => {
          setActivePinia(createPinia());
          vi.clearAllMocks();
     });

     it('carga las tareas correctamente y actualiza isLoading', async () => {
          vi.mocked(taskService.getTasks).mockResolvedValueOnce(sampleTasks);

          const store = useTaskStore();
          const promise = store.fetchTasks();
          expect(store.isLoading).toBe(true);

          await promise;

          expect(store.isLoading).toBe(false);
          expect(store.tasks).toHaveLength(2);
          expect(store.errorMessage).toBeNull();
     });

     it('guarda el mensaje de error si fetchTasks falla', async () => {
          vi.mocked(taskService.getTasks).mockRejectedValueOnce(new Error('Fallo de red'));

          const store = useTaskStore();
          await store.fetchTasks();

          expect(store.isLoading).toBe(false);
          expect(store.tasks).toEqual([]);
          expect(store.errorMessage).toBe('Fallo de red');
     });

     it('agrega una nueva tarea al inicio de la lista', async () => {
          const created: TaskDto = {
               id: 99,
               title: 'Nueva tarea de prueba',
               status: 'pending',
               priority: 'low',
          };
          vi.mocked(taskService.createTask).mockResolvedValueOnce(created);

          const store = useTaskStore();
          store.tasks = [...sampleTasks];

          const ok = await store.addTask({
               title: 'Nueva tarea de prueba',
               priority: 'low',
          });

          expect(ok).toBe(true);
          expect(store.tasks[0]).toEqual(created);
          expect(store.tasks).toHaveLength(3);
     });

     describe('useTaskStore - debouncedSearch', () => {
          beforeEach(() => {
               vi.useFakeTimers();
               setActivePinia(createPinia());
               vi.clearAllMocks();
          });

          afterEach(() => {
               vi.useRealTimers();
          });

          it('no aplica el filtro de búsqueda antes de que cumpla el debounce y sí tras avanzar el tiempo', async () => {
               vi.mocked(taskService.getTasks).mockResolvedValueOnce(sampleTasks);

               const store = useTaskStore();
               await store.fetchTasks();

               store.filter.search = 'Vitest';

               // Antes de los 300ms, debouncedSearch aún no ha actualizado el filtro
               expect(store.isDebouncing).toBe(true);
               expect(store.filteredTasks).toHaveLength(2);

               // Avanzamos 299ms: todavía no cumple el delay
               await vi.advanceTimersByTimeAsync(299);
               expect(store.filteredTasks).toHaveLength(2);

               // Avanzamos 1ms más (300ms en total): ya se estabilizó debouncedSearch
               await vi.advanceTimersByTimeAsync(1);
               expect(store.isDebouncing).toBe(false);
               expect(store.filteredTasks).toHaveLength(1);
               expect(store.filteredTasks[0]?.title).toBe('Probar store con Vitest');
          });
     });
});