import { Task } from '../types/task';

export const validateTask = (text: string, existingTasks: Task[]): string | null => {
  const trimmedText = text.trim();

  if (trimmedText.length === 0) {
    return 'Task cannot be empty';
  }

  const isDuplicate = existingTasks.some(
    (task) => task.text.toLowerCase().trim() === trimmedText.toLowerCase()
  );

  if (isDuplicate) {
    return 'Task already exists';
  }

  return null;
};

