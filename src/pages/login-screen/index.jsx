import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import LoginHeader from './components/LoginHeader';
import LoginForm from './components/LoginForm';
import TrustIndicators from './components/TrustIndicators';

const LoginScreen = () => {
  const navigate = useNavigate();

  // Check if user is already authenticated
  useEffect(() => {
    const authToken = localStorage.getItem('authToken');
    if (authToken) {
      navigate('/dashboard');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          {/* Login Header */}
          <LoginHeader />

          {/* Login Form Container */}
          <div className="bg-card rounded-xl border border-border shadow-elevated p-8">
            <LoginForm />
          </div>

          {/* Trust Indicators */}
          <TrustIndicators />
        </div>
      </div>

      {/* Background Pattern */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>
    </div>
  );
};

export default LoginScreen;