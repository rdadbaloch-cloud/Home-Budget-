export interface GroceryItem {
  id: string;
  name: string;
  price: number;
  date: string;
}

export interface ExtraExpense {
  id: string;
  name: string;
  amount: number;
  date: string;
}

export interface IncomeSource {
  id: string;
  sourceName: string;
  amount: number;
  date: string;
}

export interface BorrowedLoan {
  id: string;
  personName: string;
  amount: number;
  date: string;
}

export type TabType = 'dashboard' | 'grocery' | 'extra' | 'income' | 'borrowing';
