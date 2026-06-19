import React from 'react';

const FormField = ({ label, error, required, children, hint }) => {
  return (
    <div className="d-flex flex-column gap-1">
      {label && (
        <label className="d-block text-sm fw-medium text-forest-700 mb-1">
          {label}
          {required && <span className="text-red-500 ms-1">*</span>}
        </label>
      )}
      {children}
      {hint && !error && <p className="text-xs text-forest-400 mb-0">{hint}</p>}
      {error && <p className="text-xs text-danger d-flex align-items-center gap-1 mb-0">⚠ {error}</p>}
    </div>
  );
};

export default FormField;
