import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeleteConfirmationModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  transactionCount = 1,
  transactionDescription = '' 
}) => {
  const isMultiple = transactionCount > 1;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-200 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-card border border-border rounded-lg shadow-elevated w-full max-w-md">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="flex items-center justify-center w-12 h-12 bg-error/10 rounded-full">
              <Icon name="AlertTriangle" size={24} className="text-error" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Delete Transaction{isMultiple ? 's' : ''}
              </h2>
              <p className="text-sm text-muted-foreground">
                This action cannot be undone
              </p>
            </div>
          </div>
          
          <div className="mb-6">
            {isMultiple ? (
              <p className="text-sm text-foreground">
                Are you sure you want to delete {transactionCount} selected transactions? 
                This will permanently remove them from your records.
              </p>
            ) : (
              <p className="text-sm text-foreground">
                Are you sure you want to delete "{transactionDescription}"? 
                This will permanently remove it from your records.
              </p>
            )}
          </div>
          
          <div className="flex items-center justify-end space-x-3">
            <Button
              variant="outline"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={onConfirm}
              iconName="Trash2"
              iconPosition="left"
              iconSize={16}
            >
              Delete {isMultiple ? `${transactionCount} Transactions` : 'Transaction'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;