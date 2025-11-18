import './LoadingState.css';

export const LoadingState = () => {
  return (
    <div className="loading-state" aria-live="polite" aria-label="Loading tasks">
      <div className="loading-spinner" aria-hidden="true"></div>
      <p className="loading-text">Loading tasks...</p>
    </div>
  );
};

