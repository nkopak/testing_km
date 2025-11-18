import { Task } from '../../types/task';
import './TaskItem.css';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskItem = ({ task, onToggleComplete, onDelete }: TaskItemProps) => {
  const handleToggle = () => {
    onToggleComplete(task.id);
  };

  const handleDelete = () => {
    onDelete(task.id);
  };

  return (
    <li className={`task-item ${task.completed ? 'task-item-completed' : ''}`}>
      <div className="task-item-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggle}
          className="task-item-checkbox"
          aria-label={`Mark task "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
        <span className="task-item-text">{task.text}</span>
      </div>
      <button
        onClick={handleDelete}
        className="task-item-delete"
        aria-label={`Delete task "${task.text}"`}
      >
        Delete
      </button>
    </li>
  );
};

