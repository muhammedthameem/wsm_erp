import React from 'react';
import { motion } from 'framer-motion';

export const Badge = ({
  children,
  variant = 'primary',
  size = 'md',
}) => {
  const variantClasses = {
    primary: 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300',
    secondary: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
    danger: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
    warning: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
    success: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  };

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs font-semibold',
    md: 'px-3 py-1.5 text-sm font-semibold',
  };

  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={`
        inline-block rounded-full
        ${variantClasses[variant]}
        ${sizeClasses[size]}
      `}
    >
      {children}
    </motion.span>
  );
};
