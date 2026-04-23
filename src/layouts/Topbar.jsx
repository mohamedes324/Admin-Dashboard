import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, Menu, Globe, ChevronDown, Sun } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

export const Topbar = ({ onMenuClick }) => {
  const { t } = useTranslation();
  const { currentLang, toggleLanguage } = useLanguage();
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, text: 'New user registered', time: '2m ago', color: 'bg-success' },
    { id: 2, text: 'Order #3847 placed', time: '15m ago', color: 'bg-info' },
    { id: 3, text: 'Low stock alert', time: '1h ago', color: 'bg-warning' },
    { id: 4, text: 'Revenue goal reached', time: '2h ago', color: 'bg-primary' },
  ];

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 bg-bg/80 backdrop-blur-md border-b border-border">
      {/* Left: Hamburger + Search */}
      <div className="flex items-center gap-3 flex-1">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-textMuted hover:text-textPrimary hover:bg-surface transition-all"
        >
          <Menu size={20} />
        </button>

        <div className="relative hidden sm:block flex-1 max-w-sm">
          <Search
            size={16}
            className="absolute start-3 top-1/2 -translate-y-1/2 text-textMuted pointer-events-none"
          />
          <input
            type="search"
            placeholder={t('topbar.search')}
            className="w-full bg-surface border border-border rounded-xl text-sm text-textPrimary placeholder-textMuted ps-9 pe-4 py-2 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Language Toggle */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleLanguage}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-textSecondary hover:text-textPrimary hover:bg-surface border border-border/50 hover:border-primary/40 transition-all duration-200"
        >
          <Globe size={15} />
          <span className="hidden sm:inline">
            {currentLang === 'en' ? 'عربي' : 'EN'}
          </span>
        </motion.button>

        {/* Notifications */}
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl text-textMuted hover:text-textPrimary hover:bg-surface transition-all"
          >
            <Bell size={19} />
            <span className="absolute top-1.5 end-1.5 w-2 h-2 bg-primary rounded-full ring-2 ring-bg animate-pulse" />
          </motion.button>

          <AnimatePresence>
            {showNotifications && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowNotifications(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute end-0 top-full mt-2 w-80 z-20 rounded-2xl border border-border bg-surface shadow-2xl overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                    <span className="text-sm font-semibold text-textPrimary">{t('topbar.notifications')}</span>
                    <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                      {notifications.length} new
                    </span>
                  </div>
                  <div className="divide-y divide-border/50">
                    {notifications.map((n) => (
                      <div key={n.id} className="flex items-start gap-3 px-4 py-3 hover:bg-bg/50 transition-colors cursor-pointer">
                        <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.color}`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-textPrimary">{n.text}</p>
                          <p className="text-xs text-textMuted mt-0.5">{n.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="flex items-center gap-2 ps-2 border-s border-border">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold">
            AD
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-textPrimary leading-none">Admin</p>
            <p className="text-xs text-textMuted mt-0.5">Super Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
};
