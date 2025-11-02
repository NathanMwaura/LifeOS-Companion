
import React from 'react';
import { Transaction, TransactionType } from '../types';
import { categoryIcons } from '../constants';

interface TransactionItemProps {
  transaction: Transaction;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
  const { type, category, amount, note } = transaction;
  const isIncome = type === TransactionType.INCOME;
  const amountColor = isIncome ? 'text-green-600' : 'text-red-600';
  const amountSign = isIncome ? '+' : '-';
  const icon = categoryIcons[category] || categoryIcons['Other'];

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm flex items-center space-x-4">
      <div className="bg-purple-100 text-purple-600 p-3 rounded-full">
        {icon}
      </div>
      <div className="flex-1">
        <p className="font-semibold text-gray-800">{category}</p>
        <p className="text-sm text-gray-500">{note}</p>
      </div>
      <p className={`font-bold text-lg ${amountColor}`}>
        {amountSign}Ksh {amount.toFixed(2)}
      </p>
    </div>
  );
};
