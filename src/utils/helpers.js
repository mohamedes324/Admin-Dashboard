import clsx from 'clsx';

/**
 * Format currency value
 */
export const formatCurrency = (value, currency = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(value);

/**
 * Format large numbers with K/M suffix
 */
export const formatNumber = (num) => {
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M';
  if (num >= 1_000) return (num / 1_000).toFixed(1) + 'K';
  return String(num);
};

/**
 * Format a date string to locale display
 */
export const formatDate = (dateStr, locale = 'en-US') =>
  new Date(dateStr).toLocaleDateString(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

/**
 * Get status color class
 */
export const getStatusColor = (status) => {
  const map = {
    active: 'text-success bg-success/10 border-success/20',
    inactive: 'text-textMuted bg-textMuted/10 border-textMuted/20',
    pending: 'text-warning bg-warning/10 border-warning/20',
    available: 'text-success bg-success/10 border-success/20',
    outOfStock: 'text-error bg-error/10 border-error/20',
    discontinued: 'text-textMuted bg-textMuted/10 border-textMuted/20',
    up: 'text-success',
    down: 'text-error',
  };
  return map[status] || 'text-textSecondary bg-surface border-border';
};

/**
 * Get role badge color
 */
export const getRoleColor = (role) => {
  const map = {
    admin: 'text-primary bg-primary/10 border-primary/20',
    moderator: 'text-accent bg-accent/10 border-accent/20',
    user: 'text-info bg-info/10 border-info/20',
  };
  return map[role] || 'text-textSecondary bg-surface border-border';
};

/**
 * Get color class from palette key
 */
export const getColorClass = (color, variant = 'bg') => {
  const classes = {
    primary: { bg: 'bg-primary', text: 'text-primary', border: 'border-primary', light: 'bg-primary/10' },
    secondary: { bg: 'bg-secondary', text: 'text-secondary', border: 'border-secondary', light: 'bg-secondary/10' },
    accent: { bg: 'bg-accent', text: 'text-accent', border: 'border-accent', light: 'bg-accent/10' },
    success: { bg: 'bg-success', text: 'text-success', border: 'border-success', light: 'bg-success/10' },
    warning: { bg: 'bg-warning', text: 'text-warning', border: 'border-warning', light: 'bg-warning/10' },
    error: { bg: 'bg-error', text: 'text-error', border: 'border-error', light: 'bg-error/10' },
    info: { bg: 'bg-info', text: 'text-info', border: 'border-info', light: 'bg-info/10' },
  };
  return classes[color]?.[variant] || '';
};

/**
 * Combine class names
 */
export const cn = (...args) => clsx(...args);

/**
 * Truncate text
 */
export const truncate = (text, maxLength = 30) =>
  text.length > maxLength ? text.slice(0, maxLength) + '...' : text;

/**
 * Generate bar chart height percentage
 */
export const getBarHeight = (value, max) => Math.round((value / max) * 100);

/**
 * Get max value from array of objects
 */
export const getMax = (arr, key) => Math.max(...arr.map((item) => item[key]));
