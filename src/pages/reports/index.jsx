import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import PrimaryTabNavigation from '../../components/ui/PrimaryTabNavigation';
import TransactionFlowManager from '../../components/ui/TransactionFlowManager';
import DateRangeSelector from './components/DateRangeSelector';
import ReportTypeTabs from './components/ReportTypeTabs';
import SpendingTrendsChart from './components/SpendingTrendsChart';
import CategoryBreakdownChart from './components/CategoryBreakdownChart';
import IncomeVsExpensesChart from './components/IncomeVsExpensesChart';
import KeyInsightsPanel from './components/KeyInsightsPanel';
import SummaryStatsCards from './components/SummaryStatsCards';
import ExportOptions from './components/ExportOptions';
import CategoryAnalysisSection from './components/CategoryAnalysisSection';
import Icon from '../../components/AppIcon';

const Reports = () => {
  const [selectedRange, setSelectedRange] = useState('this_month');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for charts and analytics
  const spendingTrendsData = [
    { month: 'Jan', expenses: 2400, income: 3200 },
    { month: 'Feb', expenses: 2100, income: 3200 },
    { month: 'Mar', expenses: 2800, income: 3400 },
    { month: 'Apr', expenses: 2300, income: 3100 },
    { month: 'May', expenses: 2600, income: 3300 },
    { month: 'Jun', expenses: 2900, income: 3500 },
    { month: 'Jul', expenses: 3100, income: 3600 },
    { month: 'Aug', expenses: 2750, income: 3400 }
  ];

  const categoryBreakdownData = [
    { name: 'Food & Dining', value: 1200, percentage: 35 },
    { name: 'Transportation', value: 800, percentage: 23 },
    { name: 'Shopping', value: 600, percentage: 17 },
    { name: 'Entertainment', value: 400, percentage: 12 },
    { name: 'Bills & Utilities', value: 300, percentage: 9 },
    { name: 'Healthcare', value: 150, percentage: 4 }
  ];

  const incomeVsExpensesData = [
    { month: 'Jan', income: 3200, expenses: 2400 },
    { month: 'Feb', income: 3200, expenses: 2100 },
    { month: 'Mar', income: 3400, expenses: 2800 },
    { month: 'Apr', income: 3100, expenses: 2300 },
    { month: 'May', income: 3300, expenses: 2600 },
    { month: 'Jun', income: 3500, expenses: 2900 }
  ];

  const summaryStats = [
    {
      type: 'income',
      label: 'Total Income',
      value: '$3,400',
      change: 8.2,
      subtitle: 'This month'
    },
    {
      type: 'expenses',
      label: 'Total Expenses',
      value: '$2,750',
      change: -5.1,
      subtitle: 'This month'
    },
    {
      type: 'balance',
      label: 'Net Balance',
      value: '$650',
      change: 12.3,
      subtitle: 'This month'
    },
    {
      type: 'transactions',
      label: 'Transactions',
      value: '127',
      change: 3.4,
      subtitle: 'This month'
    }
  ];

  const keyInsights = [
    {
      type: 'warning',
      title: 'High Spending Alert',
      description: 'Your food expenses increased by 25% compared to last month. Consider reviewing your dining habits.',
      value: '$1,200'
    },
    {
      type: 'success',
      title: 'Savings Goal Progress',
      description: 'You\'re on track to meet your monthly savings goal. Great job maintaining your budget!',
      value: '78% Complete'
    },
    {
      type: 'info',
      title: 'Top Spending Category',
      description: 'Food & Dining represents 35% of your total expenses this month.',
      value: 'Food & Dining'
    },
    {
      type: 'trend',
      title: 'Income Growth',
      description: 'Your income has grown consistently over the past 3 months with an average increase of 6%.',
      value: '+6% Average'
    }
  ];

  const categoryAnalysis = [
    {
      name: 'Food & Dining',
      icon: 'Utensils',
      color: 'bg-primary/10',
      spent: 1200,
      budget: 1000,
      change: 25,
      transactionCount: 45
    },
    {
      name: 'Transportation',
      icon: 'Car',
      color: 'bg-accent/10',
      spent: 800,
      budget: 900,
      change: -5,
      transactionCount: 28
    },
    {
      name: 'Shopping',
      icon: 'ShoppingBag',
      color: 'bg-warning/10',
      spent: 600,
      budget: 700,
      change: 12,
      transactionCount: 22
    },
    {
      name: 'Entertainment',
      icon: 'Film',
      color: 'bg-secondary/10',
      spent: 400,
      budget: 500,
      change: -8,
      transactionCount: 15
    }
  ];

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [selectedRange, activeTab]);

  const handleRangeChange = (range) => {
    setSelectedRange(range);
    setIsLoading(true);
  };

  const handleCustomDateChange = (field, value) => {
    if (field === 'start') {
      setCustomStartDate(value);
    } else {
      setCustomEndDate(value);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setIsLoading(true);
  };

  const handleExport = (format, type) => {
    // Mock export functionality
    console.log(`Exporting ${type} report as ${format}`);
    // In a real app, this would trigger the actual export
  };

  const renderTabContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <span className="text-muted-foreground">Loading report data...</span>
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <SummaryStatsCards stats={summaryStats} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SpendingTrendsChart data={spendingTrendsData} />
              <CategoryBreakdownChart data={categoryBreakdownData} />
            </div>
            <IncomeVsExpensesChart data={incomeVsExpensesData} />
            <KeyInsightsPanel insights={keyInsights} />
          </div>
        );
      
      case 'spending':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center space-x-3 mb-2">
                  <Icon name="TrendingDown" size={20} className="text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">Total Spending</h3>
                </div>
                <p className="text-3xl font-bold text-foreground">$2,750</p>
                <p className="text-sm text-muted-foreground">This month</p>
              </div>
              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center space-x-3 mb-2">
                  <Icon name="Calendar" size={20} className="text-accent" />
                  <h3 className="text-lg font-semibold text-foreground">Daily Average</h3>
                </div>
                <p className="text-3xl font-bold text-foreground">$89</p>
                <p className="text-sm text-muted-foreground">Per day</p>
              </div>
              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center space-x-3 mb-2">
                  <Icon name="Receipt" size={20} className="text-secondary" />
                  <h3 className="text-lg font-semibold text-foreground">Transactions</h3>
                </div>
                <p className="text-3xl font-bold text-foreground">127</p>
                <p className="text-sm text-muted-foreground">This month</p>
              </div>
            </div>
            <CategoryBreakdownChart data={categoryBreakdownData} />
            <CategoryAnalysisSection categories={categoryAnalysis} />
          </div>
        );
      
      case 'income':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center space-x-3 mb-2">
                  <Icon name="TrendingUp" size={20} className="text-accent" />
                  <h3 className="text-lg font-semibold text-foreground">Total Income</h3>
                </div>
                <p className="text-3xl font-bold text-foreground">$3,400</p>
                <p className="text-sm text-accent">+8.2% from last month</p>
              </div>
              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center space-x-3 mb-2">
                  <Icon name="Wallet" size={20} className="text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">Net Savings</h3>
                </div>
                <p className="text-3xl font-bold text-foreground">$650</p>
                <p className="text-sm text-accent">19% of income</p>
              </div>
            </div>
            <SpendingTrendsChart data={spendingTrendsData} />
          </div>
        );
      
      case 'categories':
        return (
          <div className="space-y-6">
            <CategoryBreakdownChart data={categoryBreakdownData} />
            <CategoryAnalysisSection categories={categoryAnalysis} />
          </div>
        );
      
      case 'trends':
        return (
          <div className="space-y-6">
            <SpendingTrendsChart data={spendingTrendsData} />
            <IncomeVsExpensesChart data={incomeVsExpensesData} />
            <KeyInsightsPanel insights={keyInsights} />
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Reports - Daily Expense Tracker</title>
        <meta name="description" content="Comprehensive financial analytics and reporting for your daily expenses" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <PrimaryTabNavigation />
        
        <main className="pt-28 lg:pt-32 pb-20 lg:pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Page Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                  Financial Reports
                </h1>
                <p className="text-muted-foreground">
                  Comprehensive analytics and insights for your financial data
                </p>
              </div>
              <div className="mt-4 lg:mt-0">
                <ExportOptions onExport={handleExport} />
              </div>
            </div>

            {/* Date Range Selector */}
            <DateRangeSelector
              selectedRange={selectedRange}
              onRangeChange={handleRangeChange}
              customStartDate={customStartDate}
              customEndDate={customEndDate}
              onCustomDateChange={handleCustomDateChange}
            />

            {/* Report Type Tabs */}
            <ReportTypeTabs
              activeTab={activeTab}
              onTabChange={handleTabChange}
            />

            {/* Report Content */}
            <div className="space-y-6">
              {renderTabContent()}
            </div>
          </div>
        </main>

        <TransactionFlowManager />
      </div>
    </>
  );
};

export default Reports;