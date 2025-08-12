import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';
import PasswordStrengthIndicator from './PasswordStrengthIndicator';
import SuccessAnimation from './SuccessAnimation';

const RegistrationForm = ({ className = '' }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [agreements, setAgreements] = useState({
    terms: false,
    privacy: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Mock user data for validation
  const existingUsers = [
    { email: 'john.doe@example.com' },
    { email: 'admin@expensetracker.com' },
    { email: 'test@gmail.com' }
  ];

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex?.test(email);
  };

  const validatePassword = (password) => {
    const requirements = [
      { test: (pwd) => pwd?.length >= 8, message: 'Password must be at least 8 characters' },
      { test: (pwd) => /[A-Z]/?.test(pwd), message: 'Password must contain uppercase letter' },
      { test: (pwd) => /[a-z]/?.test(pwd), message: 'Password must contain lowercase letter' },
      { test: (pwd) => /\d/?.test(pwd), message: 'Password must contain a number' },
      { test: (pwd) => /[!@#$%^&*(),.?":{}|<>]/?.test(pwd), message: 'Password must contain special character' }
    ];

    const failedRequirement = requirements?.find(req => !req?.test(password));
    return failedRequirement ? failedRequirement?.message : null;
  };

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleAgreementChange = (type, checked) => {
    setAgreements(prev => ({
      ...prev,
      [type]: checked
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    // Full name validation
    if (!formData?.fullName?.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData?.fullName?.trim()?.length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters';
    }

    // Email validation
    if (!formData?.email?.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!validateEmail(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    } else if (existingUsers?.some(user => user?.email?.toLowerCase() === formData?.email?.toLowerCase())) {
      newErrors.email = 'An account with this email already exists';
    }

    // Password validation
    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else {
      const passwordError = validatePassword(formData?.password);
      if (passwordError) {
        newErrors.password = passwordError;
      }
    }

    // Confirm password validation
    if (!formData?.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData?.password !== formData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Agreement validation
    if (!agreements?.terms) {
      newErrors.terms = 'You must agree to the Terms of Service';
    }

    if (!agreements?.privacy) {
      newErrors.privacy = 'You must agree to the Privacy Policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock successful registration
      const mockToken = `token_${Date.now()}_${Math.random()?.toString(36)?.substr(2, 9)}`;
      localStorage.setItem('authToken', mockToken);
      localStorage.setItem('userProfile', JSON.stringify({
        id: Date.now(),
        fullName: formData?.fullName,
        email: formData?.email,
        registeredAt: new Date()?.toISOString()
      }));

      setShowSuccess(true);

      // Redirect after success animation
      setTimeout(() => {
        navigate('/dashboard');
      }, 2500);

    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = () => {
    return formData?.fullName?.trim() && 
           formData?.email?.trim() && 
           formData?.password && 
           formData?.confirmPassword && 
           formData?.password === formData?.confirmPassword &&
           validatePassword(formData?.password) === null &&
           agreements?.terms && 
           agreements?.privacy;
  };

  if (showSuccess) {
    return <SuccessAnimation />;
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-6 ${className}`}>
      {/* Form Header */}
      <div className="text-center space-y-2">
        <h2 className="text-xl font-semibold text-foreground">Create Your Account</h2>
        <p className="text-sm text-muted-foreground">
          Start tracking your expenses and take control of your finances
        </p>
      </div>
      {/* Full Name Input */}
      <Input
        label="Full Name"
        type="text"
        name="fullName"
        placeholder="Enter your full name"
        value={formData?.fullName}
        onChange={handleInputChange}
        error={errors?.fullName}
        required
        className="transition-smooth"
      />
      {/* Email Input */}
      <Input
        label="Email Address"
        type="email"
        name="email"
        placeholder="Enter your email address"
        value={formData?.email}
        onChange={handleInputChange}
        error={errors?.email}
        description="We'll use this for account verification and important updates"
        required
        className="transition-smooth"
      />
      {/* Password Input */}
      <div className="space-y-3">
        <Input
          label="Password"
          type="password"
          name="password"
          placeholder="Create a strong password"
          value={formData?.password}
          onChange={handleInputChange}
          error={errors?.password}
          required
          className="transition-smooth"
        />
        
        {/* Password Strength Indicator */}
        <PasswordStrengthIndicator password={formData?.password} />
      </div>
      {/* Confirm Password Input */}
      <Input
        label="Confirm Password"
        type="password"
        name="confirmPassword"
        placeholder="Confirm your password"
        value={formData?.confirmPassword}
        onChange={handleInputChange}
        error={errors?.confirmPassword}
        required
        className="transition-smooth"
      />
      {/* Terms and Privacy Agreements */}
      <div className="space-y-4">
        <Checkbox
          label="I agree to the Terms of Service"
          checked={agreements?.terms}
          onChange={(e) => handleAgreementChange('terms', e?.target?.checked)}
          error={errors?.terms}
          required
        />
        
        <Checkbox
          label="I agree to the Privacy Policy"
          checked={agreements?.privacy}
          onChange={(e) => handleAgreementChange('privacy', e?.target?.checked)}
          error={errors?.privacy}
          required
        />
      </div>
      {/* Submit Error */}
      {errors?.submit && (
        <div className="flex items-center space-x-2 p-3 bg-error/10 border border-error/20 rounded-lg">
          <Icon name="AlertCircle" size={16} className="text-error" />
          <span className="text-sm text-error">{errors?.submit}</span>
        </div>
      )}
      {/* Submit Button */}
      <Button
        type="submit"
        variant="default"
        size="lg"
        loading={isLoading}
        disabled={!isFormValid() || isLoading}
        fullWidth
        iconName="UserPlus"
        iconPosition="left"
        className="transition-smooth"
      >
        {isLoading ? 'Creating Account...' : 'Create Account'}
      </Button>
      {/* Sign In Link */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/login-screen')}
            className="font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Sign In
          </button>
        </p>
      </div>
    </form>
  );
};

export default RegistrationForm;