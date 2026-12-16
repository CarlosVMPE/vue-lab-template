
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import { createMemoryHistory, createRouter } from 'vue-router';
import { createPinia, setActivePinia } from 'pinia';

import { taskService } from '@/services/taskService';
import type { TaskDto } from '@/types/task';
import TaskDetailView from '@/view/TaskDetailView.vue';

vi.mock('@/services/taskService', () => ({
  taskService: {
    getTasks: vi.fn(),
    createTask: vi.fn(),
    updateStatus: vi.fn(),
    deleteTask: vi.fn(),
  },
}));

const mockTasks: TaskDto[] = [
  {
    id: 42,
    title: 'Implementar detalle por ID',
    description: 'Leer parámetro de ruta y navegar de regreso',
    status: 'in_progress',
    priority: 'high',
  },
];

function makeTestRouter() {
  const DummyTasksView = { template: '<div>Listado de tareas</div>' };

  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/tasks', name: 'tasks', component: DummyTasksView },
      { path: '/tasks/:id', name: 'task-detail', component: TaskDetailView },
    ],
  });
}

describe('TaskDetailView', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    vi.clearAllMocks();
  });

  it('carga las tareas si el store está vacío y muestra el detalle según route.params.id', async () => {
    vi.mocked(taskService.getTasks).mockResolvedValueOnce(mockTasks);

    const router = makeTestRouter();
    await router.push('/tasks/42');
    await router.isReady();

    const wrapper = mount(TaskDetailView, {
      global: {
        plugins: [router],
      },
    });

    await flushPromises();

    expect(taskService.getTasks).toHaveBeenCalledTimes(1);
    expect(wrapper.text()).toContain('Implementar detalle por ID');
    expect(wrapper.text()).toContain('42');
    expect(wrapper.text()).toContain('in_progress');
  });

  it('navega de regreso a la ruta tasks al hacer clic en volver', async () => {
    vi.mocked(taskService.getTasks).mockResolvedValueOnce(mockTasks);

    const router = makeTestRouter();
    await router.push('/tasks/42');
    await router.isReady();

    const pushSpy = vi.spyOn(router, 'push');

    const wrapper = mount(TaskDetailView, {
      global: {
        plugins: [router],
      },
    });

    await flushPromises();

    const backButton = wrapper.find('button');
    await backButton.trigger('click');

    expect(pushSpy).toHaveBeenCalledWith({ name: 'tasks' });
  });
});