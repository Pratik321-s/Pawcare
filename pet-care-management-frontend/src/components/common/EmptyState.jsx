import React from 'react';
import { Link } from 'react-router-dom';

const EmptyState = ({ icon = '🐾', title, description, actionLabel, actionTo, onAction }) => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5 animate-fade-in">
      <div className="text-6xl mb-3 animate-bounce-soft">{icon}</div>
      <h3 className="font-display text-xl text-forest-700 mb-2">{title}</h3>
      {description && (
        <p className="text-forest-400 text-sm text-center max-w-xs mb-4">{description}</p>
      )}
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn-primary text-decoration-none">
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && (
        <button onClick={onAction} className="btn-primary">
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
