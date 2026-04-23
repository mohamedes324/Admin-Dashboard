import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

const variants = {
  primary: 'bg-primary hover:bg-primaryHover text-white shadow-lg shadow-primary/25',
  secondary: 'bg-secondary hover:bg-secondary/80 text-white shadow-lg shadow-secondary/25',
  outline: 'border border-border hover:border-primary text-textPrimary hover:text-primary bg-transparent',
  ghost: 'text-textSecondary hover:text-textPrimary hover:bg-surface bg-transparent',
  danger: 'bg-error hover:bg-error/80 text-white shadow-lg shadow-error/25',
  success: 'bg-success hover:bg-success/80 text-white shadow-lg shadow-success/25',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs gap-1.5',
  md: 'px-4 py-2 text-sm gap-2',
  lg: 'px-6 py-3 text-base gap-2.5',
};

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  icon: Icon,
  iconRight,
  onClick,
  type = 'button',
  ...props
}) => {
  return (
    <motion.button
      type={type}
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
      onClick={onClick}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      ) : (
        Icon && <Icon size={size === 'sm' ? 14 : size === 'lg' ? 18 : 16} />
      )}
      {children}
      {iconRight && !loading && <iconRight size={size === 'sm' ? 14 : size === 'lg' ? 18 : 16} />}
    </motion.button>
  );
};
