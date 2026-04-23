import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn, getColorClass } from '../../utils/helpers';
import * as LucideIcons from 'lucide-react';

export const StatCard = ({
  labelKey,
  label,
  value,
  change,
  trend = 'up',
  icon,
  color = 'primary',
  index = 0,
}) => {
  const Icon = LucideIcons[icon] || LucideIcons.Activity;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="relative rounded-xl border border-border bg-surface p-5 overflow-hidden group cursor-default hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300"
    >
      {/* Background glow */}
      <div
        className={cn(
          'absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-10 blur-2xl transition-opacity duration-300 group-hover:opacity-20',
          getColorClass(color, 'bg')
        )}
      />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm text-textSecondary mb-1">{label}</p>
          <p className="text-2xl font-bold text-textPrimary tracking-tight">{value}</p>
          {change && (
            <div className={cn('flex items-center gap-1 mt-2 text-xs font-medium', trend === 'up' ? 'text-success' : 'text-error')}>
              {trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              <span>{change}</span>
            </div>
          )}
        </div>
        <div className={cn('p-3 rounded-xl', getColorClass(color, 'light'))}>
          <Icon size={22} className={getColorClass(color, 'text')} />
        </div>
      </div>
    </motion.div>
  );
};
