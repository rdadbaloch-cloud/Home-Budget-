import React, { useState } from 'react';
import { HandCoins, Plus, Trash2, Edit2, Check, X, User } from 'lucide-react';
import { BorrowedLoan } from '../types';
import { Language, translations } from '../utils/translations';

interface BorrowingScreenProps {
  loans: BorrowedLoan[];
  onAddLoan: (personName: string, amount: number, date: string) => void;
  onEditLoan: (id: string, personName: string, amount: number, date: string) => void;
  onDeleteLoan: (id: string) => void;
  lang: Language;
}

export default function BorrowingScreen({
  loans,
  onAddLoan,
  onEditLoan,
  onDeleteLoan,
  lang
}: BorrowingScreenProps) {
  const t = translations[lang];

  // Input form state
  const [personName, setPersonName] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(() => {
    // Default to current date in YYYY-MM-DD format
    return new Date().toISOString().split('T')[0];
  });
  const [error, setError] = useState('');

  // Editing state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPersonName, setEditPersonName] = useState('');
  const [editAmount, setEditAmount] = useState('');
  const [editDate, setEditDate] = useState('');

  // Filter state
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setError(t.errLoanAmount);
      return;
    }

    // Person name is optional, default to Anonymous
    const finalName = personName.trim() || t.anonymousSource;
    const finalDate = date || new Date().toISOString().split('T')[0];

    onAddLoan(finalName, parsedAmount, finalDate);
    setPersonName('');
    setAmount('');
    setDate(new Date().toISOString().split('T')[0]);
  };

  const startEdit = (loan: BorrowedLoan) => {
    setEditingId(loan.id);
    setEditPersonName(loan.personName === t.anonymousSource ? '' : loan.personName);
    setEditAmount(loan.amount.toString());
    setEditDate(loan.date);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditPersonName('');
    setEditAmount('');
    setEditDate('');
  };

  const handleEditSave = (id: string) => {
    const parsedAmount = parseFloat(editAmount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return;
    }

    const finalName = editPersonName.trim() || t.anonymousSource;
    const finalDate = editDate || new Date().toISOString().split('T')[0];

    onEditLoan(id, finalName, parsedAmount, finalDate);
    cancelEdit();
  };

  const totalBorrowed = loans.reduce((acc, curr) => acc + curr.amount, 0);

  const filteredLoans = loans.filter(loan => 
    loan.personName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in" id="borrowing-view">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-700 to-slate-500 rounded-2xl p-6 text-white shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-white/10 rounded-xl text-white">
            <HandCoins className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold">{t.borrowHeaderTitle}</h2>
            <p className="text-slate-200 text-xs mt-0.5">{t.borrowHeaderDesc}</p>
          </div>
        </div>

        <div className="mt-5 pt-5 border-t border-white/20 flex justify-between items-center">
          <span className="text-slate-200 text-xs font-semibold tracking-wider uppercase">{t.aggregateBorrowed}</span>
          <span className="text-2xl font-black text-white font-mono">
            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(totalBorrowed)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Container */}
        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl p-5" id="borrow-form-container">
          <h3 className="font-bold text-slate-800 text-base mb-1.5">{t.recordNewBorrowing}</h3>
          <p className="text-slate-400 text-xs mb-4">{t.borrowFormDesc}</p>

          <form onSubmit={handleAddSubmit} className="space-y-4">
            <div>
              <label htmlFor="borrow-person" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                {t.lenderNameLabel} <span className="text-slate-400 font-normal lowercase">{t.lenderOptional}</span>
              </label>
              <div className="relative">
                <span className={`absolute ${lang === 'ur' ? 'right-3.5' : 'left-3.5'} top-2.5 text-slate-400`}><User className="w-4 h-4" /></span>
                <input
                  id="borrow-person"
                  type="text"
                  placeholder={t.borrowNamePlaceholder}
                  value={personName}
                  onChange={(e) => setPersonName(e.target.value)}
                  className={`w-full ${lang === 'ur' ? 'pr-9 pl-3.5' : 'pl-9 pr-3.5'} py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:border-slate-500 focus:bg-white focus:outline-hidden transition-all text-slate-800`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="borrow-amount" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                {t.amountBorrowedLabel}
              </label>
              <div className="relative">
                <span className={`absolute ${lang === 'ur' ? 'right-3.5' : 'left-3.5'} top-2 text-slate-400 text-sm font-medium`}>$</span>
                <input
                  id="borrow-amount"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className={`w-full ${lang === 'ur' ? 'pr-8 pl-3.5' : 'pl-8 pr-3.5'} py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:border-slate-500 focus:bg-white focus:outline-hidden transition-all text-slate-800 font-mono`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="borrow-date" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                {t.dateBorrowingLabel}
              </label>
              <input
                id="borrow-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:border-slate-500 focus:bg-white focus:outline-hidden transition-all text-slate-800 font-mono"
              />
            </div>

            {error && (
              <p className="text-xs text-rose-500 font-medium" id="borrow-error-msg">{error}</p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-2"
              id="borrow-submit-btn"
            >
              <Plus className="w-4 h-4" /> {t.saveBorrowedEntryBtn}
            </button>
          </form>
        </div>

        {/* List Matrix Row */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-5" id="borrow-list-container">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-bold text-slate-800 text-base">{t.obligationListing}</h3>
              <p className="text-slate-400 text-xs">{t.obligationDesc}</p>
            </div>

            <div className="relative">
              <input
                type="text"
                placeholder={t.searchLenders}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-44 pl-3 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:border-slate-500 focus:bg-white focus:outline-hidden transition-colors text-slate-800"
              />
            </div>
          </div>

          <div className="overflow-x-auto text-xs">
            {filteredLoans.length > 0 ? (
              <table className="w-full text-start border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
                    <th className="py-2.5 px-3 text-start">{t.tableHeaderLentFrom}</th>
                    <th className="py-2.5 px-3 w-32 text-start">{t.tableHeaderAmount}</th>
                    <th className="py-2.5 px-3 w-32 text-start">{t.tableHeaderBorrowingDate}</th>
                    <th className="py-2.5 px-3 w-24 text-center">{t.tableHeaderActions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredLoans.map((loan) => {
                    const isEditing = editingId === loan.id;
                    return (
                      <tr key={loan.id} className="hover:bg-slate-50/50 transition-colors" id={`row-b-${loan.id}`}>
                        {/* Name Cell */}
                        <td className="py-3 px-3">
                          {isEditing ? (
                            <input
                              type="text"
                              value={editPersonName}
                              onChange={(e) => setEditPersonName(e.target.value)}
                              className="px-2 py-1 bg-white border border-slate-500 focus:border-slate-500 focus:outline-hidden w-full font-medium text-slate-800"
                            />
                          ) : (
                            <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                              <span className="max-w-[180px] truncate text-start" title={loan.personName}>
                                {loan.personName}
                              </span>
                            </div>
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
                                className={`pr-1 py-1 ${lang === 'ur' ? 'pr-4 pl-1' : 'pl-4'} bg-white border border-slate-500 focus:border-slate-500 focus:outline-hidden w-full font-semibold text-slate-800`}
                              />
                            </div>
                          ) : (
                            <span className="font-bold text-amber-700 block text-start">
                              {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(loan.amount)}
                            </span>
                          )}
                        </td>

                        {/* Date Cell */}
                        <td className="py-3 px-3 text-slate-400 font-mono text-start">
                          {isEditing ? (
                            <input
                              type="date"
                              value={editDate}
                              onChange={(e) => setEditDate(e.target.value)}
                              className="px-2 py-1 bg-white border border-slate-100 rounded focus:border-slate-500 focus:outline-hidden text-xs text-slate-700"
                            />
                          ) : (
                            <span>{loan.date}</span>
                          )}
                        </td>

                        {/* Actions Cell */}
                        <td className="py-3 px-3">
                          <div className="flex items-center justify-center gap-1.5">
                            {isEditing ? (
                              <>
                                <button
                                  onClick={() => handleEditSave(loan.id)}
                                  className="p-1 text-emerald-600 hover:bg-emerald-50 rounded transition-colors cursor-pointer"
                                  title={t.save}
                                  id={`btn-save-b-${loan.id}`}
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={cancelEdit}
                                  className="p-1 text-slate-400 hover:bg-slate-100 rounded transition-colors cursor-pointer"
                                  title={t.cancel}
                                  id={`btn-cancel-b-${loan.id}`}
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => startEdit(loan)}
                                  className="p-1 text-slate-500 hover:bg-slate-100 rounded transition-colors cursor-pointer"
                                  title={t.edit}
                                  id={`btn-edit-b-${loan.id}`}
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => onDeleteLoan(loan.id)}
                                  className="p-1 text-rose-500 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                                  title={t.delete}
                                  id={`btn-delete-b-${loan.id}`}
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
                {t.noLoansMatched}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
