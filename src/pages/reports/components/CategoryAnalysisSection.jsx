import React from 'react';
import Icon from '../../../components/AppIcon';

const CategoryAnalysisSection = ({ categories }) => {
  const getChangeIcon = (change) => {
    if (change > 0) return 'ArrowUp';
    if (change < 0) return 'ArrowDown';
    return 'Minus';
  };

  const getChangeColor = (change) => {
    if (change > 0) return 'text-error';
    if (change < 0) return 'text-accent';
    return 'text-muted-foreground';
  };

  const getBudgetStatus = (spent, budget) => {
    const percentage = (spent / budget) * 100;
    if (percentage >= 100) return { status: 'over', color: 'bg-error', text: 'Over Budget' };
    if (percentage >= 80) return { status: 'warning', color: 'bg-warning', text: 'Near Limit' };
    return { status: 'good', color: 'bg-accent', text: 'On Track' };
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Category Analysis</h3>
        <Icon name="BarChart3" size={20} className="text-muted-foreground" />
      </div>
      <div className="space-y-4">
        {categories?.map((category, index) => {
          const budgetInfo = getBudgetStatus(category?.spent, category?.budget);
          const budgetPercentage = Math.min((category?.spent / category?.budget) * 100, 100);

          return (
            <div key={index} className="p-4 bg-muted rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${category?.color || 'bg-primary/10'}`}>
                    <Icon name={category?.icon || 'Tag'} size={16} className="text-foreground" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-foreground">{category?.name}</h4>
                    <p className="text-xs text-muted-foreground">{category?.transactionCount} transactions</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">
                    ${category?.spent?.toLocaleString()}
                  </p>
                  {category?.change !== undefined && (
                    <div className={`flex items-center justify-end space-x-1 text-xs ${getChangeColor(category?.change)}`}>
                      <Icon name={getChangeIcon(category?.change)} size={10} />
                      <span>{Math.abs(category?.change)}%</span>
                    </div>
                  )}
                </div>
              </div>
              {category?.budget && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Budget Progress</span>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        budgetInfo?.status === 'over' ? 'bg-error/10 text-error' :
                        budgetInfo?.status === 'warning'? 'bg-warning/10 text-warning' : 'bg-accent/10 text-accent'
                      }`}>
                        {budgetInfo?.text}
                      </span>
                      <span className="text-muted-foreground">
                        ${category?.budget?.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="w-full bg-border rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${budgetInfo?.color}`}
                      style={{ width: `${budgetPercentage}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Spent: {budgetPercentage?.toFixed(1)}%</span>
                    <span>Remaining: ${Math.max(0, category?.budget - category?.spent)?.toLocaleString()}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryAnalysisSection;