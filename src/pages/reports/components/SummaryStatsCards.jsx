import React from 'react';
import Icon from '../../../components/AppIcon';

const SummaryStatsCards = ({ stats }) => {
  const getStatIcon = (type) => {
    switch (type) {
      case 'income': return 'TrendingUp';
      case 'expenses': return 'TrendingDown';
      case 'balance': return 'Wallet';
      case 'transactions': return 'Receipt';
      case 'savings': return 'PiggyBank';
      case 'budget': return 'Target';
      default: return 'BarChart3';
    }
  };

  const getStatColor = (type, change) => {
    if (type === 'income' || type === 'savings') return 'text-accent';
    if (type === 'expenses') return 'text-primary';
    if (type === 'balance') {
      return change >= 0 ? 'text-accent' : 'text-error';
    }
    return 'text-foreground';
  };

  const getChangeColor = (change) => {
    if (change > 0) return 'text-accent';
    if (change < 0) return 'text-error';
    return 'text-muted-foreground';
  };

  const getChangeIcon = (change) => {
    if (change > 0) return 'ArrowUp';
    if (change < 0) return 'ArrowDown';
    return 'Minus';
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats?.map((stat, index) => (
        <div key={index} className="bg-card rounded-lg border border-border p-6 hover:shadow-soft transition-smooth">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-2 rounded-lg ${stat?.type === 'income' || stat?.type === 'savings' ? 'bg-accent/10' : stat?.type === 'expenses' ? 'bg-primary/10' : 'bg-muted/50'}`}>
              <Icon 
                name={getStatIcon(stat?.type)} 
                size={20} 
                className={getStatColor(stat?.type, stat?.change)} 
              />
            </div>
            {stat?.change !== undefined && (
              <div className={`flex items-center space-x-1 text-xs ${getChangeColor(stat?.change)}`}>
                <Icon name={getChangeIcon(stat?.change)} size={12} />
                <span>{Math.abs(stat?.change)}%</span>
              </div>
            )}
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-1">
              {stat?.value}
            </h3>
            <p className="text-sm text-muted-foreground">
              {stat?.label}
            </p>
            {stat?.subtitle && (
              <p className="text-xs text-muted-foreground mt-1">
                {stat?.subtitle}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryStatsCards;