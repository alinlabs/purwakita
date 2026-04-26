import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

export const MetodePembayaranInput = ({ 
  value, 
  onChange, 
  itemName = 'Metode Pembayaran' 
}: { 
  value: any, 
  onChange: (val: any) => void,
  itemName?: string
}) => {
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

  const handleChange = (index: number, field: string, val: string) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: val };
    onChange(newItems);
  };

  const handleAdd = () => {
    onChange([...items, { jenis: '', provider: '', nomor: '', atas_nama: '' }]);
  };

  const handleRemove = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    onChange(newItems);
  };

  return (
    <div className="space-y-4 w-full mt-2">
      {items.map((item, index) => (
        <div key={index} className="flex gap-2 items-start relative flex-col sm:flex-row pb-4 mb-4 border-b border-slate-100 last:border-0 last:pb-0 last:mb-0">
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-sm text-slate-600 mb-1.5 font-medium">Jenis</label>
              <input 
                type="text" 
                value={item.jenis || ''} 
                onChange={(e) => handleChange(index, 'jenis', e.target.value)} 
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" 
                placeholder="cth: Bank Transfer" 
              />
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-1.5 font-medium">Provider</label>
              <input 
                type="text" 
                value={item.provider || ''} 
                onChange={(e) => handleChange(index, 'provider', e.target.value)} 
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" 
                placeholder="cth: BCA" 
              />
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-1.5 font-medium">Nomor</label>
              <input 
                type="text" 
                value={item.nomor || ''} 
                onChange={(e) => handleChange(index, 'nomor', e.target.value)} 
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" 
                placeholder="cth: 1234567890" 
              />
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-1.5 font-medium">Atas Nama</label>
              <input 
                type="text" 
                value={item.atas_nama || ''} 
                onChange={(e) => handleChange(index, 'atas_nama', e.target.value)} 
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" 
                placeholder="cth: John Doe" 
              />
            </div>
          </div>
          <button 
            type="button" 
            onClick={() => handleRemove(index)}
            className="p-3 mt-7 text-rose-500 bg-white border border-slate-200 hover:bg-rose-50 hover:border-rose-200 rounded-xl transition-colors shrink-0"
            title={`Hapus ${itemName.toLowerCase()}`}
          >
            <Trash2 size={18} />
          </button>
        </div>
      ))}
      <button 
        type="button"
        onClick={handleAdd}
        className="w-full py-3 flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:text-purwa-green hover:border-purwa-green hover:bg-purwa-green/5 transition-all mt-4 bg-white"
      >
        <Plus size={16} /> Tambah {itemName}
      </button>
    </div>
  );
};
