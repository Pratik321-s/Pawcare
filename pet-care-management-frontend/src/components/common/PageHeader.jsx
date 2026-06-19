import React from 'react';
import { Link } from 'react-router-dom';

const PageHeader = ({ title, subtitle, backTo, backLabel, action }) => {
  return (
    <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mb-4">
      <div>
        {backTo && (
          <Link to={backTo} className="d-inline-flex align-items-center gap-1 text-forest-500 hover:text-forest-700 text-sm mb-2 transition-colors text-decoration-none">
            ← {backLabel || 'Back'}
          </Link>
        )}
        <h1 className="font-display text-2xl text-forest-800 mb-0">{title}</h1>
        {subtitle && <p className="text-forest-500 mt-1 text-sm mb-0">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
};

export default PageHeader;
