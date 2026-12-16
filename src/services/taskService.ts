import type {
  CreateTaskPayload,
  JsonPlaceholderTodo,
  TaskDto,
  TaskStatus,
} from '@/types/task';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'https://jsonplaceholder.typicode.com';

function mapTodoToTask(todo: JsonPlaceholderTodo, fallbackMeta?: Partial<TaskDto>): TaskDto {
  return {
    id: todo.id,
    title: todo.title,
    description: fallbackMeta?.description ?? `Usuario #${todo.userId} (JSONPlaceholder)`,
    status: fallbackMeta?.status ?? (todo.completed ? 'completed' : 'pending'),
    priority: fallbackMeta?.priority ?? 'medium',
  };
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    throw new Error(errorText || `Error HTTP ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const taskService = {
  // GET real (limitamos a 10 para mantener la lista manejable)
  async getTasks(signal?: AbortSignal): Promise<TaskDto[]> {
    const todos = await request<JsonPlaceholderTodo[]>('/todos?_limit=10', { signal });
    return todos.map((todo) => mapTodoToTask(todo));
  },

  // POST real (simulado por el servidor, devuelve 201 con el objeto y un id)
  async createTask(payload: CreateTaskPayload): Promise<TaskDto> {
    const createdTodo = await request<JsonPlaceholderTodo>('/todos', {
      method: 'POST',
      body: JSON.stringify({
        userId: 1,
        title: payload.title.trim(),
        completed: false,
      }),
    });

    return mapTodoToTask(createdTodo, {
      title: payload.title.trim(),
      description: payload.description?.trim() || undefined,
      status: 'pending',
      priority: payload.priority,
    });
  },

  // PATCH real (simulado por el servidor)
  async updateStatus(id: number, status: TaskStatus): Promise<TaskDto> {
    const updatedTodo = await request<JsonPlaceholderTodo>(`/todos/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({
        completed: status === 'completed',
      }),
    });

    return mapTodoToTask(updatedTodo, { status });
  },

  // DELETE real (simulado por el servidor)
  async deleteTask(id: number): Promise<void> {
    await request<Record<string, never>>(`/todos/${id}`, {
      method: 'DELETE',
    });
  },
};