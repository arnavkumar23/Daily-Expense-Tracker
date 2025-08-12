import React from 'react';

import Button from '../../../components/ui/Button';

const TransactionCard = ({ 
  transaction, 
  onEdit, 
  onDelete, 
  isSelected, 
  onSelect,
  showCheckbox = false 
}) => {
  const isIncome = transaction?.type === 'income';
  const amountColor = isIncome ? 'text-success' : 'text-error';
  const amountPrefix = isIncome ? '+' : '-';

  const getCategoryColor = (category) => {
    const colors = {
      'Food': 'bg-orange-100 text-orange-800',
      'Travel': 'bg-blue-100 text-blue-800',
      'Shopping': 'bg-purple-100 text-purple-800',
      'Entertainment': 'bg-pink-100 text-pink-800',
      'Bills': 'bg-red-100 text-red-800',
      'Healthcare': 'bg-green-100 text-green-800',
      'Education': 'bg-indigo-100 text-indigo-800',
      'Salary': 'bg-emerald-100 text-emerald-800',
      'Freelance': 'bg-teal-100 text-teal-800',
      'Investment': 'bg-cyan-100 text-cyan-800'
    };
    return colors?.[category] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (date) => {
    return new Date(date)?.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-4 transition-smooth hover:shadow-soft ${
      isSelected ? 'ring-2 ring-primary' : ''
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          {showCheckbox && (
            <div className="flex items-center pt-1">
              <input
                type="checkbox"
                checked={isSelected}
                onChange={(e) => onSelect(transaction?.id, e?.target?.checked)}
                className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
              />
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-foreground truncate">
                {transaction?.description}
              </h3>
              <span className={`text-sm font-semibold ${amountColor}`}>
                {amountPrefix}${Math.abs(transaction?.amount)?.toFixed(2)}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  getCategoryColor(transaction?.category)
                }`}>
                  {transaction?.category}
                </span>
                <span className="text-xs text-muted-foreground">
                  {formatDate(transaction?.date)}
                </span>
              </div>
              
              <div className="flex items-center space-x-1">
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => onEdit(transaction)}
                  iconName="Edit2"
                  iconSize={14}
                  className="text-muted-foreground hover:text-foreground"
                />
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => onDelete(transaction?.id)}
                  iconName="Trash2"
                  iconSize={14}
                  className="text-muted-foreground hover:text-error"
                />
              </div>
            </div>
            
            {transaction?.notes && (
              <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                {transaction?.notes}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionCard;