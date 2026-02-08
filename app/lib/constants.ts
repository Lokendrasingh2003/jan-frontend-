// App Configuration Constants

export const APP_CONFIG = {
  name: 'JAN Admin Dashboard',
  description: 'Administration Dashboard for JAN Platform',
  version: '1.0.0',
  defaultLocale: 'en',
} as const;

// API Configuration
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001/api',
  timeout: 30000,
  retryAttempts: 3,
} as const;

// Sidebar Configuration
export const SIDEBAR_CONFIG = {
  width: 260,
  collapsedWidth: 64,
  mobileBreakpoint: 'md',
} as const;

// Navigation Menu Items
export const MENU_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    icon: 'dashboard',
  },
  {
    id: 'emergencies',
    label: 'Emergencies',
    path: '/emergencies',
    icon: 'emergency',
    badge: 'urgent',
  },
  {
    id: 'grievances',
    label: 'Grievances',
    path: '/grievances',
    icon: 'report_problem',
  },
  {
    id: 'qr-alerts',
    label: 'QR Alerts',
    path: '/qr-alerts',
    icon: 'qr_code',
  },
  {
    id: 'partners',
    label: 'Partners',
    path: '/partners',
    icon: 'handshake',
  },
  {
    id: 'payments',
    label: 'Payments',
    path: '/payments',
    icon: 'payment',
  },
  {
    id: 'banners',
    label: 'Banners',
    path: '/banners',
    icon: 'image',
  },
  {
    id: 'reports',
    label: 'Reports',
    path: '/reports',
    icon: 'analytics',
  },
] as const;

// Dashboard Stats Refresh Intervals (in milliseconds)
export const REFRESH_INTERVALS = {
  dashboard: 30000, // 30 seconds
  emergencies: 10000, // 10 seconds
  notifications: 60000, // 1 minute
  charts: 300000, // 5 minutes
} as const;

// Status Colors
export const STATUS_COLORS = {
  active: '#2e7d32',
  pending: '#ed6c02',
  completed: '#0288d1',
  cancelled: '#d32f2f',
  critical: '#dc004e',
  high: '#f57c00',
  medium: '#fbc02d',
  low: '#689f38',
} as const;

// Emergency Priority Levels
export const EMERGENCY_PRIORITY = {
  critical: {
    label: 'Critical',
    color: '#dc004e',
    value: 1,
  },
  high: {
    label: 'High',
    color: '#f57c00',
    value: 2,
  },
  medium: {
    label: 'Medium',
    color: '#fbc02d',
    value: 3,
  },
  low: {
    label: 'Low',
    color: '#689f38',
    value: 4,
  },
} as const;

// Grievance Categories
export const GRIEVANCE_CATEGORIES = [
  'Infrastructure',
  'Public Services',
  'Healthcare',
  'Education',
  'Transportation',
  'Environment',
  'Safety & Security',
  'Other',
] as const;

// Payment Status
export const PAYMENT_STATUS = {
  success: 'success',
  pending: 'pending',
  failed: 'failed',
  refunded: 'refunded',
} as const;

// Pagination Defaults
export const PAGINATION_CONFIG = {
  defaultPageSize: 10,
  pageSizeOptions: [5, 10, 25, 50, 100],
  maxPageSize: 100,
} as const;

// Date Formats
export const DATE_FORMATS = {
  display: 'MMM dd, yyyy',
  displayWithTime: 'MMM dd, yyyy HH:mm',
  api: 'yyyy-MM-dd',
  apiWithTime: "yyyy-MM-dd'T'HH:mm:ss",
} as const;

// Chart Colors
export const CHART_COLORS = {
  primary: ['#1976d2', '#42a5f5', '#64b5f6', '#90caf9', '#bbdefb'],
  secondary: ['#dc004e', '#ff5983', '#ff8fab', '#ffb3c6', '#ffd9e3'],
  success: ['#2e7d32', '#4caf50', '#66bb6a', '#81c784', '#a5d6a7'],
  warning: ['#ed6c02', '#ff9800', '#ffa726', '#ffb74d', '#ffcc80'],
  info: ['#0288d1', '#03a9f4', '#29b6f6', '#4fc3f7', '#81d4fa'],
  mixed: ['#1976d2', '#dc004e', '#2e7d32', '#ed6c02', '#0288d1', '#7b1fa2'],
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  theme: 'jan_theme_mode',
  sidebarOpen: 'jan_sidebar_open',
  userPreferences: 'jan_user_preferences',
  authToken: 'jan_auth_token',
  refreshToken: 'jan_refresh_token',
} as const;

// Notification Types
export const NOTIFICATION_TYPES = {
  emergency: 'emergency',
  grievance: 'grievance',
  payment: 'payment',
  system: 'system',
  alert: 'alert',
} as const;

// Banner Positions
export const BANNER_POSITIONS = {
  top: 'top',
  middle: 'middle',
  bottom: 'bottom',
  popup: 'popup',
} as const;

// Banner Types
export const BANNER_TYPES = {
  promotional: 'promotional',
  informational: 'informational',
  alert: 'alert',
  announcement: 'announcement',
} as const;

// Validation Rules
export const VALIDATION = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^[6-9]\d{9}$/,
  pincode: /^[1-9][0-9]{5}$/,
  minPasswordLength: 8,
  maxFileSize: 5 * 1024 * 1024, // 5MB
  allowedImageTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  allowedDocumentTypes: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  networkError: 'Network error. Please check your connection and try again.',
  serverError: 'Server error. Please try again later.',
  unauthorized: 'You are not authorized to perform this action.',
  notFound: 'The requested resource was not found.',
  validationError: 'Please check your input and try again.',
  sessionExpired: 'Your session has expired. Please login again.',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  created: 'Created successfully!',
  updated: 'Updated successfully!',
  deleted: 'Deleted successfully!',
  saved: 'Saved successfully!',
  uploaded: 'Uploaded successfully!',
} as const;
