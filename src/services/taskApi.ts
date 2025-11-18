import { Task } from '../types/task';

// Mock API delay to simulate network request
const API_DELAY = 1000;

// Mock initial tasks
const MOCK_INITIAL_TASKS: Task[] = [
  { id: '1', text: 'Learn React Testing', completed: false },
  { id: '2', text: 'Write unit tests', completed: true },
  { id: '3', text: 'Implement E2E tests', completed: false },
];

/**
 * Simulates fetching tasks from an API
 * @returns Promise that resolves with an array of tasks
 */
export const fetchTasks = (): Promise<Task[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate 10% chance of error for testing error handling
      if (Math.random() < 0.1) {
        reject(new Error('Failed to fetch tasks. Please try again.'));
      } else {
        resolve([...MOCK_INITIAL_TASKS]);
      }
    }, API_DELAY);
  });
};

