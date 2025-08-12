import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import PrimaryTabNavigation from '../../components/ui/PrimaryTabNavigation';
import TransactionFlowManager from '../../components/ui/TransactionFlowManager';
import TransactionCard from './components/TransactionCard';
import TransactionTable from './components/TransactionTable';
import FilterPanel from './components/FilterPanel';
import SearchBar from './components/SearchBar';
import MonthlyGroupHeader from './components/MonthlyGroupHeader';
import BulkActionsBar from './components/BulkActionsBar';
import ExportModal from './components/ExportModal';
import DeleteConfirmationModal from './components/DeleteConfirmationModal';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const TransactionHistory = () => {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTransactions, setSelectedTransactions] = useState([]);
  const [collapsedMonths, setCollapsedMonths] = useState(new Set());
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [filters, setFilters] = useState({
    dateFrom: '',
    dateTo: '',
    categories: [],
    type: 'all',
    amountMin: '',
    amountMax: ''
  });

  // Mock transaction data
  const mockTransactions = [
    {
      id: 1,
      date: '2025-01-12',
      description: 'Grocery Shopping',
      category: 'Food',
      amount: 85.50,
      type: 'expense',
      notes: 'Weekly groceries from Whole Foods'
    },
    {
      id: 2,
      date: '2025-01-11',
      description: 'Freelance Payment',
      category: 'Freelance',
      amount: 1200.00,
      type: 'income',
      notes: 'Web development project completion'
    },
    {
      id: 3,
      date: '2025-01-10',
      description: 'Gas Station',
      category: 'Travel',
      amount: 45.20,
      type: 'expense',
      notes: 'Shell gas station on Highway 101'
    },
    {
      id: 4,
      date: '2025-01-09',
      description: 'Netflix Subscription',
      category: 'Entertainment',
      amount: 15.99,
      type: 'expense',
      notes: 'Monthly streaming subscription'
    },
    {
      id: 5,
      date: '2025-01-08',
      description: 'Salary Deposit',
      category: 'Salary',
      amount: 3500.00,
      type: 'income',
      notes: 'Monthly salary from TechCorp Inc.'
    },
    {
      id: 6,
      date: '2025-01-07',
      description: 'Coffee Shop',
      category: 'Food',
      amount: 12.75,
      type: 'expense',
      notes: 'Morning coffee and pastry'
    },
    {
      id: 7,
      date: '2025-01-06',
      description: 'Online Course',
      category: 'Education',
      amount: 99.00,
      type: 'expense',
      notes: 'React Advanced Patterns course'
    },
    {
      id: 8,
      date: '2025-01-05',
      description: 'Uber Ride',
      category: 'Travel',
      amount: 18.50,
      type: 'expense',
      notes: 'Airport to downtown'
    },
    {
      id: 9,
      date: '2024-12-30',
      description: 'Year-end Bonus',
      category: 'Salary',
      amount: 2000.00,
      type: 'income',
      notes: 'Performance bonus for 2024'
    },
    {
      id: 10,
      date: '2024-12-28',
      description: 'Holiday Shopping',
      category: 'Shopping',
      amount: 250.00,
      type: 'expense',
      notes: 'Christmas gifts for family'
    },
    {
      id: 11,
      date: '2024-12-25',
      description: 'Restaurant Dinner',
      category: 'Food',
      amount: 120.00,
      type: 'expense',
      notes: 'Christmas dinner at The Steakhouse'
    },
    {
      id: 12,
      date: '2024-12-20',
      description: 'Investment Dividend',
      category: 'Investment',
      amount: 150.00,
      type: 'income',
      notes: 'Quarterly dividend from stock portfolio'
    }
  ];

  const [transactions, setTransactions] = useState(mockTransactions);

  // Handle responsive breakpoint
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Filter and search transactions
  const filteredTransactions = useMemo(() => {
    let filtered = transactions;

    // Search filter
    if (searchTerm) {
      filtered = filtered?.filter(transaction =>
        transaction?.description?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        transaction?.category?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        transaction?.amount?.toString()?.includes(searchTerm)
      );
    }

    // Date range filter
    if (filters?.dateFrom) {
      filtered = filtered?.filter(transaction => transaction?.date >= filters?.dateFrom);
    }
    if (filters?.dateTo) {
      filtered = filtered?.filter(transaction => transaction?.date <= filters?.dateTo);
    }

    // Category filter
    if (filters?.categories?.length > 0) {
      filtered = filtered?.filter(transaction => 
        filters?.categories?.includes(transaction?.category)
      );
    }

    // Type filter
    if (filters?.type !== 'all') {
      filtered = filtered?.filter(transaction => transaction?.type === filters?.type);
    }

    // Amount range filter
    if (filters?.amountMin) {
      filtered = filtered?.filter(transaction => 
        Math.abs(transaction?.amount) >= parseFloat(filters?.amountMin)
      );
    }
    if (filters?.amountMax) {
      filtered = filtered?.filter(transaction => 
        Math.abs(transaction?.amount) <= parseFloat(filters?.amountMax)
      );
    }

    return filtered;
  }, [transactions, searchTerm, filters]);

  // Sort transactions
  const sortedTransactions = useMemo(() => {
    const sorted = [...filteredTransactions]?.sort((a, b) => {
      let aValue = a?.[sortConfig?.key];
      let bValue = b?.[sortConfig?.key];

      if (sortConfig?.key === 'amount') {
        aValue = Math.abs(aValue);
        bValue = Math.abs(bValue);
      }

      if (sortConfig?.key === 'date') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      if (aValue < bValue) {
        return sortConfig?.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig?.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    return sorted;
  }, [filteredTransactions, sortConfig]);

  // Group transactions by month
  const groupedTransactions = useMemo(() => {
    const groups = {};
    
    sortedTransactions?.forEach(transaction => {
      const date = new Date(transaction.date);
      const key = `${date?.getFullYear()}-${date?.getMonth() + 1}`;
      
      if (!groups?.[key]) {
        groups[key] = {
          year: date?.getFullYear(),
          month: date?.getMonth() + 1,
          transactions: [],
          totalIncome: 0,
          totalExpenses: 0
        };
      }
      
      groups?.[key]?.transactions?.push(transaction);
      
      if (transaction?.type === 'income') {
        groups[key].totalIncome += transaction?.amount;
      } else {
        groups[key].totalExpenses += transaction?.amount;
      }
    });

    return Object.values(groups)?.sort((a, b) => {
      const dateA = new Date(a.year, a.month - 1);
      const dateB = new Date(b.year, b.month - 1);
      return dateB - dateA;
    });
  }, [sortedTransactions]);

  // Check if filters are active
  const hasActiveFilters = useMemo(() => {
    return filters?.dateFrom || filters?.dateTo || filters?.categories?.length > 0 || 
           filters?.type !== 'all' || filters?.amountMin || filters?.amountMax;
  }, [filters]);

  // Handle search
  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  // Handle sorting
  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev?.key === key && prev?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  // Handle transaction selection
  const handleSelectTransaction = (transactionId, isSelected) => {
    setSelectedTransactions(prev => 
      isSelected 
        ? [...prev, transactionId]
        : prev?.filter(id => id !== transactionId)
    );
  };

  const handleSelectAll = (isSelected) => {
    setSelectedTransactions(isSelected ? sortedTransactions?.map(t => t?.id) : []);
  };

  // Handle month collapse/expand
  const handleMonthToggle = (monthKey) => {
    setCollapsedMonths(prev => {
      const newSet = new Set(prev);
      if (newSet?.has(monthKey)) {
        newSet?.delete(monthKey);
      } else {
        newSet?.add(monthKey);
      }
      return newSet;
    });
  };

  // Handle transaction actions
  const handleEditTransaction = (transaction) => {
    navigate('/add-edit-transaction', { state: { transaction } });
  };

  const handleDeleteTransaction = (transactionId) => {
    const transaction = transactions?.find(t => t?.id === transactionId);
    setDeleteTarget({ type: 'single', id: transactionId, description: transaction?.description });
    setIsDeleteModalOpen(true);
  };

  const handleBulkDelete = () => {
    setDeleteTarget({ type: 'bulk', ids: selectedTransactions });
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (deleteTarget?.type === 'single') {
      setTransactions(prev => prev?.filter(t => t?.id !== deleteTarget?.id));
    } else if (deleteTarget?.type === 'bulk') {
      setTransactions(prev => prev?.filter(t => !deleteTarget?.ids?.includes(t?.id)));
      setSelectedTransactions([]);
    }
    setIsDeleteModalOpen(false);
    setDeleteTarget(null);
  };

  // Handle export
  const handleExport = (config) => {
    console.log('Exporting transactions with config:', config);
    // Mock export functionality
    const filename = `transactions_${new Date()?.toISOString()?.split('T')?.[0]}.${config?.format}`;
    alert(`Export started: ${filename}`);
  };

  // Handle bulk category change
  const handleBulkCategoryChange = () => {
    // Mock bulk category change
    alert('Bulk category change functionality would be implemented here');
  };

  // Clear filters
  const handleClearFilters = () => {
    setFilters({
      dateFrom: '',
      dateTo: '',
      categories: [],
      type: 'all',
      amountMin: '',
      amountMax: ''
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PrimaryTabNavigation />
      <main className="pt-28 lg:pt-24 pb-20 lg:pb-6">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground mb-2">Transaction History</h1>
            <p className="text-muted-foreground">
              View and manage all your financial transactions
            </p>
          </div>

          <div className="flex gap-6">
            {/* Main Content */}
            <div className="flex-1">
              {/* Search and Filter Bar */}
              <SearchBar
                onSearch={handleSearch}
                onFilterToggle={() => setIsFilterOpen(true)}
                hasActiveFilters={hasActiveFilters}
              />

              {/* Results Summary */}
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">
                  Showing {sortedTransactions?.length} of {transactions?.length} transactions
                </p>
                
                {!isMobile && (
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsExportModalOpen(true)}
                      iconName="Download"
                      iconSize={16}
                      disabled={sortedTransactions?.length === 0}
                    >
                      Export
                    </Button>
                  </div>
                )}
              </div>

              {/* Transaction List */}
              {sortedTransactions?.length === 0 ? (
                <div className="text-center py-12">
                  <Icon name="Receipt" size={48} className="mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No transactions found</h3>
                  <p className="text-muted-foreground mb-4">
                    {searchTerm || hasActiveFilters 
                      ? 'Try adjusting your search or filters' :'Start by adding your first transaction'
                    }
                  </p>
                  <Button
                    variant="default"
                    onClick={() => navigate('/add-edit-transaction')}
                    iconName="Plus"
                    iconPosition="left"
                    iconSize={16}
                  >
                    Add Transaction
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {isMobile ? (
                    // Mobile Card View with Monthly Grouping
                    (groupedTransactions?.map(group => {
                      const monthKey = `${group?.year}-${group?.month}`;
                      const isCollapsed = collapsedMonths?.has(monthKey);
                      
                      return (
                        <div key={monthKey}>
                          <MonthlyGroupHeader
                            month={group?.month}
                            year={group?.year}
                            totalIncome={group?.totalIncome}
                            totalExpenses={group?.totalExpenses}
                            transactionCount={group?.transactions?.length}
                            isCollapsed={isCollapsed}
                            onToggle={() => handleMonthToggle(monthKey)}
                          />
                          {!isCollapsed && (
                            <div className="space-y-3 px-4 py-4">
                              {group?.transactions?.map(transaction => (
                                <TransactionCard
                                  key={transaction?.id}
                                  transaction={transaction}
                                  onEdit={handleEditTransaction}
                                  onDelete={handleDeleteTransaction}
                                  isSelected={selectedTransactions?.includes(transaction?.id)}
                                  onSelect={handleSelectTransaction}
                                  showCheckbox={selectedTransactions?.length > 0}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    }))
                  ) : (
                    // Desktop Table View
                    (<TransactionTable
                      transactions={sortedTransactions}
                      onEdit={handleEditTransaction}
                      onDelete={handleDeleteTransaction}
                      selectedTransactions={selectedTransactions}
                      onSelectTransaction={handleSelectTransaction}
                      onSelectAll={handleSelectAll}
                      sortConfig={sortConfig}
                      onSort={handleSort}
                    />)
                  )}
                </div>
              )}
            </div>

            {/* Desktop Filter Sidebar */}
            {!isMobile && (
              <div className="w-80">
                <FilterPanel
                  isOpen={true}
                  onClose={() => {}}
                  filters={filters}
                  onFiltersChange={setFilters}
                  onClearFilters={handleClearFilters}
                  onApplyFilters={() => {}}
                />
              </div>
            )}
          </div>
        </div>
      </main>
      {/* Mobile Filter Panel */}
      {isMobile && (
        <FilterPanel
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
          filters={filters}
          onFiltersChange={setFilters}
          onClearFilters={handleClearFilters}
          onApplyFilters={() => setIsFilterOpen(false)}
        />
      )}
      {/* Bulk Actions Bar */}
      <BulkActionsBar
        selectedCount={selectedTransactions?.length}
        onClearSelection={() => setSelectedTransactions([])}
        onBulkDelete={handleBulkDelete}
        onBulkCategoryChange={handleBulkCategoryChange}
        onExport={() => setIsExportModalOpen(true)}
      />
      {/* Export Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        onExport={handleExport}
        selectedCount={selectedTransactions?.length}
      />
      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        transactionCount={deleteTarget?.type === 'bulk' ? deleteTarget?.ids?.length : 1}
        transactionDescription={deleteTarget?.description}
      />
      <TransactionFlowManager />
    </div>
  );
};

export default TransactionHistory;