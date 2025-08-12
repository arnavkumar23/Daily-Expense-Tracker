import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ExportModal = ({ isOpen, onClose, onExport, selectedCount }) => {
  const [exportConfig, setExportConfig] = useState({
    format: 'csv',
    dateRange: 'selected',
    includeNotes: true,
    groupByCategory: false
  });

  const formatOptions = [
    { value: 'csv', label: 'CSV (Excel Compatible)' },
    { value: 'pdf', label: 'PDF Report' }
  ];

  const dateRangeOptions = [
    { value: 'selected', label: `Selected Transactions (${selectedCount})` },
    { value: 'current-month', label: 'Current Month' },
    { value: 'last-month', label: 'Last Month' },
    { value: 'last-3-months', label: 'Last 3 Months' },
    { value: 'custom', label: 'Custom Date Range' }
  ];

  const handleExport = () => {
    onExport(exportConfig);
    onClose();
  };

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
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Export Transactions</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            iconName="X"
            iconSize={20}
          />
        </div>
        
        <div className="p-6 space-y-4">
          <Select
            label="Export Format"
            options={formatOptions}
            value={exportConfig?.format}
            onChange={(value) => setExportConfig(prev => ({ ...prev, format: value }))}
          />
          
          <Select
            label="Date Range"
            options={dateRangeOptions}
            value={exportConfig?.dateRange}
            onChange={(value) => setExportConfig(prev => ({ ...prev, dateRange: value }))}
          />
          
          {exportConfig?.dateRange === 'custom' && (
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="From Date"
                type="date"
                value={exportConfig?.customDateFrom || ''}
                onChange={(e) => setExportConfig(prev => ({ 
                  ...prev, 
                  customDateFrom: e?.target?.value 
                }))}
              />
              <Input
                label="To Date"
                type="date"
                value={exportConfig?.customDateTo || ''}
                onChange={(e) => setExportConfig(prev => ({ 
                  ...prev, 
                  customDateTo: e?.target?.value 
                }))}
              />
            </div>
          )}
          
          <div className="space-y-3">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={exportConfig?.includeNotes}
                onChange={(e) => setExportConfig(prev => ({ 
                  ...prev, 
                  includeNotes: e?.target?.checked 
                }))}
                className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
              />
              <span className="text-sm text-foreground">Include transaction notes</span>
            </label>
            
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={exportConfig?.groupByCategory}
                onChange={(e) => setExportConfig(prev => ({ 
                  ...prev, 
                  groupByCategory: e?.target?.checked 
                }))}
                className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
              />
              <span className="text-sm text-foreground">Group by category</span>
            </label>
          </div>
        </div>
        
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            variant="default"
            onClick={handleExport}
            iconName="Download"
            iconPosition="left"
            iconSize={16}
          >
            Export
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;