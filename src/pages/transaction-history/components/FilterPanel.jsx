import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const FilterPanel = ({ 
  isOpen, 
  onClose, 
  filters, 
  onFiltersChange, 
  onClearFilters,
  onApplyFilters 
}) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const categoryOptions = [
    { value: 'Food', label: 'Food' },
    { value: 'Travel', label: 'Travel' },
    { value: 'Shopping', label: 'Shopping' },
    { value: 'Entertainment', label: 'Entertainment' },
    { value: 'Bills', label: 'Bills' },
    { value: 'Healthcare', label: 'Healthcare' },
    { value: 'Education', label: 'Education' },
    { value: 'Salary', label: 'Salary' },
    { value: 'Freelance', label: 'Freelance' },
    { value: 'Investment', label: 'Investment' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Transactions' },
    { value: 'income', label: 'Income Only' },
    { value: 'expense', label: 'Expenses Only' }
  ];

  const handleFilterChange = (key, value) => {
    const updatedFilters = { ...localFilters, [key]: value };
    setLocalFilters(updatedFilters);
  };

  const handleApply = () => {
    onFiltersChange(localFilters);
    onApplyFilters();
    onClose();
  };

  const handleClear = () => {
    const clearedFilters = {
      dateFrom: '',
      dateTo: '',
      categories: [],
      type: 'all',
      amountMin: '',
      amountMax: ''
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
    onClearFilters();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Mobile Overlay */}
      <div className="fixed inset-0 z-200 lg:relative lg:z-auto">
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
        
        {/* Filter Panel */}
        <div className="absolute right-0 top-0 bottom-0 w-80 bg-card border-l border-border shadow-elevated lg:relative lg:w-full lg:shadow-none lg:border lg:rounded-lg">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="text-lg font-semibold text-foreground">Filters</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                iconName="X"
                iconSize={20}
                className="lg:hidden"
              />
            </div>

            {/* Filter Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {/* Date Range */}
              <div>
                <h3 className="text-sm font-medium text-foreground mb-3">Date Range</h3>
                <div className="space-y-3">
                  <Input
                    label="From Date"
                    type="date"
                    value={localFilters?.dateFrom}
                    onChange={(e) => handleFilterChange('dateFrom', e?.target?.value)}
                  />
                  <Input
                    label="To Date"
                    type="date"
                    value={localFilters?.dateTo}
                    onChange={(e) => handleFilterChange('dateTo', e?.target?.value)}
                  />
                </div>
              </div>

              {/* Categories */}
              <div>
                <Select
                  label="Categories"
                  multiple
                  searchable
                  clearable
                  options={categoryOptions}
                  value={localFilters?.categories}
                  onChange={(value) => handleFilterChange('categories', value)}
                  placeholder="Select categories..."
                />
              </div>

              {/* Transaction Type */}
              <div>
                <Select
                  label="Transaction Type"
                  options={typeOptions}
                  value={localFilters?.type}
                  onChange={(value) => handleFilterChange('type', value)}
                />
              </div>

              {/* Amount Range */}
              <div>
                <h3 className="text-sm font-medium text-foreground mb-3">Amount Range</h3>
                <div className="space-y-3">
                  <Input
                    label="Minimum Amount"
                    type="number"
                    placeholder="0.00"
                    value={localFilters?.amountMin}
                    onChange={(e) => handleFilterChange('amountMin', e?.target?.value)}
                  />
                  <Input
                    label="Maximum Amount"
                    type="number"
                    placeholder="1000.00"
                    value={localFilters?.amountMax}
                    onChange={(e) => handleFilterChange('amountMax', e?.target?.value)}
                  />
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-4 border-t border-border space-y-2">
              <Button
                variant="default"
                fullWidth
                onClick={handleApply}
                iconName="Filter"
                iconPosition="left"
                iconSize={16}
              >
                Apply Filters
              </Button>
              <Button
                variant="outline"
                fullWidth
                onClick={handleClear}
                iconName="X"
                iconPosition="left"
                iconSize={16}
              >
                Clear All
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;