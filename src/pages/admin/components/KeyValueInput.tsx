import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

export const KeyValueInput = ({ value, onChange }: { value: any, onChange: (val: any) => void }) => {
  let items: { key: string, value: string }[] = [];
  
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    items = Object.entries(value).map(([k, v]) => ({ key: k, value: String(v) }));
  } else if (typeof value === 'string' && value) {
    try {
      const parsed = JSON.parse(value);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        items = Object.entries(parsed).map(([k, v]) => ({ key: k, value: String(v) }));
      }
    } catch {}
  }

  const handleChange = (index: number, field: 'key' | 'value', val: string) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: val };
    
    // transform back to object
    const newObj: Record<string, string> = {};
    newItems.forEach(item => {
      if (item.key.trim() !== '') {
        newObj[item.key.trim()] = item.value;
      }
    });
    onChange(newObj);
  };

  const handleAdd = () => {
    const newItems = [...items, { key: `Label Baru ${items.length + 1}`, value: '' }];
    const newObj: Record<string, string> = {};
    newItems.forEach(item => {
      if (item.key.trim() !== '') {
        newObj[item.key.trim()] = item.value;
      }
    });
    onChange(newObj);
  };

  const handleRemove = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    const newObj: Record<string, string> = {};
    newItems.forEach(item => {
      if (item.key.trim() !== '') {
        newObj[item.key.trim()] = item.value;
      }
    });
    onChange(newObj);
  };

  return (
    <div className="space-y-3 w-full mt-2">
      {items.map((item, index) => (
        <div key={index} className="flex gap-2 items-start">
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
               <label className="block text-sm text-slate-600 mb-1.5 font-medium">Label</label>
               <input 
                 type="text" 
                 value={item.key} 
                 onChange={(e) => handleChange(index, 'key', e.target.value)} 
                 className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" 
                 placeholder="Contoh: Jam Buka" 
               />
            </div>
            <div>
               <label className="block text-sm text-slate-600 mb-1.5 font-medium">Keterangan</label>
               <input 
                 type="text" 
                 value={item.value} 
                 onChange={(e) => handleChange(index, 'value', e.target.value)} 
                 className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" 
                 placeholder="Contoh: 08:00 - 17:00" 
               />
            </div>
          </div>
          <div className="pt-5">
             <button 
               type="button" 
               onClick={() => handleRemove(index)}
               className="p-3 mt-1 text-rose-500 bg-white border border-slate-200 hover:bg-rose-50 hover:border-rose-200 rounded-xl transition-colors shrink-0"
               title="Hapus informasi"
             >
               <Trash2 size={18} />
             </button>
          </div>
        </div>
      ))}
      <button 
        type="button"
        onClick={handleAdd}
        className="w-full py-3 flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:text-purwa-green hover:border-purwa-green hover:bg-purwa-green/5 transition-all mt-4 bg-white"
      >
        <Plus size={16} /> Tambah Informasi
      </button>
    </div>
  );
};
