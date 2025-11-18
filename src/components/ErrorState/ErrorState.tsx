import './ErrorState.css';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export const ErrorState = ({ message, onRetry }: ErrorStateProps) => {
  return (
    <div className="error-state" role="alert">
      <div className="error-icon">⚠️</div>
      <p className="error-message">{message}</p>
      <button onClick={onRetry} className="error-retry-button" aria-label="Retry loading tasks">
        Retry
      </button>
    </div>
  );
};

