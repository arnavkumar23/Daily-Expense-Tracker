import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const BulkEntryToggle = ({ onBulkModeChange, bulkTransactions = [], onBulkTransactionsChange }) => {
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [showDuplicateWarning, setShowDuplicateWarning] = useState(false);

  const handleToggleBulkMode = () => {
    const newBulkMode = !isBulkMode;
    setIsBulkMode(newBulkMode);
    onBulkModeChange(newBulkMode);
    
    if (!newBulkMode) {
      // Clear bulk transactions when exiting bulk mode
      onBulkTransactionsChange([]);
      setShowDuplicateWarning(false);
    }
  };

  const checkForDuplicates = (transactions) => {
    const seen = new Set();
    const duplicates = [];
    
    transactions?.forEach((transaction, index) => {
      const key = `${transaction?.amount}-${transaction?.category}-${transaction?.date}`;
      if (seen?.has(key)) {
        duplicates?.push(index);
      } else {
        seen?.add(key);
      }
    });
    
    return duplicates;
  };

  const handleRemoveDuplicates = () => {
    const duplicateIndices = checkForDuplicates(bulkTransactions);
    const filteredTransactions = bulkTransactions?.filter((_, index) => 
      !duplicateIndices?.includes(index)
    );
    onBulkTransactionsChange(filteredTransactions);
    setShowDuplicateWarning(false);
  };

  const duplicateCount = checkForDuplicates(bulkTransactions)?.length;

  React.useEffect(() => {
    if (bulkTransactions?.length > 1 && duplicateCount > 0) {
      setShowDuplicateWarning(true);
    } else {
      setShowDuplicateWarning(false);
    }
  }, [bulkTransactions, duplicateCount]);

  return (
    <div className="space-y-4">
      {/* Bulk Mode Toggle */}
      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg border border-border">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-accent rounded-lg">
            <Icon name="Copy" size={20} color="white" />
          </div>
          <div>
            <h3 className="font-medium text-foreground">Bulk Entry Mode</h3>
            <p className="text-sm text-muted-foreground">Add multiple transactions at once</p>
          </div>
        </div>
        <Checkbox
          checked={isBulkMode}
          onChange={(e) => handleToggleBulkMode()}
          size="lg"
        />
      </div>
      {/* Bulk Mode Info */}
      {isBulkMode && (
        <div className="space-y-3">
          {/* Instructions */}
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Icon name="Info" size={16} className="text-primary mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground text-sm mb-2">How Bulk Entry Works</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li className="flex items-start">
                    <Icon name="Check" size={14} className="text-success mr-2 mt-0.5" />
                    Fill out the form and click "Add to Batch"
                  </li>
                  <li className="flex items-start">
                    <Icon name="Check" size={14} className="text-success mr-2 mt-0.5" />
                    Repeat for each transaction you want to add
                  </li>
                  <li className="flex items-start">
                    <Icon name="Check" size={14} className="text-success mr-2 mt-0.5" />
                    Review your batch and click "Save All Transactions"
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Batch Summary */}
          {bulkTransactions?.length > 0 && (
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-foreground">Batch Summary</h4>
                <span className="text-sm text-muted-foreground">
                  {bulkTransactions?.length} transaction{bulkTransactions?.length !== 1 ? 's' : ''}
                </span>
              </div>
              
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {bulkTransactions?.map((transaction, index) => (
                  <div key={index} className="flex items-center justify-between text-sm p-2 bg-muted/30 rounded">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${
                        transaction?.type === 'income' ? 'bg-success' : 'bg-error'
                      }`} />
                      <span className="font-medium">
                        {transaction?.type === 'income' ? '+' : '-'}
                        ${parseFloat(transaction?.amount)?.toFixed(2)}
                      </span>
                      <span className="text-muted-foreground">
                        {transaction?.category}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        const updated = bulkTransactions?.filter((_, i) => i !== index);
                        onBulkTransactionsChange(updated);
                      }}
                      className="text-error hover:text-error/80 transition-smooth"
                    >
                      <Icon name="X" size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Duplicate Warning */}
          {showDuplicateWarning && (
            <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-medium text-warning text-sm mb-1">
                    Potential Duplicates Detected
                  </h4>
                  <p className="text-sm text-warning/80 mb-3">
                    Found {duplicateCount} potential duplicate transaction{duplicateCount !== 1 ? 's' : ''} 
                    with matching amount, category, and date.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleRemoveDuplicates}
                    iconName="Trash2"
                    iconPosition="left"
                    iconSize={14}
                    className="border-warning text-warning hover:bg-warning/10"
                  >
                    Remove Duplicates
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BulkEntryToggle;