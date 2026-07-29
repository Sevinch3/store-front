import React from 'react';
import './SkeletonLoader.css';

const SkeletonLoader = ({ type = 'card' }) => {
  if (type === 'table') {
    return (
      <div className="skeleton-table">
        <div className="skeleton-row header"></div>
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="skeleton-row"></div>
        ))}
      </div>
    );
  }

  if (type === 'chart') {
    return <div className="skeleton-chart"></div>;
  }

  if (type === 'form') {
    return (
      <div className="skeleton-form">
        <div className="skeleton-input"></div>
        <div className="skeleton-input"></div>
        <div className="skeleton-button"></div>
      </div>
    );
  }

  return (
    <div className="skeleton-card">
      <div className="skeleton-avatar"></div>
      <div className="skeleton-lines">
        <div className="skeleton-line title"></div>
        <div className="skeleton-line"></div>
      </div>
    </div>
  );
};

export default SkeletonLoader;
