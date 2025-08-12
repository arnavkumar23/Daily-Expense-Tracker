import React from 'react';
import Icon from '../../../components/AppIcon';

const RecentTransactionItem = ({ transaction, className = '' }) => {
  const formatAmount = (amount, type) => {
    const formattedAmount = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    })?.format(Math.abs(amount));
    
    return type === 'expense' ? `-${formattedAmount}` : `+${formattedAmount}`;
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })?.format(new Date(date));
  };

  const getCategoryIcon = (category) => {
    const iconMap = {
      'Food': 'UtensilsCrossed',
      'Travel': 'Car',
      'Shopping': 'ShoppingBag',
      'Entertainment': 'Film',
      'Healthcare': 'Heart',
      'Education': 'BookOpen',
      'Bills': 'Receipt',
      'Salary': 'Banknote',
      'Freelance': 'Laptop',
      'Investment': 'TrendingUp',
      'Other': 'MoreHorizontal'
    };
    return iconMap?.[category] || 'MoreHorizontal';
  };

  const getCategoryColor = (category) => {
    const colorMap = {
      'Food': 'text-orange-500',
      'Travel': 'text-blue-500',
      'Shopping': 'text-purple-500',
      'Entertainment': 'text-pink-500',
      'Healthcare': 'text-red-500',
      'Education': 'text-green-500',
      'Bills': 'text-yellow-500',
      'Salary': 'text-emerald-500',
      'Freelance': 'text-indigo-500',
      'Investment': 'text-cyan-500',
      'Other': 'text-gray-500'
    };
    return colorMap?.[category] || 'text-gray-500';
  };

  return (
    <div className={`flex items-center justify-between py-3 px-4 hover:bg-muted/50 transition-smooth rounded-lg ${className}`}>
      <div className="flex items-center space-x-3 flex-1 min-w-0">
        <div className={`flex items-center justify-center w-10 h-10 rounded-lg bg-muted ${getCategoryColor(transaction?.category)}`}>
          <Icon name={getCategoryIcon(transaction?.category)} size={18} />
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-foreground truncate">
            {transaction?.description}
          </h4>
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-xs text-muted-foreground">{transaction?.category}</span>
            <span className="text-xs text-muted-foreground">•</span>
            <span className="text-xs text-muted-foreground">{formatDate(transaction?.date)}</span>
          </div>
        </div>
      </div>
      <div className="text-right">
        <span className={`text-sm font-semibold ${
          transaction?.type === 'expense' ? 'text-error' : 'text-success'
        }`}>
          {formatAmount(transaction?.amount, transaction?.type)}
        </span>
      </div>
    </div>
  );
};

export default RecentTransactionItem;