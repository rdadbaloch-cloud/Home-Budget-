import { GroceryItem, ExtraExpense, IncomeSource, BorrowedLoan } from '../types';

export const INITIAL_GROCERIES: GroceryItem[] = [
  { id: 'g1', name: 'Basmati Rice (5kg)', price: 12.50, date: '2026-05-20' },
  { id: 'g2', name: 'Cooking Oil (3 Liters)', price: 9.80, date: '2026-05-21' },
  { id: 'g3', name: 'Fresh Vegetables & Fruits', price: 15.40, date: '2026-05-22' },
  { id: 'g4', name: 'Organic Milk & Eggs', price: 7.20, date: '2026-05-22' }
];

export const INITIAL_EXTRA_EXPENSES: ExtraExpense[] = [
  { id: 'ee1', name: 'Monthly School Fees', amount: 150.00, date: '2026-05-05' },
  { id: 'ee2', name: 'School Van Pick & Drop', amount: 40.00, date: '2026-05-08' },
  { id: 'ee3', name: 'Children Pocket Money', amount: 20.00, date: '2026-05-15' },
  { id: 'ee4', name: 'Flu Medicine & Vitamin C', amount: 18.50, date: '2026-05-18' }
];

export const INITIAL_INCOME: IncomeSource[] = [
  { id: 'inc1', sourceName: 'Monthly Salary', amount: 2500.00, date: '2026-05-01' },
  { id: 'inc2', sourceName: 'Freelance Design Work', amount: 450.00, date: '2026-05-12' }
];

export const INITIAL_BORROWED: BorrowedLoan[] = [
  { id: 'bl1', personName: 'Neighbor (Mr. Faisal)', amount: 150.00, date: '2026-05-10' },
  { id: 'bl2', personName: 'Brother (Imran)', amount: 200.00, date: '2026-05-14' }
];
