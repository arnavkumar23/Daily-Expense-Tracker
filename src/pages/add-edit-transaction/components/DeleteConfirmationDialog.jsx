import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeleteConfirmationDialog = ({ isOpen, onClose, onConfirm, transaction, isLoading = false }) => {
  if (!isOpen) return null;

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="fixed inset-0 z-200 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Dialog */}
      <div className="relative bg-card rounded-lg border border-border shadow-elevated max-w-md w-full">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center space-x-3 mb-4">
            <div className="flex items-center justify-center w-12 h-12 bg-error/10 rounded-lg">
              <Icon name="Trash2" size={24} className="text-error" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Delete Transaction</h2>
              <p className="text-sm text-muted-foreground">This action cannot be undone</p>
            </div>
          </div>

          {/* Transaction Details */}
          {transaction && (
            <div className="bg-muted/50 rounded-lg p-4 mb-6 border border-border">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Amount</span>
                  <span className={`font-semibold ${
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
                  <div className="flex items-start justify-between">
                    <span className="text-sm text-muted-foreground">Description</span>
                    <span className="text-sm font-medium text-foreground text-right max-w-48">
                      {transaction?.description}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Warning Message */}
          <div className="bg-error/10 border border-error/20 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <Icon name="AlertTriangle" size={16} className="text-error mt-0.5" />
              <div>
                <h4 className="font-medium text-error text-sm mb-1">
                  Permanent Deletion
                </h4>
                <p className="text-sm text-error/80">
                  This transaction will be permanently removed from your records. 
                  This will also affect your reports and analytics.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button
              variant="outline"
              size="default"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              size="default"
              onClick={onConfirm}
              loading={isLoading}
              iconName="Trash2"
              iconPosition="left"
              iconSize={16}
              className="flex-1"
            >
              Delete Transaction
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationDialog;