import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

export const StringListInput = ({ 
  value, 
  onChange, 
  itemName = 'Item', 
  placeholderPrefix = 'Item' 
}: { 
  value: any, 
  onChange: (val: any) => void,
  itemName?: string,
  placeholderPrefix?: string
}) => {
  let items: string[] = [];
  if (Array.isArray(value)) {
    items = value;
  } else if (typeof value === 'string' && value) {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        items = parsed;
      } else {
        items = [value];
      }
    } catch {
      items = [value];
    }
  }

  const handleChange = (index: number, val: string) => {
    const newItems = [...items];
    newItems[index] = val;
    onChange(newItems);
  };

  const handleAdd = () => onChange([...items, '']);
  const handleRemove = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    onChange(newItems);
  };

  return (
    <div className="space-y-3 w-full mt-2">
      {items.map((item, index) => (
        <div key={index} className="flex gap-2">
          <input 
            type="text" 
            value={item} 
            onChange={(e) => handleChange(index, e.target.value)} 
            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" 
            placeholder={`${placeholderPrefix} ke-${index + 1}...`} 
          />
          <button 
            type="button" 
            onClick={() => handleRemove(index)}
            className="p-3 text-rose-500 bg-white border border-slate-200 hover:bg-rose-50 hover:border-rose-200 rounded-xl transition-colors shrink-0"
            title={`Hapus ${itemName.toLowerCase()}`}
          >
            <Trash2 size={18} />
          </button>
        </div>
      ))}
      <button 
        type="button"
        onClick={handleAdd}
        className="w-full py-3 flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:text-purwa-green hover:border-purwa-green hover:bg-purwa-green/5 transition-all mt-2 bg-white"
      >
        <Plus size={16} /> Tambah {itemName}
      </button>
    </div>
  );
};
