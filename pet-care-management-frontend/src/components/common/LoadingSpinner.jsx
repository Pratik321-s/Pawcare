import React from 'react';

const LoadingSpinner = ({ size = 'md', text = '', fullScreen = false }) => {
  const sizeMap = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  const spinner = (
    <div className="d-flex flex-column align-items-center justify-content-center gap-3">
      <div className={`${sizeMap[size]} position-relative`}>
        <div className="position-absolute top-0 bottom-0 start-0 end-0 rounded-circle border border-2 border-forest-100"></div>
        <div className="position-absolute top-0 bottom-0 start-0 end-0 rounded-circle border border-2 border-top-0 border-t-forest-600 animate-spin"></div>
        <div className="position-absolute top-0 bottom-0 start-0 end-0 m-1 rounded-circle d-flex align-items-center justify-content-center text-xs">🐾</div>
      </div>
      {text && <p className="text-forest-500 text-sm font-body mb-0">{text}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="position-fixed top-0 bottom-0 start-0 end-0 bg-cream-50-80 backdrop-blur-sm z-50 d-flex align-items-center justify-content-center">
        {spinner}
      </div>
    );
  }

  return spinner;
};

export default LoadingSpinner;
