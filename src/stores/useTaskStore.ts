import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import { taskService } from '../services/taskService';
import type { CreateTaskPayload, TaskDto, TaskFilter, TaskStatus } from '../types/task';
import { useDebouncedRef } from '@/composables/useDebouncedRef';

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref<TaskDto[]>([]);
  const isLoading = ref(false);
  const isSubmitting = ref(false);
  const errorMessage = ref<string | null>(null);

  const filter = ref<TaskFilter>({
    search: '',
    status: 'all',
  });

  const searchRef = computed({
    get: () => filter.value.search,
    set: (value: string) => {
      filter.value.search = value;
    },
  });

  const debouncedSearch = useDebouncedRef(searchRef, 300);

  const isDebouncing = computed(
    () => filter.value.search.trim() !== debouncedSearch.value.trim()
  );

  let activeController: AbortController | null = null;

  const filteredTasks = computed(() => {
    const query = debouncedSearch.value.trim().toLowerCase();
    return tasks.value.filter((task) => {
      const matchesStatus = filter.value.status === 'all' || task.status === filter.value.status;
      const matchesSearch =
        !query ||
        task.title.toLowerCase().includes(query) ||
        (task.description?.toLowerCase().includes(query) ?? false);
      return matchesStatus && matchesSearch;
    });
  });

  const pendingCount = computed(
    () => tasks.value.filter((task) => task.status === 'pending').length
  );


  async function fetchTasks(): Promise<void> {
    activeController?.abort();
    activeController = new AbortController();

    isLoading.value = true;
    errorMessage.value = null;

    try {
      tasks.value = await taskService.getTasks(activeController.signal);
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;
      errorMessage.value = (err as Error).message || 'No se pudieron cargar las tareas.';
    } finally {
      isLoading.value = false;
    }
  }

  async function addTask(payload: CreateTaskPayload): Promise<boolean> {
    if (!payload.title.trim()) {
      errorMessage.value = 'El título es obligatorio.';
      return false;
    }

    isSubmitting.value = true;
    errorMessage.value = null;

    try {
      const created = await taskService.createTask(payload);
      tasks.value.unshift(created);
      return true;
    } catch (err) {
      errorMessage.value = (err as Error).message || 'Error al crear la tarea.';
      return false;
    } finally {
      isSubmitting.value = false;
    }
  }

  async function changeTaskStatus(id: number, status: TaskStatus): Promise<void> {
    errorMessage.value = null;
    try {
      const updated = await taskService.updateStatus(id, status);
      const index = tasks.value.findIndex((t) => t.id === id);
      if (index !== -1) {
        tasks.value[index] = updated;
      }
    } catch (err) {
      errorMessage.value = (err as Error).message || 'Error al actualizar el estado.';
    }
  }

  async function deleteTask(id: number): Promise<void>{
    errorMessage.value = null;
    try {
      await taskService.deleteTask(id);
      tasks.value = tasks.value.filter((task) => task.id !== id);
    } catch (err) {
      errorMessage.value = (err as Error).message || 'Error al eliminar la tarea.';
    }
  }

  return {
    tasks,
    filter,
    isLoading,
    isSubmitting,
    errorMessage,
    filteredTasks,
    pendingCount,
    debouncedSearch,
    isDebouncing,
    fetchTasks,
    addTask,
    changeTaskStatus,
    deleteTask
  };
});