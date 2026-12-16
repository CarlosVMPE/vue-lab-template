import { createRouter, createWebHistory } from 'vue-router';
import TasksView from '@/view/TaskView.vue';
import TaskDetailView from '@/view/TaskDetailView.vue';

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/tasks',
    },
    {
      path: '/tasks',
      name: 'tasks',
      component: TasksView,
    },
    {
      path: '/tasks/:id',
      name: 'task-detail',
      component: TaskDetailView,
    },
  ],
});