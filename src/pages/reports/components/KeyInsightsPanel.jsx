import React from 'react';
import Icon from '../../../components/AppIcon';

const KeyInsightsPanel = ({ insights }) => {
  const getInsightIcon = (type) => {
    switch (type) {
      case 'warning': return 'AlertTriangle';
      case 'success': return 'CheckCircle';
      case 'info': return 'Info';
      case 'trend': return 'TrendingUp';
      default: return 'Lightbulb';
    }
  };

  const getInsightColor = (type) => {
    switch (type) {
      case 'warning': return 'text-warning';
      case 'success': return 'text-accent';
      case 'info': return 'text-primary';
      case 'trend': return 'text-secondary';
      default: return 'text-muted-foreground';
    }
  };

  const getBgColor = (type) => {
    switch (type) {
      case 'warning': return 'bg-warning/10';
      case 'success': return 'bg-accent/10';
      case 'info': return 'bg-primary/10';
      case 'trend': return 'bg-secondary/10';
      default: return 'bg-muted/50';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="Lightbulb" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Key Insights</h3>
      </div>
      <div className="space-y-4">
        {insights?.map((insight, index) => (
          <div 
            key={index} 
            className={`p-4 rounded-lg border border-border/50 ${getBgColor(insight?.type)}`}
          >
            <div className="flex items-start space-x-3">
              <Icon 
                name={getInsightIcon(insight?.type)} 
                size={20} 
                className={`mt-0.5 ${getInsightColor(insight?.type)}`} 
              />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-foreground mb-1">
                  {insight?.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {insight?.description}
                </p>
                {insight?.value && (
                  <p className="text-lg font-semibold text-foreground mt-2">
                    {insight?.value}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeyInsightsPanel;