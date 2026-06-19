import React from 'react';

const ConfirmDialog = ({ isOpen, title, message, onConfirm, onCancel, confirmLabel = 'Delete', confirmClass = 'btn-danger' }) => {
  if (!isOpen) return null;

  return (
    <div className="position-fixed top-0 bottom-0 start-0 end-0 z-50 d-flex align-items-center justify-content-center p-3">
      <div className="position-absolute top-0 bottom-0 start-0 end-0 bg-forest-950-50 backdrop-blur-sm" onClick={onCancel} />
      <div className="position-relative bg-white rounded-2xl shadow-warm-lg border border-forest-100 w-100 max-w-sm p-4 animate-slide-up">
        <div className="text-center mb-3">
          <div className="text-4xl mb-3">⚠️</div>
          <h3 className="font-display text-lg text-forest-800 mb-2">{title}</h3>
          <p className="text-forest-500 text-sm">{message}</p>
        </div>
        <div className="d-flex gap-3 mt-4">
          <button onClick={onCancel} className="btn-secondary flex-fill">Cancel</button>
          <button onClick={onConfirm} className={`${confirmClass} flex-fill`}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
