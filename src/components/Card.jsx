import React from 'react';

export const Card = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`
        bg-white dark:bg-gray-800 rounded-2xl shadow-card hover:shadow-card-hover
        transition-shadow duration-300 p-6 border border-gray-100 dark:border-gray-700
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

export const GlassCard = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`
        bg-glass dark:bg-glass-dark backdrop-blur-md rounded-2xl shadow-glass
        border border-white/30 dark:border-white/10 p-6
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};
