<script setup lang="ts">
import { inject } from 'vue';
import { TASK_FILTERS_KEY } from '@/injection/taskFiltersKey';
import TaskSearchInput from '@/components/TaskSearchInput.vue';

const filtersContext = inject(TASK_FILTERS_KEY);

if (!filtersContext) {
     throw new Error('TaskToolbar debe usarse dentro de TaskView');
}

const { status } = filtersContext;

defineEmits<{ reload: []; }>();

</script>

<template>
     <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;">
          <TaskSearchInput />

          <select v-model="status">
               <option value="all">Todos los estados</option>
               <option value="pending">Pendiente</option>
               <option value="in_progress">En progreso</option>
               <option value="completed">Completada</option>
          </select>

          <button type="button" @click="$emit('reload')">
               Recargar
          </button>
     </div>
</template>