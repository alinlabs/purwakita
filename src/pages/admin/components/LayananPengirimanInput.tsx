import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { PriceInput } from './PriceInput';

export const LayananPengirimanInput = ({ value, onChange, itemName = 'Layanan Pengiriman' }: { value: any, onChange: (val: any) => void, itemName?: string }) => {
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

  const handleAdd = () => onChange([...items, { pihak: '', layanan: '', estimasi_pengiriman: '', estimasi_harga: 0 }]);
  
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
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Pihak Ekspedisi</label>
                <input type="text" value={item.pihak || ''} onChange={(e) => handleChange(index, 'pihak', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder="Contoh: jne, sicepat..." />
             </div>
             
             <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Layanan</label>
                <input type="text" value={item.layanan || ''} onChange={(e) => handleChange(index, 'layanan', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder="Contoh: Reguler, YES..." />
             </div>

             <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Estimasi Pengiriman</label>
                <input type="text" value={item.estimasi_pengiriman || ''} onChange={(e) => handleChange(index, 'estimasi_pengiriman', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder="Contoh: 2-3 hari..." />
             </div>
             
             <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Estimasi Harga</label>
                <PriceInput value={item.estimasi_harga} onChange={(val) => handleChange(index, 'estimasi_harga', val ? Number(val) : 0)} placeholder="Estimasi Harga..." />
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
