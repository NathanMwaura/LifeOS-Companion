
export enum TransactionType {
  INCOME = 'Income',
  EXPENSE = 'Expense',
}

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  note: string;
  date: Date;
}

export interface NewTransactionData {
  amount: number;
  type: TransactionType;
  category: string;
  note: string;
}
