import React from 'react';
import Icon from '../../../components/AppIcon';

const PasswordStrengthIndicator = ({ password, className = '' }) => {
  const requirements = [
    { text: 'At least 8 characters', test: (pwd) => pwd?.length >= 8 },
    { text: 'Contains uppercase letter', test: (pwd) => /[A-Z]/?.test(pwd) },
    { text: 'Contains lowercase letter', test: (pwd) => /[a-z]/?.test(pwd) },
    { text: 'Contains number', test: (pwd) => /\d/?.test(pwd) },
    { text: 'Contains special character', test: (pwd) => /[!@#$%^&*(),.?":{}|<>]/?.test(pwd) }
  ];

  const metRequirements = requirements?.filter(req => req?.test(password));
  const strength = metRequirements?.length;

  const getStrengthColor = () => {
    if (strength <= 1) return 'bg-error';
    if (strength <= 2) return 'bg-warning';
    if (strength <= 3) return 'bg-amber-500';
    if (strength <= 4) return 'bg-accent';
    return 'bg-success';
  };

  const getStrengthText = () => {
    if (strength <= 1) return 'Very Weak';
    if (strength <= 2) return 'Weak';
    if (strength <= 3) return 'Fair';
    if (strength <= 4) return 'Good';
    return 'Strong';
  };

  if (!password) return null;

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Strength Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">Password Strength</span>
          <span className={`text-sm font-medium ${
            strength <= 2 ? 'text-error' : 
            strength <= 3 ? 'text-warning' : 
            strength <= 4 ? 'text-accent' : 'text-success'
          }`}>
            {getStrengthText()}
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-300 ${getStrengthColor()}`}
            style={{ width: `${(strength / 5) * 100}%` }}
          />
        </div>
      </div>
      {/* Requirements List */}
      <div className="space-y-2">
        {requirements?.map((requirement, index) => {
          const isMet = requirement?.test(password);
          return (
            <div key={index} className="flex items-center space-x-2">
              <Icon 
                name={isMet ? "CheckCircle2" : "Circle"} 
                size={16} 
                className={`${isMet ? 'text-success' : 'text-muted-foreground'} transition-colors`}
              />
              <span className={`text-sm ${isMet ? 'text-success' : 'text-muted-foreground'} transition-colors`}>
                {requirement?.text}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PasswordStrengthIndicator;