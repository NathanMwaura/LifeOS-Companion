
import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { TransactionList } from './components/TransactionList';
import { TransactionForm } from './components/TransactionForm';
import { ChatInput } from './components/ChatInput';
import { Transaction, TransactionType, NewTransactionData } from './types';
import { parseTransactionFromText } from './services/geminiService';

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const addTransaction = (data: NewTransactionData) => {
    const newTransaction: Transaction = {
      ...data,
      id: new Date().toISOString() + Math.random(),
      date: new Date(),
    };
    setTransactions(prev => [...prev, newTransaction]);
  };

  const handleAiSubmit = async (message: string) => {
    setIsAiLoading(true);
    try {
      const parsedData = await parseTransactionFromText(message);
      if (parsedData) {
        addTransaction(parsedData);
      } else {
        alert("Sorry, I couldn't understand that. Please try rephrasing or use the manual form.");
      }
    } catch (error) {
      console.error("AI submission failed:", error);
      alert("An error occurred while talking to the AI. Please try again.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const { totalIncome, totalExpense, totalBalance } = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach(tx => {
      if (tx.type === TransactionType.INCOME) {
        income += tx.amount;
      } else {
        expense += tx.amount;
      }
    });
    return {
      totalIncome: income,
      totalExpense: expense,
      totalBalance: income - expense,
    };
  }, [transactions]);

  return (
    <div className="max-w-2xl mx-auto min-h-screen bg-purple-50 font-sans flex flex-col">
      <Header balance={totalBalance} income={totalIncome} expense={totalExpense} />
      
      <main className="flex-grow overflow-y-auto">
        <TransactionList transactions={transactions} />
      </main>

      <footer className="sticky bottom-0 bg-purple-50 z-10">
        <TransactionForm addTransaction={addTransaction} />
        <ChatInput onSendMessage={handleAiSubmit} isLoading={isAiLoading} />
      </footer>
    </div>
  );
};

export default App;
