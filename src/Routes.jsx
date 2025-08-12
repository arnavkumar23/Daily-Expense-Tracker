import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import LoginScreen from './pages/login-screen';
import TransactionHistory from './pages/transaction-history';
import Dashboard from './pages/dashboard';
import Reports from './pages/reports';
import RegisterScreen from './pages/register-screen';
import AddEditTransactionPage from './pages/add-edit-transaction';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AddEditTransactionPage />} />
        <Route path="/login-screen" element={<LoginScreen />} />
        <Route path="/transaction-history" element={<TransactionHistory />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/register-screen" element={<RegisterScreen />} />
        <Route path="/add-edit-transaction" element={<AddEditTransactionPage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
