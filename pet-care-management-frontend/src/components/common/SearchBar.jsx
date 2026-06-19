import React from 'react';

const SearchBar = ({ value, onChange, placeholder = 'Search...' }) => {
  return (
    <div className="position-relative">
      <span className="position-absolute left-3 translate-y-center text-forest-400 text-sm">🔍</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-field pl-9 pr-4 py-2 text-sm"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="position-absolute right-3 translate-y-center text-forest-400 hover:text-forest-700 text-xs border-0 bg-transparent"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
