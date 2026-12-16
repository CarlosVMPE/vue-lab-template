<script setup lang="ts">
import { onMounted, provide, reactive, toRef } from 'vue';
import { storeToRefs } from 'pinia';
import TaskCard from '@/components/TaskCard.vue';
import { useTaskStore } from '@/stores/useTaskStore';
import type { CreateTaskPayload, TaskStatus } from '@/types/task';
import { TASK_FILTERS_KEY } from '@/injection/taskFiltersKey';
import TaskToolbar from '@/components/TaskToolbar.vue';

const taskStore = useTaskStore();
const { filteredTasks, pendingCount, isLoading, isSubmitting, errorMessage, filter } =
  storeToRefs(taskStore);

const search = toRef(filter.value, 'search');
const status = toRef(filter.value, 'status');

function resetFilters(): void {
  search.value = '';
  status.value = 'all';
}

provide(TASK_FILTERS_KEY, {
  search,
  status,
  resetFilters,
});

const form = reactive<CreateTaskPayload>({
  title: '',
  description: '',
  priority: 'medium',
});

onMounted(() => {
  void taskStore.fetchTasks();
});

async function handleCreate(): Promise<void> {
  const created = await taskStore.addTask({
    title: form.title,
    description: form.description,
    priority: form.priority,
  });

  if (created) {
    form.title = '';
    form.description = '';
    form.priority = 'medium';
  }
}

function handleStatusChange(id: number, status: TaskStatus): void {
  void taskStore.changeTaskStatus(id, status);
}

function handleDeleteTask(id: number) {
  void taskStore.deleteTask(id);
}
</script>

<template>
  <section>
    <h2>Tareas ! (Pendientes: {{ pendingCount }})</h2>

    <form @submit.prevent="handleCreate" style="display: flex; gap: 0.5rem; margin-bottom: 1rem;">
      <input v-model="form.title" type="text" placeholder="Nueva tarea..." required />
      <input v-model="form.description" type="text" placeholder="Descripción opcional" />
      <select v-model="form.priority">
        <option value="low">Baja</option>
        <option value="medium">Media</option>
        <option value="high">Alta</option>
      </select>
      <button type="submit" :disabled="isSubmitting">
        {{ isSubmitting ? 'Guardando...' : 'Agregar' }}
      </button>
    </form>

    <TaskToolbar @reload="taskStore.fetchTasks()" />

    <p v-if="errorMessage" style="color: #b91c1c;">{{ errorMessage }}</p>
    <p v-if="isLoading">Cargando tareas...</p>

    <div v-else-if="filteredTasks.length > 0" style="display: grid; gap: 0.5rem;">
      <TaskCard
        v-for="task in filteredTasks"
        :key="task.id"
        :task="task"
        @status-change="handleStatusChange"
        @delete-task="handleDeleteTask"
      />
    </div>

    <p v-else>No hay tareas que coincidan con el filtro.</p>
  </section>
</template>