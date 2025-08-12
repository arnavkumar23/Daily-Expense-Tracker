import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TransactionTable = ({ 
  transactions, 
  onEdit, 
  onDelete, 
  selectedTransactions, 
  onSelectTransaction, 
  onSelectAll,
  sortConfig,
  onSort 
}) => {
  const isIncome = (type) => type === 'income';
  
  const getCategoryColor = (category) => {
    const colors = {
      'Food': 'bg-orange-100 text-orange-800',
      'Travel': 'bg-blue-100 text-blue-800',
      'Shopping': 'bg-purple-100 text-purple-800',
      'Entertainment': 'bg-pink-100 text-pink-800',
      'Bills': 'bg-red-100 text-red-800',
      'Healthcare': 'bg-green-100 text-green-800',
      'Education': 'bg-indigo-100 text-indigo-800',
      'Salary': 'bg-emerald-100 text-emerald-800',
      'Freelance': 'bg-teal-100 text-teal-800',
      'Investment': 'bg-cyan-100 text-cyan-800'
    };
    return colors?.[category] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const allSelected = transactions?.length > 0 && selectedTransactions?.length === transactions?.length;
  const someSelected = selectedTransactions?.length > 0 && selectedTransactions?.length < transactions?.length;

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="w-12 px-4 py-3">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(el) => {
                    if (el) el.indeterminate = someSelected;
                  }}
                  onChange={(e) => onSelectAll(e?.target?.checked)}
                  className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
                />
              </th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('date')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Date</span>
                  <Icon name={getSortIcon('date')} size={14} />
                </button>
              </th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('description')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Description</span>
                  <Icon name={getSortIcon('description')} size={14} />
                </button>
              </th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('category')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Category</span>
                  <Icon name={getSortIcon('category')} size={14} />
                </button>
              </th>
              <th className="text-right px-4 py-3">
                <button
                  onClick={() => onSort('amount')}
                  className="flex items-center justify-end space-x-1 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Amount</span>
                  <Icon name={getSortIcon('amount')} size={14} />
                </button>
              </th>
              <th className="text-center px-4 py-3 w-24">
                <span className="text-sm font-medium text-foreground">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {transactions?.map((transaction) => (
              <tr key={transaction?.id} className="hover:bg-muted/50 transition-smooth">
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedTransactions?.includes(transaction?.id)}
                    onChange={(e) => onSelectTransaction(transaction?.id, e?.target?.checked)}
                    className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
                  />
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-foreground">
                    {formatDate(transaction?.date)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div>
                    <span className="text-sm font-medium text-foreground">
                      {transaction?.description}
                    </span>
                    {transaction?.notes && (
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                        {transaction?.notes}
                      </p>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    getCategoryColor(transaction?.category)
                  }`}>
                    {transaction?.category}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className={`text-sm font-semibold ${
                    isIncome(transaction?.type) ? 'text-success' : 'text-error'
                  }`}>
                    {isIncome(transaction?.type) ? '+' : '-'}${Math.abs(transaction?.amount)?.toFixed(2)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-center space-x-1">
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onEdit(transaction)}
                      iconName="Edit2"
                      iconSize={14}
                      className="text-muted-foreground hover:text-foreground"
                    />
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onDelete(transaction?.id)}
                      iconName="Trash2"
                      iconSize={14}
                      className="text-muted-foreground hover:text-error"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;