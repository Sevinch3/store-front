import React from 'react';
import './Badge.css';

const Badge = ({ children, variant = 'info' }) => {
  return (
    <span className={`badge-comp ${variant}`}>
      <span className="dot"></span>
      {children}
    </span>
  );
};

export default Badge;
