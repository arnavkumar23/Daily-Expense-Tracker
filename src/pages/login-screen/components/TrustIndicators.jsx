import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustIndicators = () => {
  const trustFeatures = [
    {
      icon: 'Shield',
      label: 'SSL Secured',
      description: 'Your data is encrypted'
    },
    {
      icon: 'Lock',
      label: 'Bank-Level Security',
      description: '256-bit encryption'
    },
    {
      icon: 'Eye',
      label: 'Privacy Protected',
      description: 'We never share your data'
    }
  ];

  return (
    <div className="mt-8 space-y-4">
      {/* Security Badge */}
      <div className="flex items-center justify-center">
        <div className="flex items-center px-4 py-2 bg-green-50 border border-green-200 rounded-full">
          <Icon name="ShieldCheck" size={16} className="text-green-600 mr-2" />
          <span className="text-sm font-medium text-green-700">Secured by SSL</span>
        </div>
      </div>
      {/* Trust Features */}
      <div className="grid grid-cols-3 gap-4 pt-4">
        {trustFeatures?.map((feature, index) => (
          <div key={index} className="text-center">
            <div className="flex items-center justify-center w-8 h-8 mx-auto mb-2 bg-muted rounded-full">
              <Icon name={feature?.icon} size={14} className="text-muted-foreground" />
            </div>
            <p className="text-xs font-medium text-foreground mb-1">{feature?.label}</p>
            <p className="text-xs text-muted-foreground leading-tight">{feature?.description}</p>
          </div>
        ))}
      </div>
      {/* Copyright */}
      <div className="text-center pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground">
          © {new Date()?.getFullYear()} Daily Expense Tracker. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default TrustIndicators;