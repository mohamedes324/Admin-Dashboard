import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

export const Card = ({
  children,
  className = '',
  hover = false,
  gradient = false,
  padding = true,
  onClick,
}) => {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : {}}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onClick={onClick}
      className={cn(
        'rounded-xl border border-border bg-surface',
        padding && 'p-5',
        hover && 'cursor-pointer hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300',
        gradient && 'gradient-border',
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const CardHeader = ({ children, className = '' }) => (
  <div className={cn('flex items-center justify-between mb-5', className)}>
    {children}
  </div>
);

export const CardTitle = ({ children, className = '' }) => (
  <h3 className={cn('text-base font-semibold text-textPrimary', className)}>{children}</h3>
);

export const CardSubtitle = ({ children, className = '' }) => (
  <p className={cn('text-sm text-textSecondary mt-0.5', className)}>{children}</p>
);
