import React from 'react';
import Icon from '../../../components/AppIcon';

const SummaryCard = ({ title, amount, icon, trend, trendValue, color = 'primary', className = '' }) => {
  const formatAmount = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })?.format(Math.abs(value));
  };

  const getTrendColor = (trend) => {
    if (trend === 'up') return 'text-success';
    if (trend === 'down') return 'text-error';
    return 'text-muted-foreground';
  };

  const getTrendIcon = (trend) => {
    if (trend === 'up') return 'TrendingUp';
    if (trend === 'down') return 'TrendingDown';
    return 'Minus';
  };

  return (
    <div className={`bg-card rounded-lg border border-border p-4 shadow-soft ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <div className={`flex items-center justify-center w-10 h-10 rounded-lg bg-${color} bg-opacity-10`}>
          <Icon name={icon} size={20} className={`text-${color}`} />
        </div>
        {trend && (
          <div className={`flex items-center text-sm ${getTrendColor(trend)}`}>
            <Icon name={getTrendIcon(trend)} size={14} className="mr-1" />
            <span className="font-medium">{trendValue}%</span>
          </div>
        )}
      </div>
      
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-1">{title}</h3>
        <p className="text-2xl font-semibold text-foreground">{formatAmount(amount)}</p>
      </div>
    </div>
  );
};

export default SummaryCard;