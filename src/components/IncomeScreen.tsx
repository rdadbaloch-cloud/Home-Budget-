import React, { useState } from 'react';
import { TrendingUp, Plus, Trash2, Edit2, Check, X, ArrowUpRight } from 'lucide-react';
import { IncomeSource } from '../types';
import { Language, translations } from '../utils/translations';

interface IncomeScreenProps {
  incomes: IncomeSource[];
  onAddIncome: (sourceName: string, amount: number) => void;
  onEditIncome: (id: string, sourceName: string, amount: number) => void;
  onDeleteIncome: (id: string) => void;
  lang: Language;
}

export default function IncomeScreen({
  incomes,
  onAddIncome,
  onEditIncome,
  onDeleteIncome,
  lang
}: IncomeScreenProps) {
  const t = translations[lang];

  const INCOME_PRESETS = [
    { value: t.p_salary, icon: '💼' },
    { value: t.p_freelancing, icon: '💻' },
    { value: t.p_dividend, icon: '📈' },
    { value: t.p_dailyWage, icon: '🏪' },
    { value: t.p_rental, icon: '🏠' }
  ];

  const [sourceName, setSourceName] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  // Editing state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editSourceName, setEditSourceName] = useState('');
  const [editAmount, setEditAmount] = useState('');

  // Filter state
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!sourceName.trim()) {
      setError(t.errIncomeName);
      return;
    }

    const value = parseFloat(amount);
    if (isNaN(value) || value <= 0) {
      setError(t.errAmountPos);
      return;
    }

    onAddIncome(sourceName.trim(), value);
    setSourceName('');
    setAmount('');
  };

  const selectPreset = (presetLabel: string) => {
    setSourceName(presetLabel);
  };

  const startEdit = (income: IncomeSource) => {
    setEditingId(income.id);
    setEditSourceName(income.sourceName);
    setEditAmount(income.amount.toString());
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditSourceName('');
    setEditAmount('');
  };

  const handleEditSave = (id: string) => {
    if (!editSourceName.trim()) return;
    const value = parseFloat(editAmount);
    if (isNaN(value) || value <= 0) return;

    onEditIncome(id, editSourceName.trim(), value);
    cancelEdit();
  };

  const totalIncome = incomes.reduce((acc, curr) => acc + curr.amount, 0);

  const filteredIncomes = incomes.filter(inc => 
    inc.sourceName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in" id="income-view">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-700 to-sky-600 rounded-2xl p-6 text-white shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-white/10 rounded-xl text-white">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold">{t.incomeHeaderTitle}</h2>
            <p className="text-blue-100 text-xs mt-0.5">{t.incomeHeaderDesc}</p>
          </div>
        </div>

        <div className="mt-5 pt-5 border-t border-white/20 flex justify-between items-center">
          <span className="text-blue-100 text-xs font-semibold tracking-wider uppercase">{t.autoCalculatedIncome}</span>
          <span className="text-2xl font-black text-white font-mono">
            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(totalIncome)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Column */}
        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl p-5" id="income-form-container">
          <h3 className="font-bold text-slate-800 text-base mb-1.5">{t.recordIncome}</h3>
          <p className="text-slate-400 text-xs mb-4">{t.incomeFormDesc}</p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {INCOME_PRESETS.map((preset) => (
              <button
                type="button"
                key={preset.value}
                onClick={() => selectPreset(preset.value)}
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-all flex items-center gap-1 ${
                  sourceName === preset.value
                    ? 'bg-blue-50 border-blue-300 text-blue-700 font-bold shadow-2xs'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>{preset.icon}</span> <span>{preset.value.split(' ')[0]}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleAddSubmit} className="space-y-4">
            <div>
              <label htmlFor="income-source-name" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                {t.incomeSourceNameLabel}
              </label>
              <input
                id="income-source-name"
                type="text"
                placeholder={t.incomeNamePlaceholder}
                value={sourceName}
                onChange={(e) => setSourceName(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:bg-white focus:outline-hidden transition-all text-slate-800"
              />
            </div>

            <div>
              <label htmlFor="income-amount" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                {t.incomeAmountLabel}
              </label>
              <div className="relative">
                <span className={`absolute ${lang === 'ur' ? 'right-3.5' : 'left-3.5'} top-2 text-slate-400 text-sm font-medium`}>$</span>
                <input
                  id="income-amount"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className={`w-full ${lang === 'ur' ? 'pr-8 pl-3.5' : 'pl-8 pr-3.5'} py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:bg-white focus:outline-hidden transition-all text-slate-800 font-mono`}
                />
              </div>
            </div>

            {error && (
              <p className="text-xs text-rose-500 font-medium" id="income-error-msg">{error}</p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-2"
              id="income-submit-btn"
            >
              <Plus className="w-4 h-4" /> {t.addIncomeBtn}
            </button>
          </form>
        </div>

        {/* List Column */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-5" id="income-list-container">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-bold text-slate-800 text-base">{t.incomeStreamRegistry}</h3>
              <p className="text-slate-400 text-xs">{t.incomeStreamDesc}</p>
            </div>

            <div className="relative">
              <input
                type="text"
                placeholder={t.searchIncome}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-44 pl-3 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:border-blue-500 focus:bg-white focus:outline-hidden transition-colors text-slate-800"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            {filteredIncomes.length > 0 ? (
              <table className="w-full text-start border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
                    <th className="py-2.5 px-3 text-start">{t.tableHeaderEarningSource}</th>
                    <th className="py-2.5 px-3 w-32 text-start">{t.tableHeaderValueAmount}</th>
                    <th className="py-2.5 px-3 w-28 text-start">{t.tableHeaderDateRecorded}</th>
                    <th className="py-2.5 px-3 w-24 text-center">{t.tableHeaderActions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredIncomes.map((income) => {
                    const isEditing = editingId === income.id;
                    return (
                      <tr key={income.id} className="hover:bg-slate-50/50 transition-colors" id={`row-i-${income.id}`}>
                        {/* Name Cell */}
                        <td className="py-3 px-3">
                          {isEditing ? (
                            <input
                              type="text"
                              value={editSourceName}
                              onChange={(e) => setEditSourceName(e.target.value)}
                              className="px-2 py-1 bg-white border border-slate-200 rounded-md focus:border-blue-500 focus:outline-hidden w-full font-medium text-slate-800"
                            />
                          ) : (
                            <span className="font-semibold text-slate-700 max-w-[200px] truncate block text-start" title={income.sourceName}>
                              {income.sourceName}
                            </span>
                          )}
                        </td>

                        {/* Amount Cell */}
                        <td className="py-3 px-3 font-mono">
                          {isEditing ? (
                            <div className="relative">
                              <span className={`absolute ${lang === 'ur' ? 'right-1.5' : 'left-1.5'} top-1 text-slate-400`}>$</span>
                              <input
                                type="number"
                                step="0.01"
                                value={editAmount}
                                onChange={(e) => setEditAmount(e.target.value)}
                                className={`pr-1 py-1 ${lang === 'ur' ? 'pr-4 pl-1' : 'pl-4'} bg-white border border-slate-200 rounded-md focus:border-blue-500 focus:outline-hidden w-full font-semibold text-slate-800`}
                              />
                            </div>
                          ) : (
                            <span className="font-bold text-blue-600 block text-start">
                              {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(income.amount)}
                            </span>
                          )}
                        </td>

                        {/* Date Cell */}
                        <td className="py-3 px-3 text-slate-400 font-mono text-start">
                          {income.date}
                        </td>

                        {/* Actions Cell */}
                        <td className="py-3 px-3">
                          <div className="flex items-center justify-center gap-1.5">
                            {isEditing ? (
                              <>
                                <button
                                  onClick={() => handleEditSave(income.id)}
                                  className="p-1 text-emerald-600 hover:bg-emerald-50 rounded transition-colors cursor-pointer"
                                  title={t.save}
                                  id={`btn-save-i-${income.id}`}
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={cancelEdit}
                                  className="p-1 text-slate-400 hover:bg-slate-100 rounded transition-colors cursor-pointer"
                                  title={t.cancel}
                                  id={`btn-cancel-i-${income.id}`}
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => startEdit(income)}
                                  className="p-1 text-slate-500 hover:bg-slate-100 rounded transition-colors cursor-pointer"
                                  title={t.edit}
                                  id={`btn-edit-i-${income.id}`}
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => onDeleteIncome(income.id)}
                                  className="p-1 text-rose-500 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                                  title={t.delete}
                                  id={`btn-delete-i-${income.id}`}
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
                {t.noIncomeMatched}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
