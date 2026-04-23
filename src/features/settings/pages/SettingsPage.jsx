import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { User, Lock, Bell, Sliders, Globe, Camera, Save } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardSubtitle } from '../../../shared/components/Card';
import { Input } from '../../../shared/components/Input';
import { Button } from '../../../shared/components/Button';
import { useLanguage } from '../../../hooks/useLanguage';

const tabs = [
  { key: 'profile', icon: User },
  { key: 'preferences', icon: Sliders },
  { key: 'security', icon: Lock },
  { key: 'notifications', icon: Bell },
];

const Toggle = ({ enabled, onChange, label }) => (
  <div className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
    <span className="text-sm text-textSecondary">{label}</span>
    <button
      onClick={() => onChange(!enabled)}
      className={`relative w-11 h-6 rounded-full transition-all duration-300 ${enabled ? 'bg-primary' : 'bg-border'}`}
    >
      <span
        className={`absolute top-0.5 rounded-full w-5 h-5 bg-white shadow transition-all duration-300 ${enabled ? 'start-5' : 'start-0.5'}`}
      />
    </button>
  </div>
);

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export const SettingsPage = () => {
  const { t } = useTranslation();
  const { currentLang, toggleLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState('profile');
  const [saved, setSaved] = useState(false);
  const [notifs, setNotifs] = useState({
    email: true, push: false, sms: false, weekly: true,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold text-textPrimary">{t('settings.title')}</h1>
        <p className="text-sm text-textSecondary mt-1">{t('settings.subtitle')}</p>
      </motion.div>

      <motion.div variants={itemVariants} className="flex flex-col lg:flex-row gap-6">
        {/* Tab list */}
        <div className="lg:w-56 flex-shrink-0">
          <Card padding={false} className="p-2">
            {tabs.map(({ key, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeTab === key
                    ? 'bg-primary text-white shadow-lg shadow-primary/30'
                    : 'text-textSecondary hover:text-textPrimary hover:bg-surface'
                }`}
              >
                <Icon size={16} />
                {t(`settings.${key}`)}
              </button>
            ))}
          </Card>
        </div>

        {/* Tab content */}
        <div className="flex-1 min-w-0">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <motion.div key="profile" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              <Card>
                <CardHeader>
                  <div>
                    <CardTitle>{t('settings.profile')}</CardTitle>
                    <CardSubtitle>{t('settings.profileDesc')}</CardSubtitle>
                  </div>
                </CardHeader>

                {/* Avatar */}
                <div className="flex items-center gap-4 mb-6 p-4 bg-bg/50 rounded-xl">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-primary/30">
                      AD
                    </div>
                    <button className="absolute -bottom-1 -end-1 w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:bg-primaryHover transition-colors">
                      <Camera size={12} />
                    </button>
                  </div>
                  <div>
                    <p className="font-semibold text-textPrimary">Admin User</p>
                    <p className="text-sm text-textMuted">admin@adminpro.com</p>
                    <button className="text-xs text-primary hover:text-primaryHover font-medium mt-1 transition-colors">
                      {t('settings.uploadPhoto')}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label={t('settings.firstName')} defaultValue="Admin" />
                  <Input label={t('settings.lastName')} defaultValue="User" />
                  <Input label={t('settings.email')} defaultValue="admin@adminpro.com" type="email" containerClassName="sm:col-span-2" />
                  <Input label={t('settings.phone')} defaultValue="+1 (555) 000-0000" containerClassName="sm:col-span-2" />
                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-textSecondary">{t('settings.bio')}</label>
                    <textarea
                      rows={3}
                      defaultValue="Senior admin managing all platform operations."
                      className="w-full bg-bg border border-border rounded-lg text-textPrimary placeholder-textMuted text-sm px-4 py-2.5 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-border">
                  <Button variant="ghost">{t('settings.cancel')}</Button>
                  <Button onClick={handleSave} icon={saved ? undefined : Save} variant={saved ? 'success' : 'primary'}>
                    {saved ? '✓ Saved!' : t('settings.saveChanges')}
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <motion.div key="preferences" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              <Card>
                <CardHeader>
                  <div>
                    <CardTitle>{t('settings.preferences')}</CardTitle>
                    <CardSubtitle>{t('settings.preferencesDesc')}</CardSubtitle>
                  </div>
                </CardHeader>
                <div className="space-y-6">
                  {/* Language */}
                  <div>
                    <p className="text-sm font-semibold text-textPrimary mb-3">{t('settings.language')}</p>
                    <div className="flex gap-3">
                      {[
                        { code: 'en', label: t('common.english'), flag: '🇺🇸' },
                        { code: 'ar', label: t('common.arabic'), flag: '🇸🇦' },
                      ].map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => currentLang !== lang.code && toggleLanguage()}
                          className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border transition-all text-sm font-medium ${
                            currentLang === lang.code
                              ? 'border-primary bg-primary/10 text-primary'
                              : 'border-border text-textSecondary hover:border-primary/40 hover:text-textPrimary'
                          }`}
                        >
                          <span className="text-lg">{lang.flag}</span>
                          {lang.label}
                          {currentLang === lang.code && <span className="text-xs">✓</span>}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Theme */}
                  <div>
                    <p className="text-sm font-semibold text-textPrimary mb-3">{t('settings.theme')}</p>
                    <div className="flex gap-3">
                      {[
                        { label: 'Dark', icon: '🌙', active: true },
                        { label: 'Light', icon: '☀️', active: false },
                        { label: 'System', icon: '💻', active: false },
                      ].map((theme) => (
                        <div
                          key={theme.label}
                          className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium cursor-pointer transition-all ${
                            theme.active
                              ? 'border-primary bg-primary/10 text-primary'
                              : 'border-border text-textSecondary hover:border-primary/40'
                          }`}
                        >
                          <span>{theme.icon}</span>
                          {theme.label}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <motion.div key="security" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              <Card>
                <CardHeader>
                  <div>
                    <CardTitle>{t('settings.security')}</CardTitle>
                    <CardSubtitle>{t('settings.securityDesc')}</CardSubtitle>
                  </div>
                </CardHeader>
                <div className="space-y-4 max-w-md">
                  <Input label={t('settings.currentPassword')} type="password" placeholder="••••••••" />
                  <Input label={t('settings.newPassword')} type="password" placeholder="••••••••" />
                  <Input label={t('settings.confirmPassword')} type="password" placeholder="••••••••" />
                  <div className="pt-2">
                    <Button icon={Lock}>{t('settings.changePassword')}</Button>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-sm font-semibold text-textPrimary mb-3">Two-Factor Authentication</p>
                  <div className="flex items-center justify-between p-4 bg-bg/50 rounded-xl">
                    <div>
                      <p className="text-sm font-medium text-textPrimary">Authenticator App</p>
                      <p className="text-xs text-textMuted mt-0.5">Use an authenticator app for 2FA</p>
                    </div>
                    <Badge variant="muted">Not configured</Badge>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <motion.div key="notifications" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              <Card>
                <CardHeader>
                  <div>
                    <CardTitle>{t('settings.notifications')}</CardTitle>
                    <CardSubtitle>{t('settings.notificationsDesc')}</CardSubtitle>
                  </div>
                </CardHeader>
                <Toggle label={t('settings.emailNotif')} enabled={notifs.email} onChange={(v) => setNotifs(p => ({ ...p, email: v }))} />
                <Toggle label={t('settings.pushNotif')} enabled={notifs.push} onChange={(v) => setNotifs(p => ({ ...p, push: v }))} />
                <Toggle label={t('settings.smsNotif')} enabled={notifs.sms} onChange={(v) => setNotifs(p => ({ ...p, sms: v }))} />
                <Toggle label={t('settings.weeklyReport')} enabled={notifs.weekly} onChange={(v) => setNotifs(p => ({ ...p, weekly: v }))} />
                <div className="flex justify-end mt-6">
                  <Button onClick={handleSave} variant={saved ? 'success' : 'primary'}>
                    {saved ? '✓ Saved!' : t('settings.saveChanges')}
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
