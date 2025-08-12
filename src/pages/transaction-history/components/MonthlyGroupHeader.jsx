import React from 'react';
import Icon from '../../../components/AppIcon';

const MonthlyGroupHeader = ({ 
  month, 
  year, 
  totalIncome, 
  totalExpenses, 
  transactionCount,
  isCollapsed,
  onToggle 
}) => {
  const netAmount = totalIncome - totalExpenses;
  const isPositive = netAmount >= 0;

  const formatMonth = (month, year) => {
    const date = new Date(year, month - 1);
    return date?.toLocaleDateString('en-US', { 
      month: 'long', 
      year: 'numeric' 
    });
  };

  return (
    <div className="sticky top-28 lg:top-24 z-10 bg-background border-b border-border">
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-muted/50 transition-smooth"
      >
        <div className="flex items-center space-x-3">
          <Icon 
            name={isCollapsed ? "ChevronRight" : "ChevronDown"} 
            size={16} 
            className="text-muted-foreground"
          />
          <div className="text-left">
            <h3 className="text-sm font-semibold text-foreground">
              {formatMonth(month, year)}
            </h3>
            <p className="text-xs text-muted-foreground">
              {transactionCount} transaction{transactionCount !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
        
        <div className="text-right">
          <div className="flex items-center space-x-4 text-xs">
            <div className="text-success">
              +${totalIncome?.toFixed(2)}
            </div>
            <div className="text-error">
              -${totalExpenses?.toFixed(2)}
            </div>
          </div>
          <div className={`text-sm font-semibold mt-1 ${
            isPositive ? 'text-success' : 'text-error'
          }`}>
            {isPositive ? '+' : ''}${netAmount?.toFixed(2)}
          </div>
        </div>
      </button>
    </div>
  );
};

export default MonthlyGroupHeader;