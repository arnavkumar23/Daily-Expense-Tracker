import React from 'react';
import Icon from '../../../components/AppIcon';

const BudgetProgress = ({ budgets, className = '' }) => {
  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })?.format(amount);
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 90) return 'bg-error';
    if (percentage >= 75) return 'bg-warning';
    return 'bg-success';
  };

  const getProgressStatus = (percentage) => {
    if (percentage >= 100) return { text: 'Over Budget', color: 'text-error' };
    if (percentage >= 90) return { text: 'Almost There', color: 'text-warning' };
    if (percentage >= 75) return { text: 'On Track', color: 'text-warning' };
    return { text: 'Good', color: 'text-success' };
  };

  return (
    <div className={`bg-card rounded-lg border border-border p-4 shadow-soft ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Budget Progress</h3>
        <Icon name="Target" size={20} className="text-muted-foreground" />
      </div>
      <div className="space-y-4">
        {budgets?.map((budget, index) => {
          const percentage = Math.min((budget?.spent / budget?.limit) * 100, 100);
          const status = getProgressStatus(percentage);
          
          return (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-foreground">{budget?.category}</span>
                  <span className={`text-xs font-medium ${status?.color}`}>
                    {status?.text}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-semibold text-foreground">
                    {formatAmount(budget?.spent)}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    /{formatAmount(budget?.limit)}
                  </span>
                </div>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(percentage)}`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{percentage?.toFixed(1)}% used</span>
                <span>{formatAmount(budget?.limit - budget?.spent)} remaining</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BudgetProgress;