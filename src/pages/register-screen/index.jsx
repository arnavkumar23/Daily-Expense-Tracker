import React from 'react';
import AuthenticationWrapper from '../../components/ui/AuthenticationWrapper';
import RegistrationForm from './components/RegistrationForm';

const RegisterScreen = () => {
  return (
    <AuthenticationWrapper>
      <RegistrationForm />
    </AuthenticationWrapper>
  );
};

export default RegisterScreen;