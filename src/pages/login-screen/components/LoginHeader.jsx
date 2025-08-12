import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* App Logo */}
      <div className="flex items-center justify-center mb-6">
        <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl shadow-soft">
          <Icon name="Wallet" size={32} color="white" />
        </div>
      </div>

      {/* App Title and Tagline */}
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold text-foreground">
          Welcome Back
        </h1>
        <p className="text-base text-muted-foreground max-w-sm mx-auto leading-relaxed">
          Sign in to your Daily Expense Tracker account to manage your finances with confidence
        </p>
      </div>

      {/* Quick Stats or Benefits */}
      <div className="flex items-center justify-center space-x-6 mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-full mb-2">
            <Icon name="TrendingUp" size={16} className="text-accent" />
          </div>
          <p className="text-xs text-muted-foreground">Track Expenses</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-full mb-2">
            <Icon name="PieChart" size={16} className="text-primary" />
          </div>
          <p className="text-xs text-muted-foreground">View Reports</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-warning/10 rounded-full mb-2">
            <Icon name="Target" size={16} className="text-warning" />
          </div>
          <p className="text-xs text-muted-foreground">Set Budgets</p>
        </div>
      </div>
    </div>
  );
};

export default LoginHeader;