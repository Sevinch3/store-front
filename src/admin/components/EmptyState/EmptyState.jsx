import React from 'react';
import { Inbox } from 'lucide-react';
import './EmptyState.css';

const EmptyState = ({ title, description, icon, actionText, onAction }) => {
  return (
    <div className="empty-state-container">
      <div className="empty-icon">{icon || <Inbox size={48} strokeWidth={1.25} />}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      {actionText && onAction && (
        <button className="btn-primary" onClick={onAction}>
          {actionText}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
