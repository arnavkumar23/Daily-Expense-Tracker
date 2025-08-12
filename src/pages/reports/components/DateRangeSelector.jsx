import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const DateRangeSelector = ({ selectedRange, onRangeChange, customStartDate, customEndDate, onCustomDateChange }) => {
  const [showCustomPicker, setShowCustomPicker] = useState(false);

  const presetRanges = [
    { value: 'this_month', label: 'This Month' },
    { value: 'last_month', label: 'Last Month' },
    { value: 'last_3_months', label: 'Last 3 Months' },
    { value: 'last_6_months', label: 'Last 6 Months' },
    { value: 'year_to_date', label: 'Year to Date' },
    { value: 'last_year', label: 'Last Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const handleRangeChange = (value) => {
    onRangeChange(value);
    setShowCustomPicker(value === 'custom');
  };

  const handleCustomDateChange = (field, value) => {
    onCustomDateChange(field, value);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center space-x-2">
          <Icon name="Calendar" size={20} className="text-muted-foreground" />
          <h3 className="text-sm font-medium text-foreground">Report Period</h3>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <Select
            options={presetRanges}
            value={selectedRange}
            onChange={handleRangeChange}
            placeholder="Select period"
            className="w-full sm:w-48"
          />
          
          {showCustomPicker && (
            <div className="flex flex-col sm:flex-row gap-2">
              <Input
                type="date"
                label="From"
                value={customStartDate}
                onChange={(e) => handleCustomDateChange('start', e?.target?.value)}
                className="w-full sm:w-auto"
              />
              <Input
                type="date"
                label="To"
                value={customEndDate}
                onChange={(e) => handleCustomDateChange('end', e?.target?.value)}
                className="w-full sm:w-auto"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DateRangeSelector;