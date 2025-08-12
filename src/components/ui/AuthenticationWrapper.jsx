import React from 'react';
import Icon from '../AppIcon';

const AuthenticationWrapper = ({ children }) => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Brand */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-xl shadow-soft">
              <Icon name="Wallet" size={24} color="white" />
            </div>
          </div>
          <h1 className="text-2xl font-semibold text-foreground mb-2">
            Daily Expense Tracker
          </h1>
          <p className="text-sm text-muted-foreground">
            Take control of your finances with confidence
          </p>
        </div>

        {/* Authentication Form Container */}
        <div className="bg-card rounded-lg border border-border shadow-soft p-6">
          {children}
        </div>

        {/* Trust Indicators */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center">
              <Icon name="Shield" size={14} className="mr-1" />
              Secure
            </div>
            <div className="flex items-center">
              <Icon name="Lock" size={14} className="mr-1" />
              Encrypted
            </div>
            <div className="flex items-center">
              <Icon name="Eye" size={14} className="mr-1" />
              Private
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthenticationWrapper;