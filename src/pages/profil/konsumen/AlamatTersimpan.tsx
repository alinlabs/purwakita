import React, { useState } from 'react';
import { MapPin, Plus, Edit2, Trash2, Check, X } from 'lucide-react';

interface AlamatTersimpanProps {
  addresses: any[];
  setAddresses: (data: any[]) => void;
}

export function AlamatTersimpan({ addresses, setAddresses }: AlamatTersimpanProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [temp, setTemp] = useState({ label: '', address: '', isPrimary: false });

  const handleSave = () => {
    if (isAdding) {
      const newAddr = { ...temp, id: Date.now() };
      let newAddresses = [...addresses];
      if (temp.isPrimary) {
        newAddresses = newAddresses.map(a => ({ ...a, isPrimary: false }));
      }
      setAddresses([...newAddresses, newAddr]);
      setIsAdding(false);
    } else if (editingId !== null) {
      let newAddresses = addresses.map(a => {
        if (a.id === editingId) return { ...a, ...temp };
        return a;
      });
      if (temp.isPrimary) {
        newAddresses = newAddresses.map(a => a.id === editingId ? a : { ...a, isPrimary: false });
      }
      setAddresses(newAddresses);
      setEditingId(null);
    }
  };

  const handleDelete = (id: number) => setAddresses(addresses.filter(a => a.id !== id));

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
      {!isAdding && editingId === null && (
        <button 
          onClick={() => { setIsAdding(true); setTemp({ label: '', address: '', isPrimary: false }); }}
          className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-purwa-green/30 text-purwa-green font-bold bg-purwa-green/5 py-4 rounded-xl hover:bg-purwa-green/10 transition-colors cursor-pointer"
        >
          <Plus size={20} /> Tambah Alamat Baru
        </button>
      )}

      {(isAdding || editingId !== null) && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h4 className="font-bold text-slate-800 mb-4">{isAdding ? 'Tambah Alamat' : 'Edit Alamat'}</h4>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-500 mb-1.5 block">Label Alamat (Contoh: Rumah, Kantor)</label>
              <input type="text" value={temp.label} onChange={e => setTemp({...temp, label: e.target.value})} className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg p-3 outline-none focus:border-purwa-green" />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 mb-1.5 block">Alamat Lengkap</label>
              <textarea value={temp.address} onChange={e => setTemp({...temp, address: e.target.value})} className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg p-3 outline-none focus:border-purwa-green min-h-[80px]" />
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={temp.isPrimary} onChange={e => setTemp({...temp, isPrimary: e.target.checked})} className="w-4 h-4 text-purwa-green rounded focus:ring-purwa-green accent-purwa-green" />
              <span className="text-sm font-medium text-slate-700">Jadikan sebagai alamat utama</span>
            </label>
            <div className="flex gap-3 justify-end pt-4 border-t border-slate-100 mt-2">
              <button 
                onClick={() => { setIsAdding(false); setEditingId(null); }}
                className="px-4 py-2 text-sm font-bold text-slate-500 bg-slate-200 hover:bg-slate-300 rounded-lg cursor-pointer"
              >Batal</button>
              <button onClick={handleSave} className="px-4 py-2 flex items-center gap-2 text-sm font-bold text-white bg-purwa-green hover:bg-purwa-green-dark rounded-lg cursor-pointer">
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}

      {addresses.map((addr) => (
        <div key={addr.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 relative group transition-all duration-300 hover:shadow-md">
          {addr.isPrimary && (
            <span className="absolute top-5 right-5 text-[10px] bg-purwa-green/10 text-purwa-green font-bold px-2 py-1 rounded-md uppercase tracking-wider">Utama</span>
          )}
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0 text-emerald-500">
               <MapPin size={20} />
            </div>
            <div className="flex-1">
              <p className="font-bold text-slate-800 mb-1">{addr.label}</p>
              <p className="text-sm text-slate-600 leading-relaxed pr-8">{addr.address}</p>
              
              <div className="flex gap-4 mt-4 pt-4 border-t border-slate-50 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => {
                    setTemp({ label: addr.label, address: addr.address, isPrimary: addr.isPrimary });
                    setEditingId(addr.id);
                    setIsAdding(false);
                  }}
                  className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:text-blue-700 cursor-pointer"
                >
                  <Edit2 size={14} /> Edit
                </button>
                <button 
                  onClick={() => handleDelete(addr.id)}
                  className="text-xs font-bold text-red-500 flex items-center gap-1 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 size={14} /> Hapus
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
