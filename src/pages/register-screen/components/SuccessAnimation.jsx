import React, { useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';

const SuccessAnimation = ({ className = '' }) => {
  const [animationStep, setAnimationStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setAnimationStep(1), 300);
    const timer2 = setTimeout(() => setAnimationStep(2), 800);
    const timer3 = setTimeout(() => setAnimationStep(3), 1300);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <div className={`text-center space-y-6 py-8 ${className}`}>
      {/* Success Icon with Animation */}
      <div className="flex justify-center">
        <div className={`relative transition-all duration-500 ${
          animationStep >= 1 ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
        }`}>
          <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center shadow-elevated">
            <Icon 
              name="Check" 
              size={32} 
              color="white" 
              className={`transition-all duration-300 ${
                animationStep >= 1 ? 'scale-100' : 'scale-0'
              }`}
            />
          </div>
          
          {/* Ripple Effect */}
          <div className={`absolute inset-0 bg-success rounded-full transition-all duration-1000 ${
            animationStep >= 1 ? 'scale-150 opacity-0' : 'scale-100 opacity-30'
          }`} />
        </div>
      </div>

      {/* Success Message */}
      <div className={`space-y-3 transition-all duration-500 delay-300 ${
        animationStep >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}>
        <h3 className="text-xl font-semibold text-foreground">
          Account Created Successfully!
        </h3>
        <p className="text-muted-foreground max-w-sm mx-auto">
          Welcome to Daily Expense Tracker. Your account has been set up and you're ready to start managing your finances.
        </p>
      </div>

      {/* Loading Indicator */}
      <div className={`flex items-center justify-center space-x-2 transition-all duration-500 delay-500 ${
        animationStep >= 3 ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}>
        <div className="flex space-x-1">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-75" />
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-150" />
        </div>
        <span className="text-sm text-muted-foreground ml-3">
          Redirecting to dashboard...
        </span>
      </div>

      {/* Welcome Features */}
      <div className={`grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 transition-all duration-500 delay-700 ${
        animationStep >= 3 ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}>
        <div className="text-center space-y-2">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
            <Icon name="PlusCircle" size={20} className="text-primary" />
          </div>
          <p className="text-xs text-muted-foreground">Track Expenses</p>
        </div>
        
        <div className="text-center space-y-2">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mx-auto">
            <Icon name="BarChart3" size={20} className="text-accent" />
          </div>
          <p className="text-xs text-muted-foreground">View Reports</p>
        </div>
        
        <div className="text-center space-y-2">
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto">
            <Icon name="Target" size={20} className="text-secondary" />
          </div>
          <p className="text-xs text-muted-foreground">Set Budgets</p>
        </div>
      </div>
    </div>
  );
};

export default SuccessAnimation;