export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export type TaskStatus = 'idle' | 'loading' | 'success' | 'error';

export interface TaskState {
  tasks: Task[];
  status: TaskStatus;
  error: string | null;
}

