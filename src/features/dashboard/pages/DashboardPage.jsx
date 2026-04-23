import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Users, DollarSign, ShoppingCart, TrendingUp, UserPlus, Package, AlertTriangle, UserX } from 'lucide-react';
import { StatCard } from '../../../shared/components/StatCard';
import { Card, CardHeader, CardTitle, CardSubtitle } from '../../../shared/components/Card';
import { Badge } from '../../../shared/components/Badge';
import { kpiData, salesChartData, recentActivity, topProducts } from '../data/dashboardData';
import { getBarHeight, getMax, cn } from '../../../utils/helpers';

const activityIconMap = {
  UserPlus, ShoppingCart, Package, AlertTriangle, TrendingUp, UserX,
};

const activityColorMap = {
  success: 'bg-success/10 text-success',
  info: 'bg-info/10 text-info',
  primary: 'bg-primary/10 text-primary',
  warning: 'bg-warning/10 text-warning',
  accent: 'bg-accent/10 text-accent',
  error: 'bg-error/10 text-error',
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export const DashboardPage = () => {
  const { t } = useTranslation();
  const maxSales = getMax(salesChartData, 'value');

  const kpiLabels = {
    totalUsers: { label: t('dashboard.totalUsers'), icon: 'Users' },
    revenue: { label: t('dashboard.revenue'), icon: 'DollarSign' },
    orders: { label: t('dashboard.orders'), icon: 'ShoppingCart' },
    growth: { label: t('dashboard.growth'), icon: 'TrendingUp' },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Page header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold text-textPrimary">{t('dashboard.title')}</h1>
        <p className="text-sm text-textSecondary mt-1">{t('dashboard.subtitle')}</p>
      </motion.div>

      {/* KPI Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiData.map((kpi, i) => (
          <StatCard
            key={kpi.id}
            label={kpiLabels[kpi.id]?.label || kpi.id}
            value={kpi.value}
            change={kpi.change}
            trend={kpi.trend}
            icon={kpiLabels[kpi.id]?.icon || 'Activity'}
            color={kpi.color}
            index={i}
          />
        ))}
      </motion.div>

      {/* Charts Row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Sales Chart */}
        <Card className="xl:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>{t('dashboard.salesOverview')}</CardTitle>
              <CardSubtitle>{t('common.thisMonth')}</CardSubtitle>
            </div>
            <span className="text-xs bg-success/10 text-success px-2.5 py-1 rounded-full font-medium">
              +18.4%
            </span>
          </CardHeader>

          {/* Bar Chart */}
          <div className="flex items-end justify-between gap-3 h-40 mt-2">
            {salesChartData.map((item, i) => {
              const height = getBarHeight(item.value, maxSales);
              return (
                <div key={item.month} className="flex flex-col items-center gap-2 flex-1 group">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 0.7, delay: i * 0.1, ease: 'easeOut' }}
                    className="w-full rounded-t-md bg-gradient-to-t from-primary to-accent opacity-80 group-hover:opacity-100 transition-opacity relative min-h-[4px]"
                    title={`$${item.value.toLocaleString()}`}
                  />
                  <span className="text-xs text-textMuted">{t(`analytics.months.${item.month}`)}</span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* User Growth Mini */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t('dashboard.userGrowth')}</CardTitle>
              <CardSubtitle>{t('common.thisMonth')}</CardSubtitle>
            </div>
          </CardHeader>
          <div className="space-y-3">
            {[
              { label: 'New Users', value: '2,180', pct: 82, color: 'bg-primary' },
              { label: 'Active Users', value: '18,450', pct: 75, color: 'bg-accent' },
              { label: 'Premium Users', value: '3,420', pct: 45, color: 'bg-success' },
              { label: 'Churned', value: '240', pct: 12, color: 'bg-error' },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-textSecondary">{item.label}</span>
                  <span className="text-textPrimary font-medium">{item.value}</span>
                </div>
                <div className="h-2 bg-bg rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.pct}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className={cn('h-full rounded-full', item.color)}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Bottom Row: Activity + Top Products */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Recent Activity */}
        <Card className="xl:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>{t('dashboard.recentActivity')}</CardTitle>
              <CardSubtitle>{t('dashboard.activityDesc')}</CardSubtitle>
            </div>
          </CardHeader>
          <div className="space-y-3">
            {recentActivity.map((item, i) => {
              const Icon = activityIconMap[item.icon] || Users;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="flex items-start gap-3 group"
                >
                  <div className={cn('p-2 rounded-xl flex-shrink-0', activityColorMap[item.color] || 'bg-surface text-textMuted')}>
                    <Icon size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-textPrimary truncate">{item.action}</p>
                    <p className="text-xs text-textMuted truncate">{item.detail}</p>
                  </div>
                  <span className="text-xs text-textMuted whitespace-nowrap flex-shrink-0">{item.time}</span>
                </motion.div>
              );
            })}
          </div>
        </Card>

        {/* Top Products */}
        <Card className="xl:col-span-3">
          <CardHeader>
            <div>
              <CardTitle>{t('dashboard.topProducts')}</CardTitle>
              <CardSubtitle>{t('common.thisMonth')}</CardSubtitle>
            </div>
            <button className="text-xs text-primary hover:text-primaryHover font-medium flex items-center gap-1 transition-colors">
              {t('common.viewAll')} <ArrowUpRight size={13} />
            </button>
          </CardHeader>
          <div className="space-y-3">
            {topProducts.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-bg/60 transition-colors group"
              >
                <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-xs font-bold flex-shrink-0">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-textPrimary truncate">{p.name}</p>
                  <p className="text-xs text-textMuted">{p.sales.toLocaleString()} sales</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-semibold text-textPrimary">{p.revenue}</p>
                  <p className="text-xs text-success">{p.growth}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
};
