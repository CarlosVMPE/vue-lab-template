<script setup lang="ts">
import { inject } from 'vue';
import { storeToRefs } from 'pinia';
import { TASK_FILTERS_KEY } from '@/injection/taskFiltersKey';
import { useTaskStore } from '@/stores/useTaskStore';

const filtersContext = inject(TASK_FILTERS_KEY);
const taskStore = useTaskStore();

if (!filtersContext) {
  throw new Error('TaskSearchInput debe usarse dentro de TaskView');
}

const { search, resetFilters } = filtersContext;
const { isDebouncing } = storeToRefs(taskStore);
</script>

<template>
  <input
    v-model="search"
    type="search"
    placeholder="Buscar por título o descripción..."
  />
  <span v-if="isDebouncing" style="font-size: 0.85rem; opacity: 0.75;">
    Buscando...
  </span>
  <button type="button" @click="resetFilters">
    Limpiar filtros
  </button>
</template>