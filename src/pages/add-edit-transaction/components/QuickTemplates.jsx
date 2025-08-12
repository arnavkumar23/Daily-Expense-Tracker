import React from 'react';
import Icon from '../../../components/AppIcon';


const QuickTemplates = ({ onTemplateSelect }) => {
  const commonTemplates = [
    {
      id: 'groceries',
      name: 'Groceries',
      icon: 'ShoppingCart',
      category: 'food',
      type: 'expense',
      amount: 50.00,
      color: '#10B981'
    },
    {
      id: 'gas',
      name: 'Gas',
      icon: 'Fuel',
      category: 'travel',
      type: 'expense',
      amount: 40.00,
      color: '#3B82F6'
    },
    {
      id: 'coffee',
      name: 'Coffee',
      icon: 'Coffee',
      category: 'food',
      type: 'expense',
      amount: 5.50,
      color: '#8B4513'
    },
    {
      id: 'salary',
      name: 'Salary',
      icon: 'DollarSign',
      category: 'salary',
      type: 'income',
      amount: 3000.00,
      color: '#059669'
    },
    {
      id: 'lunch',
      name: 'Lunch',
      icon: 'UtensilsCrossed',
      category: 'food',
      type: 'expense',
      amount: 15.00,
      color: '#F59E0B'
    },
    {
      id: 'uber',
      name: 'Ride Share',
      icon: 'Car',
      category: 'travel',
      type: 'expense',
      amount: 12.00,
      color: '#6B7280'
    },
    {
      id: 'freelance',
      name: 'Freelance',
      icon: 'Briefcase',
      category: 'freelance',
      type: 'income',
      amount: 500.00,
      color: '#0891B2'
    },
    {
      id: 'utilities',
      name: 'Utilities',
      icon: 'Zap',
      category: 'utilities',
      type: 'expense',
      amount: 120.00,
      color: '#F59E0B'
    }
  ];

  const handleTemplateClick = (template) => {
    const templateData = {
      amount: template?.amount?.toString(),
      type: template?.type,
      category: template?.category,
      date: new Date()?.toISOString()?.split('T')?.[0],
      description: `${template?.name} transaction`
    };
    
    onTemplateSelect(templateData);
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(amount);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Quick Templates</h3>
        <p className="text-sm text-muted-foreground">Tap to use</p>
      </div>
      {/* Desktop Grid */}
      <div className="hidden md:grid grid-cols-4 gap-3">
        {commonTemplates?.map((template) => (
          <button
            key={template?.id}
            onClick={() => handleTemplateClick(template)}
            className="flex flex-col items-center p-4 bg-card border border-border rounded-lg hover:bg-muted transition-smooth group"
          >
            <div 
              className="flex items-center justify-center w-12 h-12 rounded-lg mb-3 group-hover:scale-105 transition-transform"
              style={{ backgroundColor: template?.color }}
            >
              <Icon name={template?.icon} size={20} color="white" />
            </div>
            <h4 className="font-medium text-foreground text-sm mb-1">{template?.name}</h4>
            <p className="text-xs text-muted-foreground mb-2">
              {template?.type === 'income' ? '+' : '-'}{formatAmount(template?.amount)}
            </p>
            <div className={`px-2 py-1 rounded-full text-xs font-medium ${
              template?.type === 'income' ?'bg-success/10 text-success' :'bg-error/10 text-error'
            }`}>
              {template?.type}
            </div>
          </button>
        ))}
      </div>
      {/* Mobile List */}
      <div className="md:hidden space-y-2">
        {commonTemplates?.map((template) => (
          <button
            key={template?.id}
            onClick={() => handleTemplateClick(template)}
            className="flex items-center w-full p-3 bg-card border border-border rounded-lg hover:bg-muted transition-smooth"
          >
            <div 
              className="flex items-center justify-center w-10 h-10 rounded-lg mr-3"
              style={{ backgroundColor: template?.color }}
            >
              <Icon name={template?.icon} size={18} color="white" />
            </div>
            <div className="flex-1 text-left">
              <h4 className="font-medium text-foreground text-sm">{template?.name}</h4>
              <p className="text-xs text-muted-foreground">
                {template?.type === 'income' ? '+' : '-'}{formatAmount(template?.amount)}
              </p>
            </div>
            <div className={`px-2 py-1 rounded-full text-xs font-medium ${
              template?.type === 'income' ?'bg-success/10 text-success' :'bg-error/10 text-error'
            }`}>
              {template?.type}
            </div>
            <Icon name="ChevronRight" size={16} className="ml-2 text-muted-foreground" />
          </button>
        ))}
      </div>
      {/* Usage Tip */}
      <div className="bg-muted/50 rounded-lg p-3 border border-border">
        <div className="flex items-start space-x-2">
          <Icon name="Lightbulb" size={16} className="text-warning mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground">Pro Tip</p>
            <p className="text-xs text-muted-foreground">
              Templates auto-fill the form with common amounts. You can still edit any field before saving.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickTemplates;