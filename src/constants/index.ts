export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  FORGOT_PASSWORD: '/forgot-password',
  PRODUCTS: '/products',
  PRODUCT_ADD: '/products/add',
  CATEGORIES: '/categories',
  CUSTOMERS: '/customers',
  CUSTOMER_ADD: '/customers/add',
  INVOICES: '/invoices',
  INVOICE_CREATE: '/invoices/create',
  REPORTS: '/reports',
  SETTINGS: '/settings',
};

export const COLORS = {
  primary: '#6366f1',
  secondary: '#22c55e',
  danger: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
  light: '#f3f4f6',
  dark: '#1f2937',
};

export const USER_ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  STAFF: 'staff',
};

export const PRODUCT_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
};

export const PAYMENT_TYPES = [
  { value: 'cash', label: 'Cash' },
  { value: 'credit', label: 'Credit' },
  { value: 'check', label: 'Check' },
  { value: 'transfer', label: 'Bank Transfer' },
];
