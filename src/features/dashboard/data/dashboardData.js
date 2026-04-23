// Dashboard mock data
export const kpiData = [
  {
    id: 'totalUsers',
    value: '24,521',
    rawValue: 24521,
    change: '+12.5%',
    trend: 'up',
    icon: 'Users',
    color: 'primary',
  },
  {
    id: 'revenue',
    value: '$89,420',
    rawValue: 89420,
    change: '+8.2%',
    trend: 'up',
    icon: 'DollarSign',
    color: 'success',
  },
  {
    id: 'orders',
    value: '3,847',
    rawValue: 3847,
    change: '+5.7%',
    trend: 'up',
    icon: 'ShoppingCart',
    color: 'accent',
  },
  {
    id: 'growth',
    value: '18.4%',
    rawValue: 18.4,
    change: '+2.1%',
    trend: 'up',
    icon: 'TrendingUp',
    color: 'warning',
  },
];

export const salesChartData = [
  { month: 'jan', value: 42000 },
  { month: 'feb', value: 58000 },
  { month: 'mar', value: 51000 },
  { month: 'apr', value: 74000 },
  { month: 'may', value: 68000 },
  { month: 'jun', value: 89420 },
];

export const recentActivity = [
  {
    id: 1,
    type: 'user',
    action: 'New user registered',
    detail: 'Alex Johnson joined the platform',
    time: '2 minutes ago',
    icon: 'UserPlus',
    color: 'success',
  },
  {
    id: 2,
    type: 'order',
    action: 'New order placed',
    detail: 'Order #3847 - MacBook Pro $1,299',
    time: '15 minutes ago',
    icon: 'ShoppingCart',
    color: 'info',
  },
  {
    id: 3,
    type: 'product',
    action: 'Product updated',
    detail: 'Wireless Headphones stock replenished',
    time: '1 hour ago',
    icon: 'Package',
    color: 'primary',
  },
  {
    id: 4,
    type: 'alert',
    action: 'Low stock alert',
    detail: 'Standing Desk Pro - only 5 remaining',
    time: '2 hours ago',
    icon: 'AlertTriangle',
    color: 'warning',
  },
  {
    id: 5,
    type: 'revenue',
    action: 'Revenue milestone',
    detail: 'Monthly target 89% achieved',
    time: '3 hours ago',
    icon: 'TrendingUp',
    color: 'accent',
  },
  {
    id: 6,
    type: 'user',
    action: 'User deactivated',
    detail: 'Account violation - Robert Taylor',
    time: '5 hours ago',
    icon: 'UserX',
    color: 'error',
  },
];

export const topProducts = [
  { name: 'Wireless Pro Headphones', sales: 1240, revenue: '$37,187', growth: '+8%' },
  { name: 'Smart Watch Series 5', sales: 1560, revenue: '$62,399', growth: '+15%' },
  { name: 'Wireless Earbuds', sales: 3120, revenue: '$62,397', growth: '+22%' },
  { name: 'Premium Running Shoes', sales: 2350, revenue: '$35,247', growth: '+5%' },
  { name: 'Mechanical Keyboard', sales: 2100, revenue: '$37,798', growth: '+12%' },
];
