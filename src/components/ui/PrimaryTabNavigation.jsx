import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const PrimaryTabNavigation = ({ className = '' }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navigationTabs = [
    { 
      label: 'Dashboard', 
      path: '/dashboard', 
      icon: 'LayoutDashboard',
      tooltip: 'Overview and quick insights'
    },
    { 
      label: 'Transactions', 
      path: '/transaction-history', 
      icon: 'Receipt',
      tooltip: 'View and manage transactions'
    },
    { 
      label: 'Reports', 
      path: '/reports', 
      icon: 'BarChart3',
      tooltip: 'Analytics and insights'
    },
  ];

  const isActivePath = (path) => {
    if (path === '/dashboard') {
      return location?.pathname === '/' || location?.pathname === '/dashboard';
    }
    return location?.pathname === path || location?.pathname?.startsWith(path);
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className={`lg:hidden fixed bottom-0 left-0 right-0 z-100 bg-card border-t border-border ${className}`}>
        <div className="flex items-center justify-around h-16 px-2">
          {navigationTabs?.map((tab) => (
            <button
              key={tab?.path}
              onClick={() => handleNavigation(tab?.path)}
              className={`flex flex-col items-center justify-center flex-1 py-2 px-1 transition-smooth ${
                isActivePath(tab?.path)
                  ? 'text-primary' :'text-muted-foreground hover:text-foreground'
              }`}
              title={tab?.tooltip}
            >
              <Icon 
                name={tab?.icon} 
                size={20} 
                className={`mb-1 ${isActivePath(tab?.path) ? 'text-primary' : ''}`}
              />
              <span className="text-xs font-medium leading-none">
                {tab?.label}
              </span>
            </button>
          ))}
        </div>
      </nav>
      {/* Desktop Top Navigation */}
      <nav className={`hidden lg:block sticky top-16 z-100 bg-card border-b border-border ${className}`}>
        <div className="flex items-center h-12 px-6">
          <div className="flex space-x-1">
            {navigationTabs?.map((tab) => (
              <button
                key={tab?.path}
                onClick={() => handleNavigation(tab?.path)}
                className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-smooth ${
                  isActivePath(tab?.path)
                    ? 'bg-primary text-primary-foreground shadow-soft'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
                title={tab?.tooltip}
              >
                <Icon 
                  name={tab?.icon} 
                  size={16} 
                  className="mr-2"
                />
                {tab?.label}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
};

export default PrimaryTabNavigation;