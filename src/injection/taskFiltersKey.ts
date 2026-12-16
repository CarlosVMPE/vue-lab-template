import type { InjectionKey, Ref } from 'vue';
import type { TaskStatus } from '@/types/task';

export interface TaskFiltersContext {
  search: Ref<string>;
  status: Ref<'all' | TaskStatus>;
  resetFilters: () => void;
}

export const TASK_FILTERS_KEY: InjectionKey<TaskFiltersContext> = Symbol('TASK_FILTERS_KEY');