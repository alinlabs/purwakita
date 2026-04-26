import React from 'react';
import { Plus, Trash2, Star, ShieldCheck, ShieldAlert } from 'lucide-react';

export const TestimoniInput = ({ value, onChange }: { value: any, onChange: (val: any) => void }) => {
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

  const handleAdd = () => onChange([...items, { tanggal: new Date().toISOString().split('T')[0], id_pengguna: '', penilaian: 5, ulasan: '', terlindungi: false }]);
  const handleRemove = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    onChange(newItems);
  };

  return (
    <div className="space-y-4 w-full mt-2">
      {items.map((item, index) => (
        <div key={index} className="relative pb-6 mb-6 border-b border-slate-100 last:border-0 last:pb-0 last:mb-0">
          <div className="flex justify-between items-center mb-3">
            <span className="font-semibold text-sm text-slate-700 font-mono">#{index + 1}</span>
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
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Tanggal</label>
                <input type="date" value={item.tanggal || ''} onChange={(e) => handleChange(index, 'tanggal', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" />
             </div>
             <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">ID Pengguna</label>
                <input type="text" value={item.id_pengguna || ''} onChange={(e) => handleChange(index, 'id_pengguna', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder="Contoh: USR-001" />
             </div>
             
             <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Ulasan</label>
                <textarea rows={3} value={item.ulasan || ''} onChange={(e) => handleChange(index, 'ulasan', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder="Tuliskan ulasan..." />
             </div>

             <div className="flex flex-col justify-center">
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex gap-1 items-center">
                  <Star size={12} className="text-amber-500 fill-amber-500" /> Penilaian (1 - 5)
                </label>
                <div className="flex items-center gap-3">
                  <input type="range" min="1" max="5" value={item.penilaian || 5} onChange={(e) => handleChange(index, 'penilaian', parseInt(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500" />
                  <span className="font-bold text-slate-700 w-6 text-center">{item.penilaian || 5}</span>
                </div>
             </div>

             <div className="flex flex-col justify-center">
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex gap-1 items-center">
                  Status Terlindungi
                </label>
                <label className="flex items-center cursor-pointer">
                  <div className="relative">
                    <input type="checkbox" className="sr-only" checked={!!item.terlindungi} onChange={(e) => handleChange(index, 'terlindungi', e.target.checked)} />
                    <div className={`block w-10 h-6 rounded-full transition-colors ${item.terlindungi ? 'bg-purwa-green' : 'bg-slate-300'}`}></div>
                    <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${item.terlindungi ? 'transform translate-x-4' : ''}`}></div>
                  </div>
                  <div className="ml-3 text-sm font-semibold flex items-center gap-1.5">
                    {item.terlindungi ? (
                      <span className="text-purwa-green flex items-center gap-1"><ShieldCheck size={16} /> Ya</span>
                    ) : (
                      <span className="text-slate-500 flex items-center gap-1"><ShieldAlert size={16} /> Tidak</span>
                    )}
                  </div>
                </label>
             </div>
          </div>
        </div>
      ))}
      <button 
        type="button"
        onClick={handleAdd}
        className="w-full py-3 flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:text-purwa-green hover:border-purwa-green hover:bg-purwa-green/5 transition-all mt-4 bg-white"
      >
        <Plus size={16} /> Tambah Testimoni Baru
      </button>
    </div>
  );
};
