import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Check } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const THEMES = [
  { id: 'indigo', name: 'Indigo (Default)', colorClass: 'bg-primary-600' }, // Wait, if I use bg-primary-600 it will all evaluate to the current primary color. Let's use the actual tailwind colors for the swatches. Wait, earlier I used bg-[color]-500. Let's fix that.
  { id: 'emerald', name: 'Emerald', colorClass: 'bg-emerald-500' },
  { id: 'rose', name: 'Rose', colorClass: 'bg-rose-500' },
  { id: 'violet', name: 'Violet', colorClass: 'bg-violet-600' },
  { id: 'amber', name: 'Amber', colorClass: 'bg-amber-500' },
];

// Re-defining THEMES with exact tailwind classes for the colored dots
const THEME_DOTS = [
  { id: 'indigo', name: 'Indigo (Default)', color: '#4f46e5' },
  { id: 'emerald', name: 'Emerald', color: '#10b981' },
  { id: 'rose', name: 'Rose', color: '#f43f5e' },
  { id: 'violet', name: 'Violet', color: '#8b5cf6' },
  { id: 'amber', name: 'Amber', color: '#f59e0b' },
];

export const ThemeSelector = () => {
  const { primaryColor, setPrimaryColor } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-12 h-12 rounded-full bg-primary-600 text-white shadow-glass hover:bg-primary-700 transition-all hover:scale-110 active:scale-95"
        title="Change Theme Color"
      >
        <Palette size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-16 right-0 bg-white dark:bg-gray-800 rounded-xl shadow-glass-lg border border-gray-200 dark:border-gray-700 p-3 w-56"
          >
            <div className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-3 px-1 uppercase tracking-wider">
              Select Theme Color
            </div>
            <div className="space-y-1">
              {THEME_DOTS.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => {
                    setPrimaryColor(theme.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
                    primaryColor === theme.id 
                      ? 'bg-primary-50 dark:bg-primary-900' 
                      : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full shadow-sm border border-black/10 dark:border-white/10" style={{ backgroundColor: theme.color }} />
                    <span className={`text-sm font-medium ${primaryColor === theme.id ? 'text-primary-700 dark:text-primary-300' : 'text-gray-700 dark:text-gray-200'}`}>
                      {theme.name}
                    </span>
                  </div>
                  {primaryColor === theme.id && (
                    <Check size={18} className="text-primary-600 dark:text-primary-400" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
