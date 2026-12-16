<script setup lang="ts">
import type { TaskDto, TaskStatus } from '@/types/task';

defineProps<{
  task: TaskDto;
}>();

const emit = defineEmits<{
  statusChange: [id: number, status: TaskStatus];
  deleteTask: [id: number]
}>();

function onSelectChange(id: number, event: Event): void {
  const select = event.target as HTMLSelectElement;
  emit('statusChange', id, select.value as TaskStatus);
}

function onDeleteTask(id: number){
  emit('deleteTask', id)
}
</script>

<template>
  <article style="border: 1px solid #d1d5db; padding: 0.75rem; border-radius: 6px;">
    <strong>{{ task.title }}</strong> — <em>Prioridad: {{ task.priority }}</em>
    <p v-if="task.description" style="margin: 0.25rem 0;">{{ task.description }}</p>

    <label style="display: inline-flex; gap: 0.5rem; align-items: center;">
      <span>Estado:</span>
      <select :value="task.status" @change="onSelectChange(task.id, $event)">
        <option value="pending">pending</option>
        <option value="in_progress">in_progress</option>
        <option value="completed">completed</option>
      </select>
    </label>

    <div style="margin-top: 0.5rem;">
      <RouterLink erLink :to="{ name: 'task-detail', params: { id: task.id } }">
        Ver detalle
      </RouterLink>
      <button @click="onDeleteTask(task.id)">
        Eliminar Tarea
      </button>
    </div>
  </article>
</template>