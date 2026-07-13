import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, ShoppingCart, X, Sun, Settings, LogOut, Moon, FileText, Users, Home } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const menuItems = [
  { label: 'Dashboard', icon: Home, path: '/dashboard' },
  { label: 'Inventory', icon: ShoppingCart, path: '/inventory/products' },
  { label: 'Customers', icon: Users, path: '/customers' },
  { label: 'Sales', icon: FileText, path: '/sales/invoices' },
  { label: 'Reports', icon: FileText, path: '/reports' },
  { label: 'Accounts', icon: FileText, path: '/accounts' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

export const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const location = useLocation();
  const { logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.aside
      animate={{ width: isCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 min-h-screen fixed left-0 top-0 z-50 flex flex-col"
    >
      {/* Logo */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
        <motion.div
          animate={{ opacity: isCollapsed ? 0 : 1 }}
          className="font-bold text-xl text-indigo-600"
        >
          WSM
        </motion.div>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
        >
          {isCollapsed ? <Menu size={20} /> : <X size={20} />}
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname.startsWith(item.path);
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                    isActive
                      ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-semibold'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <Icon size={20} className="flex-shrink-0" />
                  <motion.span
                    animate={{ opacity: isCollapsed ? 0 : 1 }}
                    className="text-sm font-medium"
                  >
                    {item.label}
                  </motion.span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Actions */}
      <div className="border-t border-gray-200 dark:border-gray-800 p-4 space-y-2">
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          <motion.span
            animate={{ opacity: isCollapsed ? 0 : 1 }}
            className="text-sm font-medium"
          >
            {theme === 'light' ? 'Dark' : 'Light'}
          </motion.span>
        </button>
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
        >
          <LogOut size={20} />
          <motion.span
            animate={{ opacity: isCollapsed ? 0 : 1 }}
            className="text-sm font-medium"
          >
            Logout
          </motion.span>
        </button>
      </div>
    </motion.aside>
  );
};
