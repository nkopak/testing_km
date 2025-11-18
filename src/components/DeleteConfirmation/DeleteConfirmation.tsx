import './DeleteConfirmation.css';

interface DeleteConfirmationProps {
  taskText: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const DeleteConfirmation = ({ taskText, onConfirm, onCancel }: DeleteConfirmationProps) => {
  return (
    <div className="delete-confirmation-overlay" onClick={onCancel}>
      <div
        className="delete-confirmation-dialog"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="delete-confirmation-title"
        aria-modal="true"
      >
        <h3 id="delete-confirmation-title" className="delete-confirmation-title">
          Confirm Deletion
        </h3>
        <p className="delete-confirmation-message">
          Are you sure you want to delete the task &quot;{taskText}&quot;? This action cannot be
          undone.
        </p>
        <div className="delete-confirmation-actions">
          <button
            onClick={onCancel}
            className="delete-confirmation-button delete-confirmation-button-cancel"
            aria-label="Cancel deletion"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="delete-confirmation-button delete-confirmation-button-confirm"
            aria-label="Confirm deletion"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

