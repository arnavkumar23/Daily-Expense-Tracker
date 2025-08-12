import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import PrimaryTabNavigation from '../../components/ui/PrimaryTabNavigation';
import TransactionFlowManager from '../../components/ui/TransactionFlowManager';
import SummaryCard from './components/SummaryCard';
import RecentTransactionItem from './components/RecentTransactionItem';
import SpendingChart from './components/SpendingChart';
import CategoryBreakdown from './components/CategoryBreakdown';
import QuickActions from './components/QuickActions';
import BudgetProgress from './components/BudgetProgress';

import Button from '../../components/ui/Button';

const Dashboard = () => {
  const navigate = useNavigate();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());

  // Mock data for dashboard
  const summaryData = {
    monthlyIncome: 5420,
    monthlyExpenses: 3280,
    netBalance: 2140,
    totalBalance: 12450
  };

  const recentTransactions = [
    {
      id: 1,
      description: "Grocery Shopping",
      amount: 85.50,
      type: "expense",
      category: "Food",
      date: new Date(2025, 7, 11, 14, 30)
    },
    {
      id: 2,
      description: "Salary Deposit",
      amount: 2500,
      type: "income",
      category: "Salary",
      date: new Date(2025, 7, 10, 9, 0)
    },
    {
      id: 3,
      description: "Gas Station",
      amount: 45.20,
      type: "expense",
      category: "Travel",
      date: new Date(2025, 7, 10, 16, 45)
    },
    {
      id: 4,
      description: "Netflix Subscription",
      amount: 15.99,
      type: "expense",
      category: "Entertainment",
      date: new Date(2025, 7, 9, 12, 0)
    },
    {
      id: 5,
      description: "Freelance Project",
      amount: 800,
      type: "income",
      category: "Freelance",
      date: new Date(2025, 7, 8, 10, 30)
    },
    {
      id: 6,
      description: "Coffee Shop",
      amount: 12.50,
      type: "expense",
      category: "Food",
      date: new Date(2025, 7, 8, 8, 15)
    }
  ];

  const monthlyTrendData = [
    { month: 'Jun', income: 4800, expenses: 3200 },
    { month: 'Jul', income: 5200, expenses: 3100 },
    { month: 'Aug', income: 5420, expenses: 3280 },
    { month: 'Sep', income: 5000, expenses: 2900 },
    { month: 'Oct', income: 5300, expenses: 3400 },
    { month: 'Nov', income: 4900, expenses: 3000 }
  ];

  const categoryData = [
    { name: 'Food', value: 850, percentage: 26 },
    { name: 'Travel', value: 620, percentage: 19 },
    { name: 'Shopping', value: 480, percentage: 15 },
    { name: 'Entertainment', value: 320, percentage: 10 },
    { name: 'Bills', value: 580, percentage: 18 },
    { name: 'Healthcare', value: 230, percentage: 7 },
    { name: 'Other', value: 200, percentage: 6 }
  ];

  const budgetData = [
    { category: 'Food', spent: 850, limit: 1000 },
    { category: 'Travel', spent: 620, limit: 800 },
    { category: 'Entertainment', spent: 320, limit: 400 },
    { category: 'Shopping', spent: 480, limit: 500 }
  ];

  // Check authentication
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      navigate('/login-screen');
    }
  }, [navigate]);

  // Update current date every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })?.format(date);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PrimaryTabNavigation />
      <main className="pt-28 lg:pt-24 pb-20 lg:pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Section */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-foreground">Welcome back!</h1>
                <p className="text-sm text-muted-foreground mt-1">
                  {formatDate(currentDate)}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRefresh}
                iconName="RefreshCw"
                iconSize={16}
                loading={isRefreshing}
                className="lg:hidden"
              >
                Refresh
              </Button>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <SummaryCard
              title="Monthly Income"
              amount={summaryData?.monthlyIncome}
              icon="TrendingUp"
              trend="up"
              trendValue="8.2"
              color="success"
            />
            <SummaryCard
              title="Monthly Expenses"
              amount={summaryData?.monthlyExpenses}
              icon="TrendingDown"
              trend="down"
              trendValue="3.1"
              color="error"
            />
            <SummaryCard
              title="Net Balance"
              amount={summaryData?.netBalance}
              icon="DollarSign"
              trend="up"
              trendValue="12.5"
              color="primary"
            />
            <SummaryCard
              title="Total Balance"
              amount={summaryData?.totalBalance}
              icon="Wallet"
              trend="up"
              trendValue="5.7"
              color="accent"
            />
          </div>

          {/* Quick Actions - Mobile Only */}
          <div className="lg:hidden mb-6">
            <QuickActions />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Charts */}
            <div className="lg:col-span-2 space-y-6">
              {/* Monthly Trend Chart */}
              <SpendingChart data={monthlyTrendData} />
              
              {/* Category Breakdown */}
              <CategoryBreakdown data={categoryData} />
            </div>

            {/* Right Column - Recent Transactions & Budget */}
            <div className="space-y-6">
              {/* Quick Actions - Desktop Only */}
              <div className="hidden lg:block">
                <QuickActions />
              </div>

              {/* Recent Transactions */}
              <div className="bg-card rounded-lg border border-border shadow-soft">
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <h3 className="text-lg font-semibold text-foreground">Recent Transactions</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate('/transaction-history')}
                    iconName="ArrowRight"
                    iconSize={16}
                    iconPosition="right"
                  >
                    View All
                  </Button>
                </div>
                <div className="divide-y divide-border">
                  {recentTransactions?.slice(0, 6)?.map((transaction) => (
                    <RecentTransactionItem
                      key={transaction?.id}
                      transaction={transaction}
                    />
                  ))}
                </div>
              </div>

              {/* Budget Progress */}
              <BudgetProgress budgets={budgetData} />
            </div>
          </div>

          {/* Additional Actions */}
          <div className="mt-8 text-center">
            <div className="flex items-center justify-center space-x-4">
              <Button
                variant="outline"
                onClick={() => navigate('/reports')}
                iconName="BarChart3"
                iconPosition="left"
                iconSize={16}
              >
                View Reports
              </Button>
              <Button
                variant="outline"
                onClick={handleRefresh}
                iconName="RefreshCw"
                iconPosition="left"
                iconSize={16}
                loading={isRefreshing}
                className="hidden lg:inline-flex"
              >
                Refresh Data
              </Button>
            </div>
          </div>
        </div>
      </main>
      <TransactionFlowManager />
    </div>
  );
};

export default Dashboard;