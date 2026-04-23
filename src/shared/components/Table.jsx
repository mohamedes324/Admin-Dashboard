import { motion } from 'framer-motion';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../utils/helpers';

const rowVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.25, delay: i * 0.04 },
  }),
};

export const Table = ({
  columns,
  data,
  onSort,
  sortConfig,
  emptyMessage,
  className = '',
}) => {
  const { t } = useTranslation();

  return (
    <div className={cn('overflow-x-auto rounded-xl border border-border', className)}>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-bg/60">
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => col.sortable && onSort?.(col.key)}
                className={cn(
                  'px-4 py-3.5 text-left text-xs font-semibold text-textSecondary uppercase tracking-wider whitespace-nowrap',
                  col.sortable && 'cursor-pointer hover:text-textPrimary select-none',
                  col.className
                )}
              >
                <div className="flex items-center gap-1.5">
                  {col.label}
                  {col.sortable && (
                    <div className="flex flex-col opacity-40">
                      <ChevronUp
                        size={10}
                        className={sortConfig?.key === col.key && sortConfig?.direction === 'asc' ? 'opacity-100 text-primary' : ''}
                      />
                      <ChevronDown
                        size={10}
                        className={sortConfig?.key === col.key && sortConfig?.direction === 'desc' ? 'opacity-100 text-primary' : ''}
                      />
                    </div>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border/50">
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="py-16 text-center text-textMuted">
                {emptyMessage || t('common.noData')}
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <motion.tr
                key={row.id}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={rowVariants}
                whileHover={{ backgroundColor: 'rgba(31,41,55,0.6)' }}
                className="transition-colors duration-150 group"
              >
                {columns.map((col) => (
                  <td key={col.key} className={cn('px-4 py-3.5 text-textSecondary', col.cellClassName)}>
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </motion.tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
