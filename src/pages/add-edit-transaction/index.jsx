import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import PrimaryTabNavigation from '../../components/ui/PrimaryTabNavigation';
import TransactionFlowManager from '../../components/ui/TransactionFlowManager';

import Button from '../../components/ui/Button';
import TransactionForm from './components/TransactionForm';
import QuickTemplates from './components/QuickTemplates';
import BulkEntryToggle from './components/BulkEntryToggle';
import DeleteConfirmationDialog from './components/DeleteConfirmationDialog';
import SuccessFeedback from './components/SuccessFeedback';

const AddEditTransactionPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Check if we're in edit mode
  const editTransaction = location?.state?.transaction;
  const isEditing = !!editTransaction;
  
  // State management
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [bulkTransactions, setBulkTransactions] = useState([]);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showSuccessFeedback, setShowSuccessFeedback] = useState(false);
  const [lastTransaction, setLastTransaction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formKey, setFormKey] = useState(0); // For resetting form

  // Check authentication
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      navigate('/login-screen');
    }
  }, [navigate]);

  // Handle template selection
  const handleTemplateSelect = (templateData) => {
    // Force form re-render with new data
    setFormKey(prev => prev + 1);
    
    // Scroll to form on mobile
    if (window.innerWidth < 768) {
      setTimeout(() => {
        document.getElementById('transaction-form')?.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    }
  };

  // Handle form submission
  const handleFormSubmit = async (transactionData) => {
    setIsLoading(true);
    
    try {
      if (isBulkMode && !isEditing) {
        // Add to bulk transactions
        setBulkTransactions(prev => [...prev, transactionData]);
        setFormKey(prev => prev + 1); // Reset form
      } else {
        // Save single transaction
        await saveTransaction(transactionData);
        setLastTransaction(transactionData);
        setShowSuccessFeedback(true);
        
        if (!isEditing) {
          setFormKey(prev => prev + 1); // Reset form for new transaction
        }
      }
    } catch (error) {
      console.error('Error saving transaction:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Save transaction to localStorage
  const saveTransaction = async (transactionData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const existingTransactions = JSON.parse(localStorage.getItem('transactions') || '[]');
        
        if (isEditing) {
          // Update existing transaction
          const updatedTransactions = existingTransactions.map(t => 
            t.id === transactionData.id ? transactionData : t
          );
          localStorage.setItem('transactions', JSON.stringify(updatedTransactions));
        } else {
          // Add new transaction
          existingTransactions.push(transactionData);
          localStorage.setItem('transactions', JSON.stringify(existingTransactions));
        }
        
        resolve();
      }, 500); // Simulate API delay
    });
  };

  // Handle bulk save
  const handleBulkSave = async () => {
    if (bulkTransactions?.length === 0) return;
    
    setIsLoading(true);
    
    try {
      const existingTransactions = JSON.parse(localStorage.getItem('transactions') || '[]');
      const allTransactions = [...existingTransactions, ...bulkTransactions];
      localStorage.setItem('transactions', JSON.stringify(allTransactions));
      
      setLastTransaction({ 
        amount: bulkTransactions?.reduce((sum, t) => sum + t?.amount, 0),
        count: bulkTransactions?.length 
      });
      setBulkTransactions([]);
      setIsBulkMode(false);
      setShowSuccessFeedback(true);
      setFormKey(prev => prev + 1);
    } catch (error) {
      console.error('Error saving bulk transactions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle delete transaction
  const handleDeleteTransaction = async () => {
    if (!editTransaction) return;
    
    setIsLoading(true);
    
    try {
      const existingTransactions = JSON.parse(localStorage.getItem('transactions') || '[]');
      const filteredTransactions = existingTransactions?.filter(t => t?.id !== editTransaction?.id);
      localStorage.setItem('transactions', JSON.stringify(filteredTransactions));
      
      setShowDeleteDialog(false);
      navigate('/transaction-history', { 
        state: { message: 'Transaction deleted successfully' }
      });
    } catch (error) {
      console.error('Error deleting transaction:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle add another transaction
  const handleAddAnother = () => {
    setShowSuccessFeedback(false);
    setFormKey(prev => prev + 1);
    
    // Scroll to top on mobile
    if (window.innerWidth < 768) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PrimaryTabNavigation />
      <main className="pt-28 lg:pt-32 pb-20 lg:pb-8">
        <div className="max-w-2xl mx-auto px-4 lg:px-6">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(-1)}
                iconName="ArrowLeft"
                iconSize={20}
                className="lg:hidden"
              />
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {isEditing ? 'Edit Transaction' : 'Add Transaction'}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {isEditing 
                    ? 'Update your transaction details' :'Record your income or expense'
                  }
                </p>
              </div>
            </div>
            
            {/* Delete Button (Edit Mode Only) */}
            {isEditing && (
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setShowDeleteDialog(true)}
                iconName="Trash2"
                iconSize={16}
              >
                Delete
              </Button>
            )}
          </div>

          <div className="space-y-8">
            {/* Quick Templates (New Transaction Only) */}
            {!isEditing && (
              <div className="bg-card rounded-lg border border-border p-6 shadow-soft">
                <QuickTemplates onTemplateSelect={handleTemplateSelect} />
              </div>
            )}

            {/* Bulk Entry Toggle (New Transaction Only) */}
            {!isEditing && (
              <BulkEntryToggle
                onBulkModeChange={setIsBulkMode}
                bulkTransactions={bulkTransactions}
                onBulkTransactionsChange={setBulkTransactions}
              />
            )}

            {/* Transaction Form */}
            <div id="transaction-form" className="bg-card rounded-lg border border-border p-6 shadow-soft">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-foreground">
                  {isBulkMode ? 'Add to Batch' : isEditing ? 'Transaction Details' : 'Transaction Details'}
                </h2>
                {isBulkMode && (
                  <span className="text-sm text-muted-foreground">
                    {bulkTransactions?.length} in batch
                  </span>
                )}
              </div>
              
              <TransactionForm
                key={formKey}
                onSubmit={handleFormSubmit}
                initialData={editTransaction}
                isEditing={isEditing}
              />
            </div>

            {/* Bulk Save Button */}
            {isBulkMode && bulkTransactions?.length > 0 && (
              <div className="bg-card rounded-lg border border-border p-6 shadow-soft">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-foreground">Ready to Save</h3>
                    <p className="text-sm text-muted-foreground">
                      {bulkTransactions?.length} transaction{bulkTransactions?.length !== 1 ? 's' : ''} ready to be saved
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Total Amount</p>
                    <p className="font-semibold text-foreground">
                      ${bulkTransactions?.reduce((sum, t) => sum + t?.amount, 0)?.toFixed(2)}
                    </p>
                  </div>
                </div>
                
                <Button
                  variant="default"
                  size="lg"
                  fullWidth
                  onClick={handleBulkSave}
                  loading={isLoading}
                  iconName="Save"
                  iconPosition="left"
                  iconSize={20}
                >
                  Save All Transactions
                </Button>
              </div>
            )}

            {/* Keyboard Shortcuts (Desktop Only) */}
            <div className="hidden lg:block bg-muted/50 rounded-lg p-4 border border-border">
              <h3 className="font-medium text-foreground mb-3">Keyboard Shortcuts</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Save Transaction</span>
                  <kbd className="px-2 py-1 bg-card border border-border rounded text-xs">Ctrl + S</kbd>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Toggle Type</span>
                  <kbd className="px-2 py-1 bg-card border border-border rounded text-xs">Ctrl + T</kbd>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Focus Amount</span>
                  <kbd className="px-2 py-1 bg-card border border-border rounded text-xs">Ctrl + A</kbd>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Go Back</span>
                  <kbd className="px-2 py-1 bg-card border border-border rounded text-xs">Esc</kbd>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Delete Confirmation Dialog */}
      <DeleteConfirmationDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDeleteTransaction}
        transaction={editTransaction}
        isLoading={isLoading}
      />
      {/* Success Feedback */}
      <SuccessFeedback
        isVisible={showSuccessFeedback}
        onClose={() => setShowSuccessFeedback(false)}
        transaction={lastTransaction}
        isEditing={isEditing}
        onAddAnother={handleAddAnother}
      />
      <TransactionFlowManager />
    </div>
  );
};

export default AddEditTransactionPage;