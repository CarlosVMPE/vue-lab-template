import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import TaskCard from '@/components/TaskCard.vue';
import type { TaskDto } from '@/types/task';

const mockTask: TaskDto = {
  id: 10,
  title: 'Revisar PR de frontend',
  description: 'Verificar tipado estricto',
  status: 'pending',
  priority: 'high',
};

describe('TaskCard', () => {
  it('renderiza el título, descripción y prioridad recibidos por props', () => {
    const wrapper = mount(TaskCard, {
      props: { task: mockTask },
      global: {
        stubs: {
          RouterLink: true,
        },
      },
    });

    expect(wrapper.text()).toContain('Revisar PR de frontend');
    expect(wrapper.text()).toContain('Verificar tipado estricto');
    expect(wrapper.text()).toContain('high');
  });

  it('emite statusChange con el id y el nuevo estado al cambiar el select', async () => {
    const wrapper = mount(TaskCard, {
      props: { task: mockTask },
      global: {
        stubs: {
          RouterLink: true,
        },
      },
    });

    const select = wrapper.find('select');
    await select.setValue('completed');

    const emitted = wrapper.emitted('statusChange');
    expect(emitted).toBeTruthy();
    expect(emitted?.[0]).toEqual([10, 'completed']);
  });
});