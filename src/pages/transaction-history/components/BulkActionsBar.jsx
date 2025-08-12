import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkActionsBar = ({ 
  selectedCount, 
  onClearSelection, 
  onBulkDelete, 
  onBulkCategoryChange,
  onExport 
}) => {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 lg:bottom-6 lg:left-6 lg:right-6 z-100">
      <div className="bg-card border border-border rounded-lg shadow-elevated p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="CheckSquare" size={20} className="text-primary" />
            <span className="text-sm font-medium text-foreground">
              {selectedCount} transaction{selectedCount !== 1 ? 's' : ''} selected
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBulkCategoryChange}
              iconName="Tag"
              iconSize={16}
              className="hidden sm:flex"
            >
              Category
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onExport}
              iconName="Download"
              iconSize={16}
              className="hidden sm:flex"
            >
              Export
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onBulkDelete}
              iconName="Trash2"
              iconSize={16}
              className="text-error hover:text-error"
            >
              <span className="hidden sm:inline ml-2">Delete</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearSelection}
              iconName="X"
              iconSize={16}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkActionsBar;