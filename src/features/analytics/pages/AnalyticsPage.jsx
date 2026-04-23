import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { TrendingUp, TrendingDown, Users, DollarSign, Eye, Activity } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardSubtitle } from '../../../shared/components/Card';
import { StatCard } from '../../../shared/components/StatCard';
import { analyticsKPIs, revenueData, userGrowthData, channelsData } from '../data/analyticsData';
import { getBarHeight, getMax, cn } from '../../../utils/helpers';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const kpiIconMap = {
  totalRevenue: 'DollarSign', newUsers: 'Users', pageViews: 'Eye',
  bounceRate: 'Activity', conversionRate: 'TrendingUp', avgOrderValue: 'TrendingUp',
};

export const AnalyticsPage = () => {
  const { t } = useTranslation();
  const maxRevenue = getMax(revenueData, 'value');
  const maxTarget = getMax(revenueData, 'target');
  const maxOverall = Math.max(maxRevenue, maxTarget);
  const maxUsers = getMax(userGrowthData, 'newUsers');

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold text-textPrimary">{t('analytics.title')}</h1>
        <p className="text-sm text-textSecondary mt-1">{t('analytics.subtitle')}</p>
      </motion.div>

      {/* KPI Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {analyticsKPIs.map((kpi, i) => (
          <StatCard
            key={kpi.id}
            label={t(`analytics.${kpi.id}`)}
            value={kpi.value}
            change={kpi.change}
            trend={kpi.trend}
            icon={kpiIconMap[kpi.id] || 'Activity'}
            color={kpi.color}
            index={i}
          />
        ))}
      </motion.div>

      {/* Revenue Chart */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card className="xl:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>{t('analytics.revenue')}</CardTitle>
              <CardSubtitle>{t('analytics.revenueDesc')}</CardSubtitle>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-textMuted">Actual</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-border" />
                <span className="text-textMuted">Target</span>
              </div>
            </div>
          </CardHeader>

          <div className="flex items-end gap-3 h-48">
            {revenueData.map((item, i) => {
              const actualH = getBarHeight(item.value, maxOverall);
              const targetH = getBarHeight(item.target, maxOverall);
              return (
                <div key={item.month} className="flex items-end gap-1 flex-1 h-full group">
                  <div className="flex flex-col items-center gap-1 flex-1 h-full justify-end">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${actualH}%` }}
                      transition={{ duration: 0.7, delay: i * 0.1 }}
                      className="w-full rounded-t-md bg-gradient-to-t from-primary to-accent min-h-[4px]"
                      title={`$${item.value.toLocaleString()}`}
                    />
                  </div>
                  <div className="flex flex-col items-center gap-1 flex-1 h-full justify-end">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${targetH}%` }}
                      transition={{ duration: 0.7, delay: i * 0.1 + 0.05 }}
                      className="w-full rounded-t-md bg-border min-h-[4px]"
                      title={`Target: $${item.target.toLocaleString()}`}
                    />
                  </div>
                  <div className="absolute-label" />
                </div>
              );
            })}
          </div>
          <div className="flex justify-between mt-2">
            {revenueData.map((item) => (
              <span key={item.month} className="text-xs text-textMuted flex-1 text-center">
                {t(`analytics.months.${item.month}`)}
              </span>
            ))}
          </div>
        </Card>

        {/* Traffic Channels */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t('analytics.topChannels')}</CardTitle>
              <CardSubtitle>{t('analytics.channelsDesc')}</CardSubtitle>
            </div>
          </CardHeader>
          <div className="space-y-4">
            {channelsData.map((ch, i) => (
              <div key={ch.channel}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-textSecondary">{t(`analytics.channels.${ch.channel}`)}</span>
                  <span className="font-semibold text-textPrimary">{ch.value}%</span>
                </div>
                <div className="h-2 bg-bg rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${ch.value}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: ch.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* User Growth Chart */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t('analytics.userGrowth')}</CardTitle>
              <CardSubtitle>{t('analytics.userGrowthDesc')}</CardSubtitle>
            </div>
          </CardHeader>
          <div className="flex items-end gap-4 h-36">
            {userGrowthData.map((item, i) => {
              const h = getBarHeight(item.newUsers, maxUsers);
              return (
                <div key={item.month} className="flex flex-col items-center gap-2 flex-1 group">
                  <div className="flex flex-col items-center justify-end h-full w-full">
                    <p className="text-xs text-textMuted opacity-0 group-hover:opacity-100 transition-opacity mb-1">
                      {item.newUsers.toLocaleString()}
                    </p>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.6, delay: i * 0.1 }}
                      className="w-full rounded-t-lg bg-gradient-to-t from-accent/60 to-accent min-h-[4px] group-hover:from-accent group-hover:to-accent/80 transition-all"
                    />
                  </div>
                  <span className="text-xs text-textMuted">{t(`analytics.months.${item.month}`)}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </motion.div>

      {/* Performance Summary */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Performance Summary</CardTitle>
          </CardHeader>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { label: 'Best Month', value: 'June 2024', sub: '$89,420 revenue', color: 'text-primary' },
              { label: 'Peak Users', value: '22,310', sub: 'Total registered', color: 'text-accent' },
              { label: 'Avg Conversion', value: '6.8%', sub: '+1.4% from last qtr', color: 'text-success' },
              { label: 'Revenue Target', value: '89%', sub: 'Of annual target', color: 'text-warning' },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
                <p className="text-sm font-medium text-textPrimary mt-1">{item.label}</p>
                <p className="text-xs text-textMuted mt-0.5">{item.sub}</p>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
};
