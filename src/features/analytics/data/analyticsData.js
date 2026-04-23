// Analytics mock data
export const revenueData = [
  { month: 'jan', value: 42000, target: 40000 },
  { month: 'feb', value: 58000, target: 50000 },
  { month: 'mar', value: 51000, target: 55000 },
  { month: 'apr', value: 74000, target: 65000 },
  { month: 'may', value: 68000, target: 70000 },
  { month: 'jun', value: 89420, target: 80000 },
];

export const userGrowthData = [
  { month: 'jan', newUsers: 820, totalUsers: 15000 },
  { month: 'feb', newUsers: 1240, totalUsers: 16240 },
  { month: 'mar', newUsers: 960, totalUsers: 17200 },
  { month: 'apr', newUsers: 1580, totalUsers: 18780 },
  { month: 'may', newUsers: 1350, totalUsers: 20130 },
  { month: 'jun', newUsers: 2180, totalUsers: 22310 },
];

export const channelsData = [
  { channel: 'organic', value: 38, color: '#7C3AED' },
  { channel: 'social', value: 24, color: '#22D3EE' },
  { channel: 'email', value: 18, color: '#10B981' },
  { channel: 'direct', value: 12, color: '#F59E0B' },
  { channel: 'paid', value: 8, color: '#EF4444' },
];

export const analyticsKPIs = [
  {
    id: 'totalRevenue',
    value: '$382,840',
    change: '+18.4%',
    trend: 'up',
    icon: 'DollarSign',
    color: 'success',
  },
  {
    id: 'newUsers',
    value: '8,130',
    change: '+24.7%',
    trend: 'up',
    icon: 'Users',
    color: 'primary',
  },
  {
    id: 'pageViews',
    value: '1.2M',
    change: '+11.2%',
    trend: 'up',
    icon: 'Eye',
    color: 'info',
  },
  {
    id: 'bounceRate',
    value: '32.4%',
    change: '-3.1%',
    trend: 'down',
    icon: 'Activity',
    color: 'warning',
  },
  {
    id: 'conversionRate',
    value: '6.8%',
    change: '+1.4%',
    trend: 'up',
    icon: 'Target',
    color: 'accent',
  },
  {
    id: 'avgOrderValue',
    value: '$247',
    change: '+5.2%',
    trend: 'up',
    icon: 'TrendingUp',
    color: 'secondary',
  },
];
