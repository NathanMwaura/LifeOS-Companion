
import React from 'react';
import { Transaction } from '../types';
import { TransactionItem } from './TransactionItem';

interface TransactionListProps {
  transactions: Transaction[];
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions }) => {
  return (
    <div className="p-4 space-y-3">
      <h2 className="text-lg font-semibold text-gray-700 px-2">Recent Transactions</h2>
      {transactions.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500">No transactions yet.</p>
          <p className="text-gray-400 text-sm">Add one using the form or the AI chat!</p>
        </div>
      ) : (
        [...transactions].reverse().map(tx => <TransactionItem key={tx.id} transaction={tx} />)
      )}
    </div>
  );
};
