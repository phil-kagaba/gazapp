import React from 'react';
import '../styles/globals.css';

const Loading = ({ size = 'md' }) => {
  const sizes = {
    sm: '20px',
    md: '40px',
    lg: '60px',
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }}>
      <div
        className="spinner"
        style={{
          width: sizes[size],
          height: sizes[size],
          borderWidth: size === 'sm' ? '2px' : '4px',
        }}
      ></div>
    </div>
  );
};

export default Loading;
