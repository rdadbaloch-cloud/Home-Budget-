import React, { useState } from 'react';
import { ShoppingBag, Plus, Trash2, Edit2, Check, X, Calendar, DollarSign, ListFilter } from 'lucide-react';
import { GroceryItem } from '../types';
import { Language, translations } from '../utils/translations';

interface GroceryScreenProps {
  items: GroceryItem[];
  onAddItem: (name: string, price: number) => void;
  onEditItem: (id: string, name: string, price: number) => void;
  onDeleteItem: (id: string) => void;
  lang: Language;
}

export default function GroceryScreen({
  items,
  onAddItem,
  onEditItem,
  onDeleteItem,
  lang
}: GroceryScreenProps) {
  const t = translations[lang];

  // Add item form state
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');

  // Inline edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editPrice, setEditPrice] = useState('');

  // Query search
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError(t.errGroceryName);
      return;
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      setError(t.errPricePos);
      return;
    }

    onAddItem(name.trim(), priceNum);
    setName('');
    setPrice('');
  };

  const startEdit = (item: GroceryItem) => {
    setEditingId(item.id);
    setEditName(item.name);
    setEditPrice(item.price.toString());
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName('');
    setEditPrice('');
  };

  const handleEditSave = (id: string) => {
    if (!editName.trim()) {
      return;
    }
    const priceNum = parseFloat(editPrice);
    if (isNaN(priceNum) || priceNum <= 0) {
      return;
    }

    onEditItem(id, editName.trim(), priceNum);
    cancelEdit();
  };

  // Auto-calculated total grocery expense
  const totalGroceryExpense = items.reduce((acc, curr) => acc + curr.price, 0);

  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in" id="grocery-view">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-sky-500 rounded-2xl p-6 text-white shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-white/10 rounded-xl text-white">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold">{t.groceryTitle}</h2>
            <p className="text-blue-100 text-xs mt-0.5">{t.groceryHeaderDesc}</p>
          </div>
        </div>

        <div className="mt-5 pt-5 border-t border-white/20 flex justify-between items-center">
          <span className="text-blue-100 text-xs font-semibold tracking-wider uppercase">{t.currentTotalGrocery}</span>
          <span className="text-2xl font-black text-white font-mono">
            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(totalGroceryExpense)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Form Column */}
        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl p-5" id="grocery-form-container">
          <h3 className="font-bold text-slate-800 text-base mb-1.5">{t.addNewItem}</h3>
          <p className="text-slate-400 text-xs mb-4">{t.groceryFormDesc}</p>

          <form onSubmit={handleAddSubmit} className="space-y-4">
            <div>
              <label htmlFor="grocery-name" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                {t.itemNameLabel}
              </label>
              <input
                id="grocery-name"
                type="text"
                placeholder={t.groceryNamePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:bg-white focus:outline-hidden transition-all text-slate-800"
              />
            </div>

            <div>
              <label htmlFor="grocery-price" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                {t.priceLabel}
              </label>
              <div className="relative">
                <span className={`absolute ${lang === 'ur' ? 'right-3.5' : 'left-3.5'} top-2 text-slate-400 text-sm font-medium`}>$</span>
                <input
                  id="grocery-price"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className={`w-full ${lang === 'ur' ? 'pr-8 pl-3.5' : 'pl-8 pr-3.5'} py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:bg-white focus:outline-hidden transition-all text-slate-800 font-mono`}
                />
              </div>
            </div>

            {error && (
              <p className="text-xs text-rose-500 font-medium" id="grocery-error-msg">{error}</p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-2"
              id="grocery-submit-btn"
            >
              <Plus className="w-4 h-4" /> {t.addToListBtn}
            </button>
          </form>
        </div>

        {/* Current Items List Column */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-5" id="grocery-list-container">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-bold text-slate-800 text-base">{t.shoppingCatalog}</h3>
              <p className="text-slate-400 text-xs">{t.catalogDesc}</p>
            </div>

            {/* Simple Search Filter */}
            <div className="relative">
              <input
                type="text"
                placeholder={t.searchGrocery}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-44 pl-3 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:border-blue-500 focus:bg-white focus:outline-hidden transition-colors text-slate-800"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            {filteredItems.length > 0 ? (
              <table className="w-full text-start border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
                    <th className="py-2.5 px-3 text-start">{t.tableHeaderItemName}</th>
                    <th className="py-2.5 px-3 w-32 text-start">{t.tableHeaderPrice}</th>
                    <th className="py-2.5 px-3 w-28 text-start">{t.tableHeaderDateAdded}</th>
                    <th className="py-2.5 px-3 w-24 text-center">{t.tableHeaderActions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredItems.map((item) => {
                    const isEditing = editingId === item.id;
                    return (
                      <tr key={item.id} className="hover:bg-slate-50/50 transition-colors" id={`row-g-${item.id}`}>
                        {/* Name Cell */}
                        <td className="py-3 px-3">
                          {isEditing ? (
                            <input
                              type="text"
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              className="px-2 py-1 bg-white border border-slate-200 rounded-md focus:border-blue-500 focus:outline-hidden w-full font-medium text-slate-800"
                            />
                          ) : (
                            <span className="font-semibold text-slate-700 max-w-[200px] truncate block text-start" title={item.name}>
                              {item.name}
                            </span>
                          )}
                        </td>

                        {/* Price Cell */}
                        <td className="py-3 px-3 font-mono">
                          {isEditing ? (
                            <div className="relative">
                              <span className={`absolute ${lang === 'ur' ? 'right-1.5' : 'left-1.5'} top-1 text-slate-400`}>$</span>
                              <input
                                type="number"
                                step="0.01"
                                value={editPrice}
                                onChange={(e) => setEditPrice(e.target.value)}
                                className={`pr-1 py-1 ${lang === 'ur' ? 'pr-4 pl-1' : 'pl-4'} bg-white border border-slate-200 rounded-md focus:border-blue-500 focus:outline-hidden w-full font-semibold text-slate-800`}
                              />
                            </div>
                          ) : (
                            <span className="font-bold text-slate-800 block text-start">
                              {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(item.price)}
                            </span>
                          )}
                        </td>

                        {/* Date Added Cell */}
                        <td className="py-3 px-3 text-slate-400 font-mono text-start">
                          {item.date}
                        </td>

                        {/* Actions Cell */}
                        <td className="py-3 px-3">
                          <div className="flex items-center justify-center gap-1.5">
                            {isEditing ? (
                              <>
                                <button
                                  onClick={() => handleEditSave(item.id)}
                                  className="p-1 text-emerald-600 hover:bg-emerald-50 rounded transition-colors cursor-pointer"
                                  title={t.save}
                                  id={`btn-save-g-${item.id}`}
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={cancelEdit}
                                  className="p-1 text-slate-400 hover:bg-slate-100 rounded transition-colors cursor-pointer"
                                  title={t.cancel}
                                  id={`btn-cancel-g-${item.id}`}
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => startEdit(item)}
                                  className="p-1 text-slate-500 hover:bg-slate-100 rounded transition-colors cursor-pointer"
                                  title={t.edit}
                                  id={`btn-edit-g-${item.id}`}
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => onDeleteItem(item.id)}
                                  className="p-1 text-rose-500 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                                  title={t.delete}
                                  id={`btn-delete-g-${item.id}`}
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
                {t.noGroceryMatched}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
