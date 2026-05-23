import React, { useState } from 'react';
import { Receipt, Plus, Trash2, Edit2, Check, X, Tag } from 'lucide-react';
import { ExtraExpense } from '../types';
import { Language, translations } from '../utils/translations';

interface ExtraExpensesScreenProps {
  expenses: ExtraExpense[];
  onAddExpense: (name: string, amount: number) => void;
  onEditExpense: (id: string, name: string, amount: number) => void;
  onDeleteExpense: (id: string) => void;
  lang: Language;
}

export default function ExtraExpensesScreen({
  expenses,
  onAddExpense,
  onEditExpense,
  onDeleteExpense,
  lang
}: ExtraExpensesScreenProps) {
  const t = translations[lang];

  const EXPENSE_PRESETS = [
    { value: t.p_childrenPocketMoney, icon: '👦' },
    { value: t.p_schoolFees, icon: '📚' },
    { value: t.p_schoolVan, icon: '🚐' },
    { value: t.p_medical, icon: '💊' },
    { value: t.p_utility, icon: '🔌' },
    { value: t.p_other, icon: '📝' }
  ];

  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  // Inline edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editAmount, setEditAmount] = useState('');

  // Query search
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError(t.errExtraName);
      return;
    }

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      setError(t.errAmountPos);
      return;
    }

    onAddExpense(name.trim(), amountNum);
    setName('');
    setAmount('');
  };

  const selectPreset = (presetName: string) => {
    setName(presetName);
  };

  const startEdit = (expense: ExtraExpense) => {
    setEditingId(expense.id);
    setEditName(expense.name);
    setEditAmount(expense.amount.toString());
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName('');
    setEditAmount('');
  };

  const handleEditSave = (id: string) => {
    if (!editName.trim()) return;
    const amountNum = parseFloat(editAmount);
    if (isNaN(amountNum) || amountNum <= 0) return;

    onEditExpense(id, editName.trim(), amountNum);
    cancelEdit();
  };

  const totalExtraExpense = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const filteredExpenses = expenses.filter(exp => 
    exp.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in" id="extra-expense-view">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-rose-600 to-amber-500 rounded-2xl p-6 text-white shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-white/10 rounded-xl text-white">
            <Receipt className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold">{t.extraHeaderTitle}</h2>
            <p className="text-rose-100 text-xs mt-0.5">{t.extraHeaderDesc}</p>
          </div>
        </div>

        <div className="mt-5 pt-5 border-t border-white/20 flex justify-between items-center">
          <span className="text-rose-100 text-xs font-semibold tracking-wider uppercase">{t.autoCalculatedExtra}</span>
          <span className="text-2xl font-black text-white font-mono">
            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(totalExtraExpense)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Column */}
        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl p-5" id="extra-form-container">
          <h3 className="font-bold text-slate-800 text-base mb-1.5">{t.addExtraCost}</h3>
          <p className="text-slate-400 text-xs mb-4">{t.extraFormDesc}</p>

          {/* Preset Buttons */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {EXPENSE_PRESETS.map((preset) => (
              <button
                type="button"
                key={preset.value}
                onClick={() => selectPreset(preset.value)}
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-all flex items-center gap-1 ${
                  name === preset.value
                    ? 'bg-rose-50 border-rose-300 text-rose-700 font-bold shadow-2xs'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>{preset.icon}</span> <span>{preset.value.split(' ')[0]}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleAddSubmit} className="space-y-4">
            <div>
              <label htmlFor="extra-expense-name" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                {t.expenseNameLabel}
              </label>
              <input
                id="extra-expense-name"
                type="text"
                placeholder={t.extraNamePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:border-rose-500 focus:bg-white focus:outline-hidden transition-all text-slate-800"
              />
            </div>

            <div>
              <label htmlFor="extra-expense-amount" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                {t.costAmountLabel}
              </label>
              <div className="relative">
                <span className={`absolute ${lang === 'ur' ? 'right-3.5' : 'left-3.5'} top-2 text-slate-400 text-sm font-medium`}>$</span>
                <input
                  id="extra-expense-amount"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className={`w-full ${lang === 'ur' ? 'pr-8 pl-3.5' : 'pl-8 pr-3.5'} py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:border-rose-500 focus:bg-white focus:outline-hidden transition-all text-slate-800 font-mono`}
                />
              </div>
            </div>

            {error && (
              <p className="text-xs text-rose-500 font-medium" id="extra-error-msg">{error}</p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-2"
              id="extra-submit-btn"
            >
              <Plus className="w-4 h-4" /> {t.addExpenseBtn}
            </button>
          </form>
        </div>

        {/* Existing List Column */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-5" id="extra-list-container">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-bold text-slate-800 text-base">{t.expenseLogbook}</h3>
              <p className="text-slate-400 text-xs">{t.expenseLogbookDesc}</p>
            </div>

            <div className="relative">
              <input
                type="text"
                placeholder={t.searchExtra}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-44 pl-3 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:border-rose-500 focus:bg-white focus:outline-hidden transition-colors text-slate-800"
              />
            </div>
          </div>

          <div className="overflow-x-auto text-xs">
            {filteredExpenses.length > 0 ? (
              <table className="w-full text-start border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
                    <th className="py-2.5 px-3 text-start">{t.tableHeaderExpenseName}</th>
                    <th className="py-2.5 px-3 w-32 text-start">{t.tableHeaderAmount}</th>
                    <th className="py-2.5 px-3 w-28 text-start">{t.tableHeaderDateLogged}</th>
                    <th className="py-2.5 px-3 w-24 text-center">{t.tableHeaderActions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredExpenses.map((expense) => {
                    const isEditing = editingId === expense.id;
                    return (
                      <tr key={expense.id} className="hover:bg-slate-50/50 transition-colors" id={`row-e-${expense.id}`}>
                        {/* Name Column */}
                        <td className="py-3 px-3">
                          {isEditing ? (
                            <input
                              type="text"
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              className="px-2 py-1 bg-white border border-slate-200 rounded-md focus:border-rose-500 focus:outline-hidden w-full font-medium text-slate-800"
                            />
                          ) : (
                            <span className="font-semibold text-slate-700 max-w-[200px] truncate block text-start" title={expense.name}>
                              {expense.name}
                            </span>
                          )}
                        </td>

                        {/* Amount Column */}
                        <td className="py-3 px-3 font-mono">
                          {isEditing ? (
                            <div className="relative">
                              <span className={`absolute ${lang === 'ur' ? 'right-1.5' : 'left-1.5'} top-1 text-slate-400`}>$</span>
                              <input
                                type="number"
                                step="0.01"
                                value={editAmount}
                                onChange={(e) => setEditAmount(e.target.value)}
                                className={`pr-1 py-1 ${lang === 'ur' ? 'pr-4 pl-1' : 'pl-4'} bg-white border border-slate-200 rounded-md focus:border-rose-500 focus:outline-hidden w-full font-semibold text-slate-800`}
                              />
                            </div>
                          ) : (
                            <span className="font-bold text-rose-600 block text-start">
                              {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(expense.amount)}
                            </span>
                          )}
                        </td>

                        {/* Date Column */}
                        <td className="py-3 px-3 text-slate-400 font-mono text-start">
                          {expense.date}
                        </td>

                        {/* Action Column */}
                        <td className="py-3 px-3">
                          <div className="flex items-center justify-center gap-1.5">
                            {isEditing ? (
                              <>
                                <button
                                  onClick={() => handleEditSave(expense.id)}
                                  className="p-1 text-emerald-600 hover:bg-emerald-50 rounded transition-colors cursor-pointer"
                                  title={t.save}
                                  id={`btn-save-e-${expense.id}`}
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={cancelEdit}
                                  className="p-1 text-slate-400 hover:bg-slate-100 rounded transition-colors cursor-pointer"
                                  title={t.cancel}
                                  id={`btn-cancel-e-${expense.id}`}
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => startEdit(expense)}
                                  className="p-1 text-slate-500 hover:bg-slate-100 rounded transition-colors cursor-pointer"
                                  title={t.edit}
                                  id={`btn-edit-e-${expense.id}`}
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => onDeleteExpense(expense.id)}
                                  className="p-1 text-rose-500 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                                  title={t.delete}
                                  id={`btn-delete-e-${expense.id}`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <div className="text-center py-10 bg-slate-50 rounded-xl border border-slate-100 text-slate-400 font-medium">
                {t.noExtraMatched}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
