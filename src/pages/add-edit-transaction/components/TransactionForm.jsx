import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const TransactionForm = ({ onSubmit, initialData = null, isEditing = false }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [formData, setFormData] = useState({
    amount: '',
    type: 'expense',
    category: '',
    date: new Date()?.toISOString()?.split('T')?.[0],
    description: '',
    customCategory: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showCustomCategory, setShowCustomCategory] = useState(false);

  // Default categories with colors
  const defaultCategories = [
    { value: 'food', label: 'Food & Dining', color: '#10B981' },
    { value: 'travel', label: 'Travel & Transport', color: '#3B82F6' },
    { value: 'utilities', label: 'Utilities & Bills', color: '#F59E0B' },
    { value: 'entertainment', label: 'Entertainment', color: '#8B5CF6' },
    { value: 'healthcare', label: 'Healthcare', color: '#EF4444' },
    { value: 'shopping', label: 'Shopping', color: '#EC4899' },
    { value: 'salary', label: 'Salary', color: '#059669' },
    { value: 'freelance', label: 'Freelance', color: '#0891B2' },
    { value: 'investment', label: 'Investment', color: '#7C3AED' },
    { value: 'other', label: 'Other', color: '#6B7280' }
  ];

  // Custom categories from localStorage
  const [customCategories, setCustomCategories] = useState([]);

  useEffect(() => {
    // Load custom categories from localStorage
    const savedCategories = localStorage.getItem('customCategories');
    if (savedCategories) {
      setCustomCategories(JSON.parse(savedCategories));
    }

    // Pre-populate form if editing
    if (initialData) {
      setFormData({
        amount: initialData?.amount?.toString(),
        type: initialData?.type,
        category: initialData?.category,
        date: initialData?.date,
        description: initialData?.description || '',
        customCategory: ''
      });
    }
  }, [initialData]);

  const categoryOptions = [
    ...defaultCategories?.map(cat => ({
      value: cat?.value,
      label: cat?.label,
      description: `Default category`
    })),
    ...customCategories?.map(cat => ({
      value: cat?.value,
      label: cat?.label,
      description: `Custom category`
    })),
    {
      value: 'add_custom',
      label: '+ Add Custom Category',
      description: 'Create a new category'
    }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleCategoryChange = (value) => {
    if (value === 'add_custom') {
      setShowCustomCategory(true);
      setFormData(prev => ({ ...prev, category: '' }));
    } else {
      setShowCustomCategory(false);
      setFormData(prev => ({ ...prev, category: value, customCategory: '' }));
    }
  };

  const handleAddCustomCategory = () => {
    if (!formData?.customCategory?.trim()) return;

    const newCategory = {
      value: formData?.customCategory?.toLowerCase()?.replace(/\s+/g, '_'),
      label: formData?.customCategory,
      color: '#6B7280'
    };

    const updatedCustomCategories = [...customCategories, newCategory];
    setCustomCategories(updatedCustomCategories);
    localStorage.setItem('customCategories', JSON.stringify(updatedCustomCategories));

    setFormData(prev => ({
      ...prev,
      category: newCategory?.value,
      customCategory: ''
    }));
    setShowCustomCategory(false);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.amount || parseFloat(formData?.amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }

    if (!formData?.category && !showCustomCategory) {
      newErrors.category = 'Please select a category';
    }

    if (showCustomCategory && !formData?.customCategory?.trim()) {
      newErrors.customCategory = 'Please enter a category name';
    }

    if (!formData?.date) {
      newErrors.date = 'Please select a date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const transactionData = {
        ...formData,
        amount: parseFloat(formData?.amount),
        id: isEditing ? initialData?.id : Date.now(),
        timestamp: new Date()?.toISOString()
      };

      await onSubmit(transactionData);
      
      if (!isEditing) {
        // Reset form for new transaction
        setFormData({
          amount: '',
          type: 'expense',
          category: '',
          date: new Date()?.toISOString()?.split('T')?.[0],
          description: '',
          customCategory: ''
        });
      }
    } catch (error) {
      console.error('Error submitting transaction:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatAmount = (value) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return '';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(numValue);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Amount Input */}
      <div className="space-y-2">
        <Input
          label="Amount"
          type="number"
          placeholder="0.00"
          value={formData?.amount}
          onChange={(e) => handleInputChange('amount', e?.target?.value)}
          error={errors?.amount}
          required
          className="text-2xl font-semibold"
          step="0.01"
          min="0"
        />
        {formData?.amount && (
          <p className="text-sm text-muted-foreground">
            {formatAmount(formData?.amount)}
          </p>
        )}
      </div>
      {/* Transaction Type Toggle */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Transaction Type</label>
        <div className="flex bg-muted rounded-lg p-1">
          <button
            type="button"
            onClick={() => handleInputChange('type', 'expense')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-smooth ${
              formData?.type === 'expense' ?'bg-error text-error-foreground shadow-soft' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name="Minus" size={16} className="inline mr-2" />
            Expense
          </button>
          <button
            type="button"
            onClick={() => handleInputChange('type', 'income')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-smooth ${
              formData?.type === 'income' ?'bg-success text-success-foreground shadow-soft' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name="Plus" size={16} className="inline mr-2" />
            Income
          </button>
        </div>
      </div>
      {/* Category Selection */}
      <div className="space-y-2">
        <Select
          label="Category"
          options={categoryOptions}
          value={formData?.category}
          onChange={handleCategoryChange}
          error={errors?.category}
          required
          searchable
          placeholder="Select a category"
        />
      </div>
      {/* Custom Category Input */}
      {showCustomCategory && (
        <div className="space-y-2">
          <div className="flex space-x-2">
            <Input
              label="Custom Category Name"
              type="text"
              placeholder="Enter category name"
              value={formData?.customCategory}
              onChange={(e) => handleInputChange('customCategory', e?.target?.value)}
              error={errors?.customCategory}
              required
              className="flex-1"
            />
            <div className="flex items-end">
              <Button
                type="button"
                variant="outline"
                size="default"
                onClick={handleAddCustomCategory}
                iconName="Plus"
                iconSize={16}
                className="mb-1"
              >
                Add
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Date Input */}
      <Input
        label="Date"
        type="date"
        value={formData?.date}
        onChange={(e) => handleInputChange('date', e?.target?.value)}
        error={errors?.date}
        required
      />
      {/* Description Input */}
      <Input
        label="Description (Optional)"
        type="text"
        placeholder="Add a note about this transaction"
        value={formData?.description}
        onChange={(e) => handleInputChange('description', e?.target?.value)}
        description="This will help you remember what this transaction was for"
      />
      {/* Submit Button */}
      <div className="pt-4">
        <Button
          type="submit"
          variant="default"
          size="lg"
          fullWidth
          loading={isLoading}
          iconName={isEditing ? "Save" : "Plus"}
          iconPosition="left"
          iconSize={20}
        >
          {isEditing ? 'Update Transaction' : 'Add Transaction'}
        </Button>
      </div>
    </form>
  );
};

export default TransactionForm;