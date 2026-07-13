import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';

// Alert types: 'success' | 'error' | 'info' | 'warning'

export const Alert = ({
  type,
  title,
  message,
  onClose,
}) => {
  const config = {
    success: {
      icon: CheckCircle2,
      bg: 'bg-green-50 dark:bg-green-900/20',
      border: 'border-green-200 dark:border-green-800',
      text: 'text-green-700 dark:text-green-300',
      title: 'text-green-900 dark:text-green-200',
    },
    error: {
      icon: XCircle,
      bg: 'bg-red-50 dark:bg-red-900/20',
      border: 'border-red-200 dark:border-red-800',
      text: 'text-red-700 dark:text-red-300',
      title: 'text-red-900 dark:text-red-200',
    },
    info: {
      icon: Info,
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      border: 'border-blue-200 dark:border-blue-800',
      text: 'text-blue-700 dark:text-blue-300',
      title: 'text-blue-900 dark:text-blue-200',
    },
    warning: {
      icon: AlertTriangle,
      bg: 'bg-amber-50 dark:bg-amber-900/20',
      border: 'border-amber-200 dark:border-amber-800',
      text: 'text-amber-700 dark:text-amber-300',
      title: 'text-amber-900 dark:text-amber-200',
    },
  };

  const { icon: Icon, bg, border, text, title: titleColor } = config[type];

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`${bg} border-l-4 ${border} p-4 rounded-lg flex gap-3`}
    >
      <Icon className={`flex-shrink-0 w-5 h-5 ${text} mt-0.5`} />
      <div className="flex-1">
        <h3 className={`font-semibold ${titleColor}`}>{title}</h3>
        {message && <p className={`text-sm ${text}`}>{message}</p>}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className={`flex-shrink-0 ${text} hover:opacity-75 transition-opacity`}
        >
          ×
        </button>
      )}
    </motion.div>
  );
};
