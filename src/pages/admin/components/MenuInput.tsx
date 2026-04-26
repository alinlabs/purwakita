import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { GambarInput } from './GambarInput';
import { StringListInput } from './StringListInput';
import { PriceInput } from './PriceInput';

export const MenuInput = ({ value, onChange, itemName = 'Menu' }: { value: any, onChange: (val: any) => void, itemName?: string }) => {
  let items: any[] = [];
  if (Array.isArray(value)) {
    items = value;
  } else if (typeof value === 'string' && value) {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        items = parsed;
      }
    } catch {}
  }

  const handleChange = (index: number, field: string, val: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: val };
    onChange(newItems);
  };

  const handleAdd = () => onChange([...items, { nama: '', gambar: [], deskripsi: '', ketersediaan: [], harga_normal: '', harga_promo: '' }]);
  
  const handleRemove = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    onChange(newItems);
  };

  return (
    <div className="space-y-4 w-full mt-2">
      {items.map((item, index) => (
        <div key={index} className="relative pb-6 mb-6 border-b border-slate-100 last:border-0 last:pb-0 last:mb-0">
          <div className="flex justify-between items-center mb-3">
            <span className="font-semibold text-sm text-slate-700 font-mono">{itemName} #{index + 1}</span>
            <button 
              type="button" 
              onClick={() => handleRemove(index)}
              className="text-rose-500 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-2 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-colors"
            >
              <Trash2 size={14} /> Hapus
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Nama {itemName}</label>
                <input type="text" value={item.nama || ''} onChange={(e) => handleChange(index, 'nama', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder={`Nama ${itemName.toLowerCase()}...`} />
             </div>
             
             <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Gambar {itemName}</label>
                <GambarInput value={item.gambar} onChange={(val) => handleChange(index, 'gambar', val)} />
             </div>
             
             <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Deskripsi</label>
                <textarea rows={2} value={item.deskripsi || ''} onChange={(e) => handleChange(index, 'deskripsi', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder={`Deskripsi ${itemName.toLowerCase()}...`} />
             </div>

             <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Harga Normal</label>
                <PriceInput value={item.harga_normal} onChange={(val) => handleChange(index, 'harga_normal', val ? Number(val) : 0)} placeholder="Harga normal..." />
             </div>
             
             <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Harga Promosi</label>
                <PriceInput value={item.harga_promo} onChange={(val) => handleChange(index, 'harga_promo', val ? Number(val) : 0)} placeholder="Harga promo..." />
             </div>

             <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Ketersediaan</label>
                <StringListInput value={item.ketersediaan} onChange={(val) => handleChange(index, 'ketersediaan', val)} itemName="Ketersediaan" placeholderPrefix="Waktu" />
             </div>
          </div>
        </div>
      ))}
      <button 
        type="button"
        onClick={handleAdd}
        className="w-full py-3 flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:text-purwa-green hover:border-purwa-green hover:bg-purwa-green/5 transition-all mt-4 bg-white"
      >
        <Plus size={16} /> Tambah {itemName} Baru
      </button>
    </div>
  );
};
