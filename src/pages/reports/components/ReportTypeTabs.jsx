import React from 'react';
import Icon from '../../../components/AppIcon';

const ReportTypeTabs = ({ activeTab, onTabChange }) => {
  const reportTabs = [
    { id: 'overview', label: 'Overview', icon: 'BarChart3' },
    { id: 'spending', label: 'Spending', icon: 'TrendingDown' },
    { id: 'income', label: 'Income', icon: 'TrendingUp' },
    { id: 'categories', label: 'Categories', icon: 'PieChart' },
    { id: 'trends', label: 'Trends', icon: 'Activity' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border mb-6">
      <div className="flex overflow-x-auto scrollbar-hide">
        {reportTabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => onTabChange(tab?.id)}
            className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-smooth border-b-2 ${
              activeTab === tab?.id
                ? 'text-primary border-primary bg-primary/5' :'text-muted-foreground border-transparent hover:text-foreground hover:bg-muted'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            <span>{tab?.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ReportTypeTabs;