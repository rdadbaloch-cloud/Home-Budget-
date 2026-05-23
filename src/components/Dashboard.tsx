import { motion } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown, 
  HandCoins, 
  Scale, 
  ShoppingBag, 
  Receipt, 
  ArrowRight,
  Sparkles,
  RotateCcw,
  Plus,
  Trash2
} from 'lucide-react';
import { GroceryItem, ExtraExpense, IncomeSource, BorrowedLoan, TabType } from '../types';
import { Language, translations } from '../utils/translations';

interface DashboardProps {
  groceries: GroceryItem[];
  extraExpenses: ExtraExpense[];
  incomeSources: IncomeSource[];
  borrowedLoans: BorrowedLoan[];
  onNavigate: (tab: TabType) => void;
  onReset: () => void;
  onClear: () => void;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function Dashboard({
  groceries,
  extraExpenses,
  incomeSources,
  borrowedLoans,
  onNavigate,
  onReset,
  onClear,
  lang,
  onLanguageChange
}: DashboardProps) {
  const t = translations[lang];

  // Calculations
  const totalIncome = incomeSources.reduce((acc, curr) => acc + curr.amount, 0);
  const totalGrocery = groceries.reduce((acc, curr) => acc + curr.price, 0);
  const totalExtra = extraExpenses.reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpenses = totalGrocery + totalExtra;
  const totalBorrowed = borrowedLoans.reduce((acc, curr) => acc + curr.amount, 0);
  const remainingBalance = totalIncome - totalExpenses - totalBorrowed;

  // Recent Actions Combine
  const recentActivities: {
    id: string;
    type: 'grocery' | 'extra' | 'income' | 'borrowing';
    title: string;
    amount: number;
    date: string;
  }[] = [
    ...groceries.map(g => ({ id: g.id, type: 'grocery' as const, title: `${t.grocery}: ${g.name}`, amount: g.price, date: g.date })),
    ...extraExpenses.map(e => ({ id: e.id, type: 'extra' as const, title: `${t.extraLabel}: ${e.name}`, amount: e.amount, date: e.date })),
    ...incomeSources.map(i => ({ id: i.id, type: 'income' as const, title: `${t.incomeLabel}: ${i.sourceName}`, amount: i.amount, date: i.date })),
    ...borrowedLoans.map(b => ({ id: b.id, type: 'borrowing' as const, title: `${t.borrowedLabel}: ${b.personName}`, amount: b.amount, date: b.date }))
  ]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const expensePercentage = totalIncome > 0 ? (totalExpenses / totalIncome) * 105 : 0;
  const groceryRef = totalExpenses > 0 ? (totalGrocery / totalExpenses) * 100 : 0;
  const extraRef = totalExpenses > 0 ? (totalExtra / totalExpenses) * 100 : 0;

  return (
    <div className="space-y-6 animate-fade-in" id="dashboard-view">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-xs border border-blue-50">
        <div>
          <span className="text-blue-600 font-semibold text-sm tracking-wider uppercase flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 fill-blue-100" /> {t.liveHouseholdBudget}
          </span>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight mt-0.5">{t.budgetOverviewDashboard}</h2>
          <p className="text-slate-500 text-sm mt-1">{t.dashboardDesc}</p>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={onReset}
            className="px-3.5 py-1.5 bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-blue-700 font-medium text-xs rounded-lg border border-slate-200 hover:border-blue-200 transition-colors flex items-center gap-1.5 cursor-pointer"
            title="Reset to demo sample data"
            id="btn-reset-data"
          >
            <RotateCcw className="w-3.5 h-3.5" /> {t.demoBtn}
          </button>
          <button 
            onClick={onClear}
            className="px-3.5 py-1.5 bg-slate-50 hover:bg-rose-50 text-slate-600 hover:text-rose-600 font-medium text-xs rounded-lg border border-slate-200 hover:border-rose-200 transition-colors flex items-center gap-1.5 cursor-pointer"
            title="Wipe database to start clean"
            id="btn-clear-all"
          >
            {t.resetCleanBtn}
          </button>
        </div>
      </div>

      {/* Main Budget Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Income Card - Blue Theme */}
        <motion.div 
          whileHover={{ y: -2 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="bg-blue-600 rounded-2xl p-5 text-white shadow-md flex flex-col justify-between relative overflow-hidden h-[135px]"
          id="card-total-income"
        >
          <div className="absolute right-0 top-0 translate-x-3 -translate-y-3 opacity-10 pointer-events-none">
            <TrendingUp className="w-28 h-28" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-blue-100 text-xs font-semibold tracking-wider uppercase">{t.incomeCard}</span>
            <span className="p-1.5 bg-blue-500/30 rounded-lg text-blue-100">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>
          <div>
            <h3 className="text-2xl font-bold leading-none tracking-tight">
              {formatCurrency(totalIncome)}
            </h3>
            <p className="text-blue-200 text-xs mt-1.5">{t.totalIncomeDesc}</p>
          </div>
        </motion.div>

        {/* Expenses Card - Red/Light Red Theme */}
        <motion.div 
          whileHover={{ y: -2 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="bg-rose-50 border border-rose-100 rounded-2xl p-5 shadow-xs flex flex-col justify-between relative overflow-hidden h-[135px]"
          id="card-total-expenses"
        >
          <div className="absolute right-0 top-0 translate-x-3 -translate-y-3 opacity-5 pointer-events-none">
            <TrendingDown className="w-28 h-28 text-rose-600" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-rose-600 text-xs font-semibold tracking-wider uppercase">{t.expensesCard}</span>
            <span className="p-1.5 bg-rose-100 rounded-lg text-rose-600">
              <TrendingDown className="w-4 h-4" />
            </span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-rose-700 leading-none tracking-tight">
              {formatCurrency(totalExpenses)}
            </h3>
            <div className="flex items-center justify-between text-rose-500 text-xs mt-1.5">
              <span>{t.totalExpensesDesc}</span>
              {totalIncome > 0 && (
                <span className="font-semibold bg-rose-105 text-rose-700 px-1.5 py-0.5 rounded text-[10px]" dir="ltr">
                  {expensePercentage.toFixed(0)}% {t.ofIncome}
                </span>
              )}
            </div>
          </div>
        </motion.div>

        {/* Borrowed / Loans Card - Slate/Gray theme */}
        <motion.div 
          whileHover={{ y: -2 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between relative overflow-hidden h-[135px]"
          id="card-total-borrowed"
        >
          <div className="absolute right-0 top-0 translate-x-3 -translate-y-3 opacity-5 pointer-events-none">
            <HandCoins className="w-28 h-28 text-slate-600" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-semibold tracking-wider uppercase">{t.borrowedCard}</span>
            <span className="p-1.5 bg-slate-100 rounded-lg text-slate-600">
              <HandCoins className="w-4 h-4" />
            </span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800 leading-none tracking-tight">
              {formatCurrency(totalBorrowed)}
            </h3>
            <p className="text-slate-400 text-xs mt-1.5">{t.loansRepayment}</p>
          </div>
        </motion.div>

        {/* Net Remaining Balance - Green Theme */}
        <motion.div 
          whileHover={{ y: -2 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className={`rounded-2xl p-5 shadow-sm flex flex-col justify-between relative overflow-hidden h-[135px] border ${
            remainingBalance >= 0 
              ? 'bg-emerald-500 text-white border-emerald-400' 
              : 'bg-amber-500 text-white border-amber-400'
          }`}
          id="card-remaining-balance"
        >
          <div className="absolute right-0 top-0 translate-x-3 -translate-y-3 opacity-10 pointer-events-none">
            <Scale className="w-28 h-28" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white/80 text-xs font-semibold tracking-wider uppercase">{t.balance}</span>
            <span className="p-1.5 bg-white/20 rounded-lg text-white">
              <Scale className="w-4 h-4" />
            </span>
          </div>
          <div>
            <h3 className="text-2xl font-bold leading-none tracking-tight">
              {formatCurrency(remainingBalance)}
            </h3>
            <p className="text-white/95 text-xs font-medium mt-1.5 font-sans">
              {remainingBalance >= 0 ? t.safeSurplus : t.deficitRisk}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Secondary Row: Mini Visualizer & Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Expense Split & Budget Tracker */}
        <div className="col-span-1 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between" id="dashboard-breakdown">
          <div>
            <h3 className="font-bold text-slate-800 text-base mb-1">{t.expenseBreakdown}</h3>
            <p className="text-slate-400 text-xs mb-4">{t.breakdownDesc}</p>
          </div>
          
          <div className="space-y-4">
            {totalExpenses > 0 ? (
              <div>
                <div className="flex h-5 w-full rounded-lg overflow-hidden gap-1 mb-3">
                  {totalGrocery > 0 && (
                    <div 
                      style={{ width: `${groceryRef}%` }}
                      className="bg-blue-500 h-full cursor-pointer hover:bg-blue-600 transition-colors"
                      title={`${t.groceries}: ${formatCurrency(totalGrocery)}`}
                    />
                  )}
                  {totalExtra > 0 && (
                    <div 
                      style={{ width: `${extraRef}%` }}
                      className="bg-rose-500 h-full cursor-pointer hover:bg-rose-600 transition-colors"
                      title={`${t.extra}: ${formatCurrency(totalExtra)}`}
                    />
                  )}
                </div>
                
                <div className="space-y-2 mt-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 font-medium text-slate-600">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> {t.groceries}
                    </span>
                    <span className="text-slate-800 font-semibold">{formatCurrency(totalGrocery)} ({groceryRef.toFixed(0)}%)</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 font-medium text-slate-600">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> {t.extra}
                    </span>
                    <span className="text-slate-800 font-semibold">{formatCurrency(totalExtra)} ({extraRef.toFixed(0)}%)</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 text-slate-400 text-sm">
                {t.noExpensesYet}
              </div>
            )}

            <div className="border-t border-slate-100 pt-4">
              <div className="flex justify-between items-center text-xs text-slate-500">
                <span>{t.savingsRate}</span>
                <span className={`font-semibold ${totalIncome > 0 && remainingBalance > 0 ? 'text-emerald-600' : 'text-slate-600'}`}>
                  {totalIncome > 0 ? `${((remainingBalance / totalIncome) * 100).toFixed(0)}%` : '0%'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Categories Quick Navigation Shortcuts */}
        <div className="col-span-1 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between" id="dashboard-shortcuts">
          <div>
            <h3 className="font-bold text-slate-800 text-base mb-1">{t.quickActions}</h3>
            <p className="text-slate-400 text-xs mb-4">{t.quickActionsDesc}</p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button 
              onClick={() => onNavigate('grocery')}
              className="flex flex-col items-start p-3 bg-blue-50 hover:bg-blue-100 rounded-xl border border-blue-100 transition-all text-start cursor-pointer group"
              id="goto-grocery"
            >
              <div className="p-1.5 bg-blue-500 rounded-lg text-white mb-2 group-hover:scale-105 transition-transform">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <span className="text-slate-800 font-bold text-xs">{t.groceryEntry}</span>
              <span className="text-slate-500 text-[10px] mt-0.5">{t.groceryEntryDesc}</span>
            </button>

            <button 
              onClick={() => onNavigate('extra')}
              className="flex flex-col items-start p-3 bg-rose-50 hover:bg-rose-100 rounded-xl border border-rose-100 transition-all text-start cursor-pointer group"
              id="goto-extra"
            >
              <div className="p-1.5 bg-rose-500 rounded-lg text-white mb-2 group-hover:scale-105 transition-transform">
                <Receipt className="w-4 h-4" />
              </div>
              <span className="text-slate-800 font-bold text-xs">{t.extraExpense}</span>
              <span className="text-slate-500 text-[10px] mt-0.5">{t.extraExpenseDesc}</span>
            </button>

            <button 
              onClick={() => onNavigate('income')}
              className="flex flex-col items-start p-3 bg-emerald-50 hover:bg-emerald-100 rounded-xl border border-emerald-100 transition-all text-start cursor-pointer group"
              id="goto-income"
            >
              <div className="p-1.5 bg-emerald-500 rounded-lg text-white mb-2 group-hover:scale-105 transition-transform">
                <TrendingUp className="w-4 h-4" />
              </div>
              <span className="text-slate-800 font-bold text-xs">{t.manageIncome}</span>
              <span className="text-slate-500 text-[10px] mt-0.5">{t.manageIncomeDesc}</span>
            </button>

            <button 
              onClick={() => onNavigate('borrowing')}
              className="flex flex-col items-start p-3 bg-amber-50 hover:bg-amber-100 rounded-xl border border-amber-100 transition-all text-start cursor-pointer group"
              id="goto-borrow"
            >
              <div className="p-1.5 bg-amber-500 rounded-lg text-white mb-2 group-hover:scale-105 transition-transform">
                <HandCoins className="w-4 h-4" />
              </div>
              <span className="text-slate-800 font-bold text-xs">{t.loansBorrowed}</span>
              <span className="text-slate-500 text-[10px] mt-0.5">{t.loansBorrowedDesc}</span>
            </button>
          </div>
        </div>

        {/* Recent Transactions list */}
        <div className="col-span-1 bg-white border border-slate-200 rounded-2xl p-5" id="dashboard-recent">
          <h3 className="font-bold text-slate-800 text-base mb-1">{t.recentLogs}</h3>
          <p className="text-slate-400 text-xs mb-3">{t.recentLogsDesc}</p>
          
          <div className="space-y-2 max-h-[175px] overflow-y-auto pr-1">
            {recentActivities.length > 0 ? (
              recentActivities.map((act) => {
                const isIncome = act.type === 'income';
                return (
                  <div 
                    key={act.id} 
                    className="flex justify-between items-center p-2 rounded-lg bg-slate-50 hover:bg-slate-100/80 border border-slate-100 text-xs transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <div className={`p-1 rounded ${
                        act.type === 'grocery' ? 'bg-blue-100 text-blue-600' :
                        act.type === 'extra' ? 'bg-rose-100 text-rose-600' :
                        act.type === 'borrowing' ? 'bg-amber-100 text-amber-600' :
                        'bg-emerald-100 text-emerald-600'
                      }`}>
                        {act.type === 'grocery' ? <ShoppingBag className="w-3.5 h-3.5" /> :
                         act.type === 'extra' ? <Receipt className="w-3.5 h-3.5" /> :
                         act.type === 'borrowing' ? <HandCoins className="w-3.5 h-3.5" /> :
                         <TrendingUp className="w-3.5 h-3.5" />}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-700 leading-tight line-clamp-1 text-start">{act.title}</p>
                        <span className="text-[10px] text-slate-400 font-mono block text-start">{act.date}</span>
                      </div>
                    </div>
                    <span className={`font-bold ${isIncome ? 'text-emerald-600' : 'text-slate-700'}`}>
                      {isIncome ? '+' : '-'}{formatCurrency(act.amount)}
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-6 text-slate-400 text-sm">
                {t.noActiveRecordsDemo}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* App Settings & System Controls Panel */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 mt-6" id="dashboard-settings-panel">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-800 text-base mb-1">{t.settingsTitle}</h3>
            <p className="text-slate-400 text-xs">{t.settingsDesc}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Language Picker Toggle Selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-600">{t.selectLanguage}:</span>
              <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                <button
                  type="button"
                  onClick={() => onLanguageChange('en')}
                  className={`px-3 py-1 text-xs font-bold rounded-md transition-all cursor-pointer ${
                    lang === 'en'
                      ? 'bg-blue-600 text-white shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                  id="settings-lng-en"
                >
                  🇬🇧 English
                </button>
                <button
                  type="button"
                  onClick={() => onLanguageChange('ur')}
                  className={`px-3 py-1 text-xs font-bold rounded-md transition-all cursor-pointer ${
                    lang === 'ur'
                      ? 'bg-blue-600 text-white shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                  id="settings-lng-ur"
                >
                  🇵🇰 اردو (Urdu)
                </button>
              </div>
            </div>

            {/* Clear All Data Button */}
            <button
              type="button"
              onClick={onClear}
              className="px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 hover:border-rose-300 font-bold text-xs rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
              id="settings-clear-all-data-btn"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t.clearAllData}</span>
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
