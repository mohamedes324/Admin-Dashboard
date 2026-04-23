import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  LayoutDashboard, Users, Package, BarChart2, Settings, X, Zap,
} from 'lucide-react';
import { cn } from '../utils/helpers';

const navItems = [
  { key: 'dashboard', to: '/', icon: LayoutDashboard },
  { key: 'users', to: '/users', icon: Users },
  { key: 'products', to: '/products', icon: Package },
  { key: 'analytics', to: '/analytics', icon: BarChart2 },
  { key: 'settings', to: '/settings', icon: Settings },
];

const sidebarVariants = {
  open: { x: 0, opacity: 1 },
  closed: { x: '-100%', opacity: 0 },
};

export const Sidebar = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  const location = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        variants={sidebarVariants}
        initial={false}
        animate={isOpen ? 'open' : 'closed'}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={cn(
          'fixed top-0 start-0 z-40 h-full w-64 bg-sidebar border-e border-border flex flex-col',
          'lg:static lg:translate-x-0 lg:opacity-100 lg:flex'
        )}
        style={{ transform: undefined }}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/30">
              <Zap size={18} className="text-white" />
            </div>
            <div>
              <span className="text-base font-bold text-textPrimary tracking-tight gradient-text">
                AdminPro
              </span>
              <p className="text-xs text-textMuted">Dashboard</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-textMuted hover:text-textPrimary hover:bg-surface transition-all"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto no-scrollbar">
          <p className="text-xs font-semibold text-textMuted uppercase tracking-widest px-3 mb-3">
            {t('common.view')} Menu
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);

            return (
              <NavLink
                key={item.key}
                to={item.to}
                onClick={onClose}
                className={({ isActive: active }) =>
                  cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative',
                    isActive
                      ? 'bg-primary text-white shadow-lg shadow-primary/30'
                      : 'text-textSecondary hover:text-textPrimary hover:bg-surface'
                  )
                }
              >
                {({ isActive: active }) => (
                  <>
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 rounded-xl bg-primary shadow-lg shadow-primary/30"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                    <span className="relative z-10">
                      <Icon size={18} />
                    </span>
                    <span className="relative z-10">{t(`nav.${item.key}`)}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* User profile at bottom */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-surface">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              AD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-textPrimary truncate">Admin User</p>
              <p className="text-xs text-textMuted truncate">admin@adminpro.com</p>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
};
