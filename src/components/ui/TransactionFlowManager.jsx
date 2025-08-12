import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const TransactionFlowManager = ({ className = '' }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const shouldShowFAB = ['/dashboard', '/transaction-history', '/reports']?.includes(location?.pathname);

  const handleAddTransaction = () => {
    // On mobile, open modal overlay
    if (window.innerWidth < 768) {
      setIsModalOpen(true);
    } else {
      // On desktop, navigate to full page
      navigate('/add-edit-transaction');
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleNavigateToTransaction = () => {
    navigate('/add-edit-transaction');
    setIsModalOpen(false);
  };

  if (!shouldShowFAB) {
    return null;
  }

  return (
    <>
      {/* Floating Action Button */}
      <div className={`fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-150 ${className}`}>
        <Button
          variant="default"
          size="lg"
          onClick={handleAddTransaction}
          iconName="Plus"
          iconSize={20}
          className="rounded-full w-14 h-14 shadow-elevated hover:shadow-lg transition-all duration-200 hover:scale-105"
          title="Add new transaction"
        />
      </div>

      {/* Mobile Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-200 lg:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleCloseModal}
          />
          
          {/* Modal Content */}
          <div className="absolute bottom-0 left-0 right-0 bg-card rounded-t-xl border-t border-border shadow-elevated">
            <div className="p-6">
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-foreground">Quick Actions</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCloseModal}
                  iconName="X"
                  iconSize={20}
                />
              </div>

              {/* Quick Action Options */}
              <div className="space-y-3">
                <button
                  onClick={handleNavigateToTransaction}
                  className="flex items-center w-full p-4 text-left bg-muted hover:bg-muted/80 rounded-lg transition-smooth"
                >
                  <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg mr-4">
                    <Icon name="Plus" size={20} color="white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Add Transaction</h3>
                    <p className="text-sm text-muted-foreground">Record a new expense or income</p>
                  </div>
                  <Icon name="ChevronRight" size={16} className="ml-auto text-muted-foreground" />
                </button>

                <button
                  onClick={() => {
                    navigate('/transaction-history');
                    setIsModalOpen(false);
                  }}
                  className="flex items-center w-full p-4 text-left bg-muted hover:bg-muted/80 rounded-lg transition-smooth"
                >
                  <div className="flex items-center justify-center w-10 h-10 bg-secondary rounded-lg mr-4">
                    <Icon name="Receipt" size={20} color="white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">View History</h3>
                    <p className="text-sm text-muted-foreground">Browse recent transactions</p>
                  </div>
                  <Icon name="ChevronRight" size={16} className="ml-auto text-muted-foreground" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TransactionFlowManager;