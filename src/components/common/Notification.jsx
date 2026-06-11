import React from 'react';
import '../styles/globals.css';

const Notification = ({ notification, onClose }) => {
  const types = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  };

  return (
    <div className={`alert alert-${notification.type}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span>
        <strong>{types[notification.type]}</strong> {notification.message}
      </span>
      <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer' }}>
        ✕
      </button>
    </div>
  );
};

export default Notification;
