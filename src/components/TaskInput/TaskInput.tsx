import { useState, FormEvent } from 'react';
import { Task } from '../../types/task';
import { validateTask } from '../../utils/validation';
import './TaskInput.css';

interface TaskInputProps {
  onAddTask: (text: string) => void;
  existingTasks: Task[];
}

export const TaskInput = ({ onAddTask, existingTasks }: TaskInputProps) => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const validationError = validateTask(inputValue, existingTasks);
    if (validationError) {
      setError(validationError);
      return;
    }

    onAddTask(inputValue.trim());
    setInputValue('');
    setError(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    // Clear error when user starts typing
    if (error) {
      setError(null);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-input-form">
      <div className="task-input-container">
        <input
          type="text"
          value={inputValue}
          onChange={handleChange}
          placeholder="Add a new task..."
          className={`task-input ${error ? 'task-input-error' : ''}`}
          aria-label="Task input"
          aria-invalid={!!error}
          aria-describedby={error ? 'task-input-error' : undefined}
        />
        <button type="submit" className="task-input-button" aria-label="Add task">
          Add
        </button>
      </div>
      {error && (
        <div id="task-input-error" className="task-input-error-message" role="alert">
          {error}
        </div>
      )}
    </form>
  );
};

