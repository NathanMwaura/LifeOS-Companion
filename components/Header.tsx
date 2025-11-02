
import React from 'react';

interface HeaderProps {
  balance: number;
  income: number;
  expense: number;
}

const formatCurrency = (amount: number) => {
  return `Ksh ${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
};

export const Header: React.FC<HeaderProps> = ({ balance, income, expense }) => {
  return (
    <header className="bg-white p-6 rounded-b-3xl shadow-md sticky top-0 z-10">
      <div className="text-center">
        <p className="text-sm text-gray-500">Total Balance</p>
        <h1 className="text-4xl font-bold text-purple-800 tracking-tight">{formatCurrency(balance)}</h1>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="bg-green-100 p-4 rounded-xl text-green-800">
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
            <p className="font-semibold">Income</p>
          </div>
          <p className="text-xl font-bold mt-1">{formatCurrency(income)}</p>
        </div>
        <div className="bg-red-100 p-4 rounded-xl text-red-800">
          <div className="flex items-center">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
            <p className="font-semibold">Expenses</p>
          </div>
          <p className="text-xl font-bold mt-1">{formatCurrency(expense)}</p>
        </div>
      </div>
    </header>
  );
};
