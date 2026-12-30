import React from 'react';

export default function FormField({ id, label, className = '', children }) {
  return (
    <div className={`form-field${className ? ` ${className}` : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}
