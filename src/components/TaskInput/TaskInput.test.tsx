import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TaskInput } from './TaskInput';
import { Task } from '../../types/task';

describe('TaskInput', () => {
  const mockOnAddTask = jest.fn();
  const defaultTasks: Task[] = [];

  beforeEach(() => {
    mockOnAddTask.mockClear();
  });

  describe('Rendering', () => {
    it('should render input field and submit button', () => {
      render(<TaskInput onAddTask={mockOnAddTask} existingTasks={defaultTasks} />);

      expect(screen.getByLabelText('Task input')).toBeInTheDocument();
      expect(screen.getByLabelText('Add task')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Add a new task...')).toBeInTheDocument();
    });
  });

  describe('Input handling', () => {
    it('should update input value when user types', async () => {
      const user = userEvent.setup();
      render(<TaskInput onAddTask={mockOnAddTask} existingTasks={defaultTasks} />);

      const input = screen.getByLabelText('Task input') as HTMLInputElement;
      await user.type(input, 'New task');

      expect(input.value).toBe('New task');
    });

    it('should clear input after successful submission', async () => {
      const user = userEvent.setup();
      render(<TaskInput onAddTask={mockOnAddTask} existingTasks={defaultTasks} />);

      const input = screen.getByLabelText('Task input') as HTMLInputElement;
      const submitButton = screen.getByLabelText('Add task');

      await user.type(input, 'Valid task');
      await user.click(submitButton);

      expect(input.value).toBe('');
    });
  });

  describe('Form submission - valid tasks', () => {
    it('should call onAddTask with trimmed input value on valid submission', async () => {
      const user = userEvent.setup();
      render(<TaskInput onAddTask={mockOnAddTask} existingTasks={defaultTasks} />);

      const input = screen.getByLabelText('Task input');
      const submitButton = screen.getByLabelText('Add task');

      await user.type(input, '  Valid task with spaces  ');
      await user.click(submitButton);

      expect(mockOnAddTask).toHaveBeenCalledTimes(1);
      expect(mockOnAddTask).toHaveBeenCalledWith('Valid task with spaces');
    });

    it('should handle form submission correctly', async () => {
      const user = userEvent.setup();
      render(<TaskInput onAddTask={mockOnAddTask} existingTasks={defaultTasks} />);

      const input = screen.getByLabelText('Task input');
      const submitButton = screen.getByLabelText('Add task');

      await user.type(input, 'Test task');
      await user.click(submitButton);

      expect(mockOnAddTask).toHaveBeenCalledWith('Test task');
    });
  });

  describe('Form submission - validation errors', () => {
    it('should display error message for empty task', async () => {
      const user = userEvent.setup();
      render(<TaskInput onAddTask={mockOnAddTask} existingTasks={defaultTasks} />);

      const submitButton = screen.getByLabelText('Add task');
      await user.click(submitButton);

      expect(screen.getByText('Task cannot be empty')).toBeInTheDocument();
      expect(mockOnAddTask).not.toHaveBeenCalled();
    });

    it('should display error message for duplicate task', async () => {
      const user = userEvent.setup();
      const existingTasks: Task[] = [
        { id: '1', text: 'Existing Task', completed: false },
      ];

      render(<TaskInput onAddTask={mockOnAddTask} existingTasks={existingTasks} />);

      const input = screen.getByLabelText('Task input');
      const submitButton = screen.getByLabelText('Add task');

      await user.type(input, 'Existing Task');
      await user.click(submitButton);

      expect(screen.getByText('Task already exists')).toBeInTheDocument();
      expect(mockOnAddTask).not.toHaveBeenCalled();
    });
  });

  describe('Error message display', () => {
    it('should show error message with correct styling and attributes', async () => {
      const user = userEvent.setup();
      render(<TaskInput onAddTask={mockOnAddTask} existingTasks={defaultTasks} />);

      const submitButton = screen.getByLabelText('Add task');
      await user.click(submitButton);

      const errorMessage = screen.getByText('Task cannot be empty');
      expect(errorMessage).toBeInTheDocument();
      expect(errorMessage).toHaveAttribute('role', 'alert');
      expect(errorMessage).toHaveAttribute('id', 'task-input-error');
    });

    it('should update input aria-invalid attribute when error occurs', async () => {
      const user = userEvent.setup();
      render(<TaskInput onAddTask={mockOnAddTask} existingTasks={defaultTasks} />);

      const input = screen.getByLabelText('Task input');
      const submitButton = screen.getByLabelText('Add task');

      expect(input).toHaveAttribute('aria-invalid', 'false');

      await user.click(submitButton);

      expect(input).toHaveAttribute('aria-invalid', 'true');
      expect(input).toHaveAttribute('aria-describedby', 'task-input-error');
    });

    it('should add error class to input when error occurs', async () => {
      const user = userEvent.setup();
      render(<TaskInput onAddTask={mockOnAddTask} existingTasks={defaultTasks} />);

      const input = screen.getByLabelText('Task input');
      const submitButton = screen.getByLabelText('Add task');

      expect(input).not.toHaveClass('task-input-error');

      await user.click(submitButton);

      expect(input).toHaveClass('task-input-error');
    });
  });

  describe('Multiple submissions', () => {
    it('should handle multiple valid submissions correctly', async () => {
      const user = userEvent.setup();
      render(<TaskInput onAddTask={mockOnAddTask} existingTasks={defaultTasks} />);

      const input = screen.getByLabelText('Task input');
      const submitButton = screen.getByLabelText('Add task');

      await user.type(input, 'First task');
      await user.click(submitButton);

      await user.type(input, 'Second task');
      await user.click(submitButton);

      expect(mockOnAddTask).toHaveBeenCalledTimes(2);
      expect(mockOnAddTask).toHaveBeenNthCalledWith(1, 'First task');
      expect(mockOnAddTask).toHaveBeenNthCalledWith(2, 'Second task');
    });

    it('should handle error then valid submission', async () => {
      const user = userEvent.setup();
      render(<TaskInput onAddTask={mockOnAddTask} existingTasks={defaultTasks} />);

      const input = screen.getByLabelText('Task input');
      const submitButton = screen.getByLabelText('Add task');

      await user.click(submitButton);
      expect(screen.getByText('Task cannot be empty')).toBeInTheDocument();

      await user.type(input, 'Valid task');
      await user.click(submitButton);

      expect(mockOnAddTask).toHaveBeenCalledTimes(1);
      expect(mockOnAddTask).toHaveBeenCalledWith('Valid task');
      expect(screen.queryByText('Task cannot be empty')).not.toBeInTheDocument();
    });
  });
});

