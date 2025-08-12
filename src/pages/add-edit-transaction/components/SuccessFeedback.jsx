import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SuccessFeedback = ({ 
  isVisible, 
  onClose, 
  transaction, 
  isEditing = false, 
  onAddAnother 
}) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (isVisible) {
      // Auto-hide after 5 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleViewTransactions = () => {
    navigate('/transaction-history');
  };

  const handleViewDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <div className="fixed inset-0 z-200 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Success Card */}
      <div className="relative bg-card rounded-lg border border-border shadow-elevated max-w-md w-full animate-in slide-in-from-bottom-4 duration-300">
        <div className="p-6 text-center">
          {/* Success Icon */}
          <div className="flex items-center justify-center w-16 h-16 bg-success/10 rounded-full mx-auto mb-4">
            <div className="flex items-center justify-center w-12 h-12 bg-success rounded-full">
              <Icon name="Check" size={24} color="white" />
            </div>
          </div>

          {/* Success Message */}
          <h2 className="text-xl font-semibold text-foreground mb-2">
            {isEditing ? 'Transaction Updated!' : 'Transaction Added!'}
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            {isEditing 
              ? 'Your transaction has been successfully updated.' :'Your transaction has been successfully recorded.'
            }
          </p>

          {/* Transaction Summary */}
          {transaction && (
            <div className="bg-muted/50 rounded-lg p-4 mb-6 text-left border border-border">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Amount</span>
                  <span className={`font-semibold text-lg ${
                    transaction?.type === 'income' ? 'text-success' : 'text-error'
                  }`}>
                    {transaction?.type === 'income' ? '+' : '-'}{formatAmount(Math.abs(transaction?.amount))}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Category</span>
                  <span className="text-sm font-medium text-foreground capitalize">
                    {transaction?.category?.replace('_', ' ')}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Date</span>
                  <span className="text-sm font-medium text-foreground">
                    {formatDate(transaction?.date)}
                  </span>
                </div>
                {transaction?.description && (
                  <div className="pt-2 border-t border-border">
                    <p className="text-sm text-muted-foreground">
                      "{transaction?.description}"
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            {!isEditing && (
              <Button
                variant="default"
                size="default"
                onClick={onAddAnother}
                iconName="Plus"
                iconPosition="left"
                iconSize={16}
                fullWidth
              >
                Add Another Transaction
              </Button>
            )}
            
            <div className="flex space-x-3">
              <Button
                variant="outline"
                size="default"
                onClick={handleViewTransactions}
                iconName="Receipt"
                iconPosition="left"
                iconSize={16}
                className="flex-1"
              >
                View History
              </Button>
              <Button
                variant="outline"
                size="default"
                onClick={handleViewDashboard}
                iconName="LayoutDashboard"
                iconPosition="left"
                iconSize={16}
                className="flex-1"
              >
                Dashboard
              </Button>
            </div>
          </div>

          {/* Auto-close indicator */}
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground flex items-center justify-center">
              <Icon name="Clock" size={12} className="mr-1" />
              This will close automatically in a few seconds
            </p>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-muted-foreground hover:text-foreground transition-smooth"
        >
          <Icon name="X" size={20} />
        </button>
      </div>
    </div>
  );
};

export default SuccessFeedback;