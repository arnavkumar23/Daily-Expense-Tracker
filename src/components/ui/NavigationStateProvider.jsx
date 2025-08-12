import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const NavigationStateContext = createContext();

export const useNavigationState = () => {
  const context = useContext(NavigationStateContext);
  if (!context) {
    throw new Error('useNavigationState must be used within NavigationStateProvider');
  }
  return context;
};

const NavigationStateProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isMobile, setIsMobile] = useState(false);
  const [isNavigationVisible, setIsNavigationVisible] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  
  const location = useLocation();

  // Check authentication status
  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('authToken');
      const authenticated = !!token;
      setIsAuthenticated(authenticated);
      setIsLoading(false);
    };

    checkAuth();
    
    // Listen for storage changes (logout from another tab)
    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  // Handle responsive breakpoint detection
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Update active section based on current route
  useEffect(() => {
    const path = location?.pathname;
    
    if (path === '/' || path === '/dashboard') {
      setActiveSection('dashboard');
    } else if (path?.includes('/transaction')) {
      setActiveSection('transactions');
    } else if (path?.includes('/reports')) {
      setActiveSection('reports');
    } else {
      setActiveSection('other');
    }

    // Hide navigation on auth pages
    const authPages = ['/login-screen', '/register-screen'];
    setIsNavigationVisible(!authPages?.includes(path));
  }, [location?.pathname]);

  // Authentication helpers
  const login = (token) => {
    localStorage.setItem('authToken', token);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    setIsAuthenticated(false);
  };

  // Navigation helpers
  const setActiveNav = (section) => {
    setActiveSection(section);
  };

  const toggleNavigationVisibility = () => {
    setIsNavigationVisible(!isNavigationVisible);
  };

  const value = {
    // Authentication state
    isAuthenticated,
    isLoading,
    login,
    logout,
    
    // Navigation state
    activeSection,
    setActiveNav,
    isNavigationVisible,
    toggleNavigationVisibility,
    
    // Responsive state
    isMobile,
    
    // Current route info
    currentPath: location?.pathname,
    isAuthPage: ['/login-screen', '/register-screen']?.includes(location?.pathname),
  };

  return (
    <NavigationStateContext.Provider value={value}>
      {children}
    </NavigationStateContext.Provider>
  );
};

export default NavigationStateProvider;