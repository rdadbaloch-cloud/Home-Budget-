import { useState, useEffect } from 'react';
import { GroceryItem, ExtraExpense, IncomeSource, BorrowedLoan, TabType } from './types';
import MobileFrame from './components/MobileFrame';
import Dashboard from './components/Dashboard';
import GroceryScreen from './components/GroceryScreen';
import ExtraExpensesScreen from './components/ExtraExpensesScreen';
import IncomeScreen from './components/IncomeScreen';
import BorrowingScreen from './components/BorrowingScreen';
import { Language, translations } from './utils/translations';

import {
  INITIAL_GROCERIES,
  INITIAL_EXTRA_EXPENSES,
  INITIAL_INCOME,
  INITIAL_BORROWED
} from './utils/initialData';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('dashboard');

  // Load language state from localStorage or default to auto-detected device language
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('hbm_language');
      if (saved === 'en' || saved === 'ur') return saved as Language;
      const browserLang = navigator.language.toLowerCase();
      if (browserLang.startsWith('ur')) return 'ur';
    } catch {}
    return 'en';
  });

  // Check if app has been initialized before (by either the flag or presence of existing keys)
  const isInitialized = (() => {
    try {
      return (
        localStorage.getItem('hbm_initialized') === 'true' ||
        localStorage.getItem('hbm_groceries') !== null ||
        localStorage.getItem('hbm_extra_expenses') !== null ||
        localStorage.getItem('hbm_income_sources') !== null ||
        localStorage.getItem('hbm_borrowed_loans') !== null
      );
    } catch {
      return false;
    }
  })();

  // Load state from local storage or fall back to sample demo data
  const [groceries, setGroceries] = useState<GroceryItem[]>(() => {
    try {
      if (!isInitialized) return INITIAL_GROCERIES;
      const value = localStorage.getItem('hbm_groceries');
      return value ? JSON.parse(value) : [];
    } catch {
      return [];
    }
  });

  const [extraExpenses, setExtraExpenses] = useState<ExtraExpense[]>(() => {
    try {
      if (!isInitialized) return INITIAL_EXTRA_EXPENSES;
      const value = localStorage.getItem('hbm_extra_expenses');
      return value ? JSON.parse(value) : [];
    } catch {
      return [];
    }
  });

  const [incomeSources, setIncomeSources] = useState<IncomeSource[]>(() => {
    try {
      if (!isInitialized) return INITIAL_INCOME;
      const value = localStorage.getItem('hbm_income_sources');
      return value ? JSON.parse(value) : [];
    } catch {
      return [];
    }
  });

  const [borrowedLoans, setBorrowedLoans] = useState<BorrowedLoan[]>(() => {
    try {
      if (!isInitialized) return INITIAL_BORROWED;
      const value = localStorage.getItem('hbm_borrowed_loans');
      return value ? JSON.parse(value) : [];
    } catch {
      return [];
    }
  });

  // Ensure initialization flag is tracked on mount
  useEffect(() => {
    try {
      localStorage.setItem('hbm_initialized', 'true');
    } catch {}
  }, []);

  // Persist states to local storage
  useEffect(() => {
    localStorage.setItem('hbm_language', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('hbm_groceries', JSON.stringify(groceries));
  }, [groceries]);

  useEffect(() => {
    localStorage.setItem('hbm_extra_expenses', JSON.stringify(extraExpenses));
  }, [extraExpenses]);

  useEffect(() => {
    localStorage.setItem('hbm_income_sources', JSON.stringify(incomeSources));
  }, [incomeSources]);

  useEffect(() => {
    localStorage.setItem('hbm_borrowed_loans', JSON.stringify(borrowedLoans));
  }, [borrowedLoans]);

  const t = translations[lang];

  // Mutation commands
  const handleAddGrocery = (name: string, price: number) => {
    const newItem: GroceryItem = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name,
      price,
      date: new Date().toISOString().split('T')[0]
    };
    setGroceries(prev => [newItem, ...prev]);
  };

  const handleEditGrocery = (id: string, name: string, price: number) => {
    setGroceries(prev => prev.map(item => 
      item.id === id ? { ...item, name, price } : item
    ));
  };

  const handleDeleteGrocery = (id: string) => {
    setGroceries(prev => prev.filter(item => item.id !== id));
  };

  const handleAddExtraExpense = (name: string, amount: number) => {
    const newItem: ExtraExpense = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name,
      amount,
      date: new Date().toISOString().split('T')[0]
    };
    setExtraExpenses(prev => [newItem, ...prev]);
  };

  const handleEditExtraExpense = (id: string, name: string, amount: number) => {
    setExtraExpenses(prev => prev.map(item => 
      item.id === id ? { ...item, name, amount } : item
    ));
  };

  const handleDeleteExtraExpense = (id: string) => {
    setExtraExpenses(prev => prev.filter(item => item.id !== id));
  };

  const handleAddIncome = (sourceName: string, amount: number) => {
    const newItem: IncomeSource = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      sourceName,
      amount,
      date: new Date().toISOString().split('T')[0]
    };
    setIncomeSources(prev => [newItem, ...prev]);
  };

  const handleEditIncome = (id: string, sourceName: string, amount: number) => {
    setIncomeSources(prev => prev.map(item => 
      item.id === id ? { ...item, sourceName, amount } : item
    ));
  };

  const handleDeleteIncome = (id: string) => {
    setIncomeSources(prev => prev.filter(item => item.id !== id));
  };

  const handleAddBorrowed = (personName: string, amount: number, dateStr: string) => {
    const newItem: BorrowedLoan = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      personName,
      amount,
      date: dateStr
    };
    setBorrowedLoans(prev => [newItem, ...prev]);
  };

  const handleEditBorrowed = (id: string, personName: string, amount: number, dateStr: string) => {
    setBorrowedLoans(prev => prev.map(item => 
      item.id === id ? { ...item, personName, amount, date: dateStr } : item
    ));
  };

  const handleDeleteBorrowed = (id: string) => {
    setBorrowedLoans(prev => prev.filter(item => item.id !== id));
  };

  // Restore/clear action buttons
  const handleResetToDemo = () => {
    if (window.confirm(t.demoConfirm)) {
      try {
        localStorage.setItem('hbm_initialized', 'true');
        localStorage.setItem('hbm_groceries', JSON.stringify(INITIAL_GROCERIES));
        localStorage.setItem('hbm_extra_expenses', JSON.stringify(INITIAL_EXTRA_EXPENSES));
        localStorage.setItem('hbm_income_sources', JSON.stringify(INITIAL_INCOME));
        localStorage.setItem('hbm_borrowed_loans', JSON.stringify(INITIAL_BORROWED));
      } catch {}
      setGroceries(INITIAL_GROCERIES);
      setExtraExpenses(INITIAL_EXTRA_EXPENSES);
      setIncomeSources(INITIAL_INCOME);
      setBorrowedLoans(INITIAL_BORROWED);
      setCurrentTab('dashboard');
      setTimeout(() => {
        window.location.reload();
      }, 50);
    }
  };

  const handleClearAll = () => {
    if (window.confirm(t.confirmClearAllData)) {
      // Retain preferred language
      const savedLang = localStorage.getItem('hbm_language');

      // Clear persistence fully and seed empty structures
      try {
        localStorage.clear();
        localStorage.setItem('hbm_initialized', 'true');
        localStorage.setItem('hbm_groceries', JSON.stringify([]));
        localStorage.setItem('hbm_extra_expenses', JSON.stringify([]));
        localStorage.setItem('hbm_income_sources', JSON.stringify([]));
        localStorage.setItem('hbm_borrowed_loans', JSON.stringify([]));
        if (savedLang) {
          localStorage.setItem('hbm_language', savedLang);
        }
      } catch {}

      // Update UI states immediately
      setGroceries([]);
      setExtraExpenses([]);
      setIncomeSources([]);
      setBorrowedLoans([]);
      setCurrentTab('dashboard');
      
      // Refresh automatically to verify zero state loaded properly
      setTimeout(() => {
        window.location.reload();
      }, 50);
    }
  };

  // Render view screen component based on current active navigation tab
  const renderTabContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return (
          <Dashboard 
            groceries={groceries}
            extraExpenses={extraExpenses}
            incomeSources={incomeSources}
            borrowedLoans={borrowedLoans}
            onNavigate={(tab) => setCurrentTab(tab)}
            onReset={handleResetToDemo}
            onClear={handleClearAll}
            lang={lang}
            onLanguageChange={setLang}
          />
        );
      case 'grocery':
        return (
          <GroceryScreen 
            items={groceries}
            onAddItem={handleAddGrocery}
            onEditItem={handleEditGrocery}
            onDeleteItem={handleDeleteGrocery}
            lang={lang}
          />
        );
      case 'extra':
        return (
          <ExtraExpensesScreen 
            expenses={extraExpenses}
            onAddExpense={handleAddExtraExpense}
            onEditExpense={handleEditExtraExpense}
            onDeleteExpense={handleDeleteExtraExpense}
            lang={lang}
          />
        );
      case 'income':
        return (
          <IncomeScreen 
            incomes={incomeSources}
            onAddIncome={handleAddIncome}
            onEditIncome={handleEditIncome}
            onDeleteIncome={handleDeleteIncome}
            lang={lang}
          />
        );
      case 'borrowing':
        return (
          <BorrowingScreen 
            loans={borrowedLoans}
            onAddLoan={handleAddBorrowed}
            onEditLoan={handleEditBorrowed}
            onDeleteLoan={handleDeleteBorrowed}
            lang={lang}
          />
        );
      default:
        return null;
    }
  };

  return (
    <MobileFrame
      currentTab={currentTab}
      onChangeTab={setCurrentTab}
      lang={lang}
      onLanguageChange={setLang}
      groceries={groceries}
      extraExpenses={extraExpenses}
      incomeSources={incomeSources}
      borrowedLoans={borrowedLoans}
    >
      <div className="fade-in-container pb-6">
        {renderTabContent()}
      </div>
    </MobileFrame>
  );
}
