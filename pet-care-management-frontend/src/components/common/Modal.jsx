import React, { useEffect } from 'react';

const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  const sizeMap = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="position-fixed top-0 bottom-0 start-0 end-0 z-50 d-flex align-items-center justify-content-center p-3">
      <div className="position-absolute top-0 bottom-0 start-0 end-0 bg-forest-950-50 backdrop-blur-sm" onClick={onClose} />
      <div className={`position-relative bg-white rounded-2xl shadow-warm-lg border border-forest-100 w-100 ${sizeMap[size]} animate-slide-up`}>
        <div className="d-flex align-items-center justify-content-between p-4 border-bottom border-forest-100">
          <h2 className="font-display text-xl text-forest-800 mb-0">{title}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 d-flex align-items-center justify-content-center rounded-circle hover:bg-forest-50 text-forest-400 hover:text-forest-700 transition-colors border-0 bg-transparent"
          >
            ✕
          </button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
