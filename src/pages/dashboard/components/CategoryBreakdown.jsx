import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import Icon from '../../../components/AppIcon';

const CategoryBreakdown = ({ data, className = '' }) => {
  const COLORS = [
    '#2563EB', // blue-600
    '#DC2626', // red-600
    '#059669', // emerald-600
    '#D97706', // amber-600
    '#7C3AED', // violet-600
    '#DB2777', // pink-600
    '#0891B2', // cyan-600
    '#65A30D', // lime-600
  ];

  const getCategoryIcon = (category) => {
    const iconMap = {
      'Food': 'UtensilsCrossed',
      'Travel': 'Car',
      'Shopping': 'ShoppingBag',
      'Entertainment': 'Film',
      'Healthcare': 'Heart',
      'Education': 'BookOpen',
      'Bills': 'Receipt',
      'Other': 'MoreHorizontal'
    };
    return iconMap?.[category] || 'MoreHorizontal';
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })?.format(amount);
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-popover border border-border rounded-lg shadow-elevated p-3">
          <p className="text-sm font-medium text-popover-foreground">{data?.name}</p>
          <p className="text-sm text-muted-foreground">
            {formatAmount(data?.value)} ({data?.percentage}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`bg-card rounded-lg border border-border p-4 shadow-soft ${className}`}>
      <h3 className="text-lg font-semibold text-foreground mb-4">Spending by Category</h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Chart */}
        <div className="h-48 lg:h-56">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {data?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS?.[index % COLORS?.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        {/* Legend */}
        <div className="space-y-3">
          {data?.map((category, index) => (
            <div key={category?.name} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS?.[index % COLORS?.length] }}
                ></div>
                <div className="flex items-center space-x-2">
                  <Icon name={getCategoryIcon(category?.name)} size={16} className="text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">{category?.name}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-foreground">{formatAmount(category?.value)}</p>
                <p className="text-xs text-muted-foreground">{category?.percentage}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryBreakdown;