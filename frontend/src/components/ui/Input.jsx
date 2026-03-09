import React from 'react';

export const Input = ({ label, id, error, className = '', ...props }) => {
  return (
    <div className={`flex flex-col mb-4 ${className}`}>
      {label && (
        <label htmlFor={id} className="mb-2 text-sm font-medium text-text-secondary">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`input-field ${error ? 'border-error ring-1 ring-error' : ''}`}
        {...props}
      />
      {error && <span className="mt-1 text-xs text-error">{error}</span>}
    </div>
  );
};
