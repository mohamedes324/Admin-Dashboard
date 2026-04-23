import { forwardRef } from 'react';
import { cn } from '../../utils/helpers';

export const Input = forwardRef(({
  label,
  error,
  icon: Icon,
  iconRight: IconRight,
  className = '',
  containerClassName = '',
  type = 'text',
  placeholder,
  ...props
}, ref) => {
  return (
    <div className={cn('flex flex-col gap-1.5', containerClassName)}>
      {label && (
        <label className="text-sm font-medium text-textSecondary">{label}</label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted pointer-events-none">
            <Icon size={16} />
          </div>
        )}
        <input
          ref={ref}
          type={type}
          placeholder={placeholder}
          className={cn(
            'w-full bg-bg border border-border rounded-lg text-textPrimary placeholder-textMuted text-sm transition-all duration-200',
            'focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20',
            'hover:border-border/80',
            Icon ? 'pl-9 pr-4 py-2.5' : 'px-4 py-2.5',
            IconRight && 'pr-9',
            error && 'border-error focus:border-error focus:ring-error/20',
            className
          )}
          {...props}
        />
        {IconRight && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-textMuted">
            <IconRight size={16} />
          </div>
        )}
      </div>
      {error && <p className="text-xs text-error">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';
