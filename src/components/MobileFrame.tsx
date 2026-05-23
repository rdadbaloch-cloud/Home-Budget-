import React, { useState, useEffect } from 'react';
import { 
  Home, 
  ShoppingBag, 
  Receipt, 
  TrendingUp, 
  HandCoins,
  Wifi,
  Battery,
  ChevronDown,
  ChevronUp,
  Scale
} from 'lucide-react';
import { TabType, GroceryItem, ExtraExpense, IncomeSource, BorrowedLoan } from '../types';
import { Language, translations } from '../utils/translations';

interface MobileFrameProps {
  currentTab: TabType;
  onChangeTab: (tab: TabType) => void;
  children: React.ReactNode;
  
  // Language Support
  lang: Language;
  onLanguageChange: (lang: Language) => void;

  // Data for bottom quick dashboard recalculations
  groceries: GroceryItem[];
  extraExpenses: ExtraExpense[];
  incomeSources: IncomeSource[];
  borrowedLoans: BorrowedLoan[];
}

export default function MobileFrame({
  currentTab,
  onChangeTab,
  children,
  lang,
  onLanguageChange,
  groceries,
  extraExpenses,
  incomeSources,
  borrowedLoans
}: MobileFrameProps) {
  // Device digital clock
  const [deviceTime, setDeviceTime] = useState('12:00 PM');
  const [isSummaryExpanded, setIsSummaryExpanded] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // safety
      setDeviceTime(`${hours}:${minutes} ${ampm}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  // Compute calculations for the global bottom bar
  const totalIncome = incomeSources.reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpenses = groceries.reduce((acc, curr) => acc + curr.price, 0) + 
                        extraExpenses.reduce((acc, curr) => acc + curr.amount, 0);
  const totalBorrowed = borrowedLoans.reduce((acc, curr) => acc + curr.amount, 0);
  const remainingBalance = totalIncome - totalExpenses - totalBorrowed;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const navItems = [
    { id: 'dashboard' as const, label: t.dashboard, icon: Home },
    { id: 'grocery' as const, label: t.groceries, icon: ShoppingBag },
    { id: 'extra' as const, label: t.extra, icon: Receipt },
    { id: 'income' as const, label: t.income, icon: TrendingUp },
    { id: 'borrowing' as const, label: t.borrowing, icon: HandCoins },
  ];

  return (
    <div className="min-h-screen bg-slate-100 py-0 md:py-8 px-0 flex flex-col items-center justify-center font-sans">
      {/* Container simulating high fidelity viewport frame on desktop / tablet, native behavior on mobile */}
      <div 
        className="w-full md:max-w-4xl min-h-screen md:min-h-[840px] md:max-h-[900px] bg-white md:rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200"
        dir={lang === 'ur' ? 'rtl' : 'ltr'}
        id="app-container-frame"
      >
        {/* Simulating Physical Hardware Status Bar (Only on wider viewports/desktop for simulation, hidden if desired, but extremely professional) */}
        <div className="bg-slate-900 text-slate-100 px-5 py-2.5 flex justify-between items-center text-xs select-none font-medium shrink-0" dir="ltr">
          <span className="font-semibold tracking-tight font-mono">{deviceTime}</span>
          <div className="flex items-center gap-2">
            <span className="text-[10px] tracking-widest text-emerald-400 font-semibold uppercase">● {t.online}</span>
            <Wifi className="w-3.5 h-3.5 text-slate-400" />
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-slate-400 font-bold">100%</span>
              <Battery className="w-4 h-4 text-emerald-400 fill-emerald-400" />
            </div>
          </div>
        </div>

        {/* Global Dynamic Shell Bar */}
        <header className="bg-white border-b border-blue-100 py-3 px-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
              H
            </div>
            <div>
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block leading-none">{t.androidIos}</span>
              <h1 className="text-base font-extrabold text-blue-600 tracking-tight leading-normal">{t.appTitle}</h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Elegant Language Toggle Switch button */}
            <button
              onClick={() => onLanguageChange(lang === 'en' ? 'ur' : 'en')}
              className="px-3 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs rounded-lg border border-blue-200 transition-colors cursor-pointer flex items-center gap-1"
              id="language-picker-btn"
              title={lang === 'en' ? 'Urdu کیلئے دبائیں' : 'Switch to English'}
            >
              🌐 <span className="text-[11px]">{lang === 'en' ? 'Urdu' : 'English'}</span>
            </button>

            <div className="flex items-center gap-1">
              <span className={`w-2.5 h-2.5 rounded-full ${remainingBalance >= 0 ? 'bg-emerald-500' : 'bg-rose-500'}`} />
              <span className="text-sm font-bold text-slate-700 font-mono">
                {formatCurrency(remainingBalance)}
              </span>
            </div>
          </div>
        </header>

        {/* Dynamic Content Frame - Scrollable area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-28 bg-slate-50/70" id="main-scrollable-content">
          {children}
        </main>

        {/* Persistent Bottom Summary Metrics Dashboard Bar */}
        <div 
          className="bg-white border-t border-slate-100 shadow-md transition-all duration-300 shrink-0" 
          id="persistent-bottom-summary"
        >
          {/* Collapse/Expand Toggle Ribbon */}
          <button 
            onClick={() => setIsSummaryExpanded(!isSummaryExpanded)}
            className="w-full py-1.5 px-4 bg-slate-50 hover:bg-blue-50/60 border-b border-slate-100 text-slate-500 hover:text-blue-600 text-[10px] font-bold tracking-wider uppercase flex items-center justify-between transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-1">
              <Scale className="w-3.5 h-3.5 text-blue-500" />
              <span>{t.recapTitle} ({isSummaryExpanded ? t.collapse : t.expand})</span>
            </div>
            {isSummaryExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </button>

          {/* Quick Summary Strip (Always Visible or Collapsed) */}
          <div className="px-4 py-2 bg-slate-50/70 flex justify-between items-center text-xs">
            <div className="flex gap-4">
              <div>
                <span className="text-[10px] text-slate-400 font-semibold block uppercase">{t.incomeLabel}</span>
                <span className="text-xs font-bold text-blue-600 font-mono">{formatCurrency(totalIncome)}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-semibold block uppercase">{t.expensesCard}</span>
                <span className="text-xs font-bold text-rose-500 font-mono">{formatCurrency(totalExpenses)}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-semibold block uppercase">{t.borrowedLabel}</span>
                <span className="text-xs font-bold text-slate-600 font-mono">{formatCurrency(totalBorrowed)}</span>
              </div>
            </div>

            <div className={`px-2.5 py-1 rounded-lg text-end ${
              remainingBalance >= 0 ? 'bg-emerald-100/80 text-emerald-800' : 'bg-red-100/80 text-rose-800'
            }`}>
              <span className="text-[9px] font-black uppercase tracking-wider block leading-none">{t.netBalanceCard}</span>
              <span className="text-xs font-mono font-black">{formatCurrency(remainingBalance)}</span>
            </div>
          </div>

          {/* Expanded Summary Grid Cards (Matches: Income->Blue, Expenses->Red/Light Red, Balance->Green) */}
          {isSummaryExpanded && (
            <div className="p-4 bg-white grid grid-cols-3 gap-2.5 border-t border-slate-100">
              {/* Income Blue Card */}
              <div className="p-2.5 bg-blue-500 text-white rounded-xl shadow-2xs" id="footer-income-card">
                <span className="text-[9px] font-bold text-blue-105 uppercase tracking-widest block">{t.incomeCard}</span>
                <span className="text-sm font-black font-mono block mt-0.5">{formatCurrency(totalIncome)}</span>
              </div>

              {/* Expenses Red Card */}
              <div className="p-2.5 bg-rose-500 text-white rounded-xl shadow-2xs" id="footer-expenses-card">
                <span className="text-[9px] font-bold text-rose-105 uppercase tracking-widest block">{t.expensesCard}</span>
                <span className="text-sm font-black font-mono block mt-0.5">{formatCurrency(totalExpenses)}</span>
              </div>

              {/* Remaining Balance Green Card */}
              <div className={`p-2.5 text-white rounded-xl shadow-2xs ${
                remainingBalance >= 0 ? 'bg-emerald-500' : 'bg-amber-500'
              }`} id="footer-balance-card">
                <span className="text-[9px] font-bold text-white/95 uppercase tracking-widest block">{t.netBalanceCard}</span>
                <span className="text-sm font-black font-mono block mt-0.5">{formatCurrency(remainingBalance)}</span>
              </div>
            </div>
          )}

          {/* Navigation Bar */}
          <nav className="border-t border-slate-100 bg-white grid grid-cols-5 h-16" id="bottom-navbar">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onChangeTab(item.id)}
                  className={`flex flex-col items-center justify-center gap-1 relative cursor-pointer group transition-colors ${
                    isActive ? 'text-blue-600 font-bold' : 'text-slate-400 hover:text-slate-600'
                  }`}
                  id={`nav-item-${item.id}`}
                >
                  <Icon className={`w-5.5 h-5.5 transition-transform duration-250 ${
                    isActive ? 'scale-110 text-blue-600' : 'text-slate-400 group-hover:scale-105'
                  }`} />
                  <span className="text-[10px] tracking-tight leading-none text-center">{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-1 w-5 h-1 bg-blue-600 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

      </div>
    </div>
  );
}
