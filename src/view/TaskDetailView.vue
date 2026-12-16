<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useTaskStore } from '@/stores/useTaskStore';

const route = useRoute();
const router = useRouter();
const taskStore = useTaskStore();
const { tasks, isLoading } = storeToRefs(taskStore);

const taskId = computed(() => Number(route.params.id));

const task = computed(() => tasks.value.find((item) => item.id === taskId.value));

onMounted(() => {
  if (tasks.value.length === 0) {
    void taskStore.fetchTasks();
  }
});

function goBack(): void {
  void router.push({ name: 'tasks' });
}
</script>

<template>
  <section>
    <button type="button" @click="goBack" style="margin-bottom: 1rem;">← Volver al listado</button>

    <p v-if="isLoading">Cargando detalle...</p>

    <div v-else-if="task" style="border: 1px solid #d1d5db; padding: 1rem; border-radius: 6px;">
      <h2>{{ task.title }}</h2>
      <p><strong>ID:</strong> {{ task.id }}</p>
      <p><strong>Estado:</strong> {{ task.status }}</p>
      <p><strong>Prioridad:</strong> {{ task.priority }}</p>
      <p><strong>Descripción:</strong> {{ task.description || 'Sin descripción' }}</p>
    </div>

    <p v-else>No se encontró la tarea con ID {{ taskId }}.</p>
  </section>
</template>