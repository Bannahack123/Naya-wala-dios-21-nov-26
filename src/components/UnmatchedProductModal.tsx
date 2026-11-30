import React, { useState } from 'react';
import { Sparkles, Plus, Link2, X, Check, Trash2, AlertTriangle, PackagePlus } from 'lucide-react';
import {
  MASTER_PRODUCTS,
  MasterProduct,
  addCustomMasterProduct,
  addCustomProductAlias
} from '../data/masterProducts';
import { UnmatchedProductItem } from '../parsers/common';

interface Props {
  isOpen: boolean;
  items: UnmatchedProductItem[];
  onClose: () => void;
  onResolved: (item: UnmatchedProductItem, resolvedProduct: MasterProduct) => void;
  onDismissItem: (item: UnmatchedProductItem) => void;
}

export const UnmatchedProductModal: React.FC<Props> = ({
  isOpen,
  items,
  onClose,
  onResolved,
  onDismissItem
}) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [mode, setMode] = useState<'NEW' | 'LINK'>('NEW');

  const currentItem = items[selectedIdx] || items[0];

  const suggestedPts = currentItem && currentItem.qty > 0 && currentItem.value
    ? Number((currentItem.value / currentItem.qty).toFixed(2))
    : 0;
  const suggestedPtr = suggestedPts > 0 ? Number((suggestedPts / 0.9).toFixed(2)) : 0;

  const [newName, setNewName] = useState('');
  const [newPack, setNewPack] = useState('1x10');
  const [newPts, setNewPts] = useState('');
  const [newPtr, setNewPtr] = useState('');
  const [newKeywords, setNewKeywords] = useState('');
  const [linkSn, setLinkSn] = useState<number>(MASTER_PRODUCTS[0]?.sn || 1);
  const [linkSearch, setLinkSearch] = useState('');

  React.useEffect(() => {
    if (!currentItem) return;
    const ptsGuess = currentItem.qty > 0 && currentItem.value
      ? (currentItem.value / currentItem.qty).toFixed(2)
      : '0';
    const ptrGuess = Number(ptsGuess) > 0 ? (Number(ptsGuess) / 0.9).toFixed(2) : '0';
    setNewName(currentItem.rawName.trim().toUpperCase());
    setNewPack('1x10');
    setNewPts(ptsGuess);
    setNewPtr(ptrGuess);
    setNewKeywords(currentItem.rawName.trim().toUpperCase());
  }, [currentItem?.rawName, selectedIdx]);

  if (!isOpen || items.length === 0 || !currentItem) return null;

  const filteredMasters = MASTER_PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(linkSearch.toLowerCase()) ||
    String(p.sn).includes(linkSearch)
  );

  const handleCreateNew = () => {
    if (!newName.trim()) return;
    const created = addCustomMasterProduct({
      name: newName,
      pack: newPack || '1x10',
      pts: parseFloat(newPts) || 0,
      ptr: parseFloat(newPtr) || 0,
      keywords: [
        currentItem.rawName,
        ...newKeywords.split(',').map(s => s.trim()).filter(Boolean)
      ]
    });
    onResolved(currentItem, created);
    setSelectedIdx(0);
  };

  const handleLinkExisting = () => {
    const target = MASTER_PRODUCTS.find(p => p.sn === linkSn);
    if (!target) return;
    addCustomProductAlias(currentItem.rawName, target.sn);
    onResolved(currentItem, target);
    setSelectedIdx(0);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-amber-500/40 rounded-3xl max-w-2xl w-full p-6 shadow-2xl shadow-amber-950/40 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
          <div className="flex items-center gap-3">
            <span className="p-2.5 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/40">
              <PackagePlus size={22} />
            </span>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                Smart New / Unmatched Product Add-on
                <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full font-mono">
                  {items.length} Pending
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                CBO / Statement se aaye naye product ko 1-Click me Master me add karein ya purane SKU se link karein
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white cursor-pointer p-1">
            <X size={20} />
          </button>
        </div>

        {/* Queue Pills */}
        {items.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {items.map((it, idx) => (
              <button
                key={`${it.rawName}_${idx}`}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  idx === selectedIdx
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                {it.rawName} ({it.qty})
              </button>
            ))}
          </div>
        )}

        {/* Current Item Summary */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle size={13} /> Detected Product Name
            </div>
            <div className="text-sm font-extrabold text-white mt-0.5">{currentItem.rawName}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Source: {currentItem.source}</div>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
              <span className="text-slate-400">Qty: </span>
              <span className="text-cyan-400 font-bold">{currentItem.qty}</span>
            </div>
            {currentItem.value !== undefined && currentItem.value > 0 && (
              <div className="bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                <span className="text-slate-400">Auto PTS: </span>
                <span className="text-emerald-400 font-bold">₹{suggestedPts.toFixed(2)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Mode Toggle */}
        <div className="grid grid-cols-2 gap-2 mb-5">
          <button
            type="button"
            onClick={() => setMode('NEW')}
            className={`py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition cursor-pointer ${
              mode === 'NEW'
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-lg shadow-emerald-600/20'
                : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            <Plus size={15} /> Add as New Master Product
          </button>
          <button
            type="button"
            onClick={() => setMode('LINK')}
            className={`py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition cursor-pointer ${
              mode === 'LINK'
                ? 'bg-cyan-600 text-white border-cyan-500 shadow-lg shadow-cyan-600/20'
                : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            <Link2 size={15} /> Link to Existing Product
          </button>
        </div>

        {mode === 'NEW' ? (
          <div className="space-y-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Master Product Name</label>
                <input
                  type="text"
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Pack</label>
                <input
                  type="text"
                  value={newPack}
                  onChange={e => setNewPack(e.target.value)}
                  placeholder="1x10"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">PTS Rate (₹)</label>
                <input
                  type="number"
                  step="0.01"
                  value={newPts}
                  onChange={e => setNewPts(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-emerald-300 font-mono focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">PTR Rate (₹)</label>
                <input
                  type="number"
                  step="0.01"
                  value={newPtr}
                  onChange={e => setNewPtr(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-amber-300 font-mono focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Match Keywords (comma separated)</label>
              <input
                type="text"
                value={newKeywords}
                onChange={e => setNewKeywords(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => { onDismissItem(currentItem); setSelectedIdx(0); }}
                className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-rose-300 text-xs font-semibold rounded-xl transition cursor-pointer flex items-center gap-1.5"
              >
                <Trash2 size={14} /> Ignore / Skip
              </button>
              <button
                type="button"
                onClick={handleCreateNew}
                className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-xs font-bold rounded-xl shadow-lg transition cursor-pointer flex items-center gap-2"
              >
                <Sparkles size={15} /> Save New Product & Apply Qty
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Search Existing Master Product</label>
              <input
                type="text"
                placeholder="Type product name or SN..."
                value={linkSearch}
                onChange={e => setLinkSearch(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white mb-2 focus:outline-none focus:border-cyan-500"
              />
              <select
                value={linkSn}
                onChange={e => setLinkSn(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-cyan-300 font-semibold focus:outline-none focus:border-cyan-500"
              >
                {filteredMasters.map(p => (
                  <option key={p.sn} value={p.sn}>
                    #{p.sn} — {p.name} (PTS ₹{p.pts.toFixed(2)})
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => { onDismissItem(currentItem); setSelectedIdx(0); }}
                className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-rose-300 text-xs font-semibold rounded-xl transition cursor-pointer flex items-center gap-1.5"
              >
                <Trash2 size={14} /> Ignore / Skip
              </button>
              <button
                type="button"
                onClick={handleLinkExisting}
                className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold rounded-xl shadow-lg transition cursor-pointer flex items-center gap-2"
              >
                <Check size={15} /> Link Alias & Apply Qty
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
