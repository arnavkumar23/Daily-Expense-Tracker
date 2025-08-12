import React from 'react';
import { useNavigate } from 'react-router-dom';

import Icon from '../../../components/AppIcon';

const QuickActions = ({ className = '' }) => {
  const navigate = useNavigate();

  const quickActions = [
    {
      title: "Add Expense",
      description: "Record a new expense",
      icon: "Minus",
      color: "error",
      action: () => navigate('/add-edit-transaction?type=expense')
    },
    {
      title: "Add Income",
      description: "Record new income",
      icon: "Plus",
      color: "success",
      action: () => navigate('/add-edit-transaction?type=income')
    },
    {
      title: "View History",
      description: "Browse transactions",
      icon: "History",
      color: "secondary",
      action: () => navigate('/transaction-history')
    },
    {
      title: "Reports",
      description: "View analytics",
      icon: "BarChart3",
      color: "primary",
      action: () => navigate('/reports')
    }
  ];

  return (
    <div className={`bg-card rounded-lg border border-border p-4 shadow-soft ${className}`}>
      <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {quickActions?.map((action, index) => (
          <button
            key={index}
            onClick={action?.action}
            className="flex flex-col items-center p-4 bg-muted hover:bg-muted/80 rounded-lg transition-smooth group"
          >
            <div className={`flex items-center justify-center w-12 h-12 rounded-lg bg-${action?.color} bg-opacity-10 mb-3 group-hover:bg-opacity-20 transition-smooth`}>
              <Icon name={action?.icon} size={20} className={`text-${action?.color}`} />
            </div>
            <h4 className="text-sm font-medium text-foreground text-center mb-1">
              {action?.title}
            </h4>
            <p className="text-xs text-muted-foreground text-center">
              {action?.description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;