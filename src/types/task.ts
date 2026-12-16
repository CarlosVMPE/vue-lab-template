export type TaskStatus = 'pending' | 'in_progress' | 'completed';

export interface JsonPlaceholderTodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export interface TaskDto {
  id: number;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high';
}

export interface CreateTaskPayload {
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high';
}

export interface TaskFilter {
  search: string;
  status: 'all' | TaskStatus;
}