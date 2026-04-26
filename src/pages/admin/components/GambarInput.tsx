import React from 'react';
import { Plus, Trash2, Image as ImageIcon } from 'lucide-react';

export const GambarInput = ({ value, onChange }: { value: any, onChange: (val: any) => void }) => {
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
        <div key={index} className="flex flex-col sm:flex-row gap-3 sm:items-start w-full">
          <div className="w-16 h-16 shrink-0 bg-slate-200 rounded-lg overflow-hidden border border-slate-300 flex items-center justify-center order-2 sm:order-1 mt-1 sm:mt-0">
            {item ? (
              <img src={item} alt={`Preview ${index}`} className="w-full h-full object-cover" onError={(e) => {
                // fallback if image breaks
                (e.target as HTMLImageElement).style.display = 'none';
                if (e.currentTarget.nextElementSibling) {
                  (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                }
              }} />
            ) : null}
            <div className="text-slate-400 hidden flex-col items-center justify-center w-full h-full" style={{ display: item ? 'none' : 'flex' }}>
               <ImageIcon size={20} />
            </div>
          </div>
          
          <div className="flex-1 flex gap-2 w-full order-1 sm:order-2">
            <input 
              type="text" 
              value={item} 
              onChange={(e) => handleChange(index, e.target.value)} 
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" 
              placeholder="https://example.com/image.jpg" 
            />
            <button 
              type="button" 
              onClick={() => handleRemove(index)}
              className="p-3 text-rose-500 bg-white border border-slate-200 hover:bg-rose-50 hover:border-rose-200 rounded-xl transition-colors shrink-0"
              title="Hapus gambar"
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
        <Plus size={16} /> Tambah Gambar
      </button>
    </div>
  );
};
