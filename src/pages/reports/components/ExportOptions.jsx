import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ExportOptions = ({ onExport }) => {
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState('pdf');
  const [exportType, setExportType] = useState('summary');

  const formatOptions = [
    { value: 'pdf', label: 'PDF Report' },
    { value: 'csv', label: 'CSV Data' },
    { value: 'excel', label: 'Excel Spreadsheet' }
  ];

  const typeOptions = [
    { value: 'summary', label: 'Summary Report' },
    { value: 'detailed', label: 'Detailed Report' },
    { value: 'transactions', label: 'Transaction List' },
    { value: 'charts', label: 'Charts Only' }
  ];

  const handleExport = () => {
    onExport(exportFormat, exportType);
    setIsExportMenuOpen(false);
  };

  return (
    <div className="relative">
      <Button
        variant="outline"
        onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
        iconName="Download"
        iconPosition="left"
        iconSize={16}
      >
        Export
      </Button>

      {isExportMenuOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-lg shadow-elevated z-150">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-popover-foreground">Export Report</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsExportMenuOpen(false)}
                iconName="X"
                iconSize={16}
              />
            </div>

            <div className="space-y-4">
              <Select
                label="Format"
                options={formatOptions}
                value={exportFormat}
                onChange={setExportFormat}
              />

              <Select
                label="Report Type"
                options={typeOptions}
                value={exportType}
                onChange={setExportType}
              />

              <div className="flex items-center space-x-2 pt-2">
                <Button
                  variant="default"
                  onClick={handleExport}
                  iconName="Download"
                  iconPosition="left"
                  iconSize={16}
                  className="flex-1"
                >
                  Export Report
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setIsExportMenuOpen(false)}
                  size="sm"
                >
                  Cancel
                </Button>
              </div>
            </div>

            <div className="mt-4 p-3 bg-muted rounded-lg">
              <div className="flex items-start space-x-2">
                <Icon name="Info" size={16} className="text-primary mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">
                    Reports include data from your selected date range and filters.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExportOptions;