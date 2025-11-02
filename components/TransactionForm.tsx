
import React, { useState, useEffect } from 'react';
import { TransactionType, NewTransactionData } from '../types';
import { incomeCategories, expenseCategories } from '../constants';

interface TransactionFormProps {
  addTransaction: (data: NewTransactionData) => void;
}

export const TransactionForm: React.FC<TransactionFormProps> = ({ addTransaction }) => {
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [category, setCategory] = useState(expenseCategories[0]);
  const [note, setNote] = useState('');
  const [categories, setCategories] = useState(expenseCategories);

  useEffect(() => {
    if (type === TransactionType.INCOME) {
      setCategories(incomeCategories);
      setCategory(incomeCategories[0]);
    } else {
      setCategories(expenseCategories);
      setCategory(expenseCategories[0]);
    }
  }, [type]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (!parsedAmount || parsedAmount <= 0 || !category || !note) {
      alert('Please fill all fields correctly.');
      return;
    }
    addTransaction({ amount: parsedAmount, type, category, note });
    setAmount('');
    setNote('');
  };

  return (
    <div className="p-4 bg-white rounded-t-3xl shadow-lg">
      <h2 className="text-lg font-semibold text-gray-700 mb-4 text-center">Add New Transaction</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Amount (Ksh)</label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g., 500"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-700">Type</label>
            <select
              id="type"
              value={type}
              onChange={(e) => setType(e.target.value as TransactionType)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
            >
              <option value={TransactionType.EXPENSE}>Expense</option>
              <option value={TransactionType.INCOME}>Income</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="note" className="block text-sm font-medium text-gray-700">Note</label>
          <input
            type="text"
            id="note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g., Lunch with friends"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
          />
        </div>
        <button
          type="submit"
          className="w-full justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
        >
          Add Transaction
        </button>
      </form>
    </div>
  );
};
