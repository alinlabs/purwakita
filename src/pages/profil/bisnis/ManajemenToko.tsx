import React, { useState } from 'react';
import { Store, MapPin, Edit2, Check, X } from 'lucide-react';

interface ManajemenTokoProps {
  storeInfo: any;
  setStoreInfo: (data: any) => void;
}

export function ManajemenToko({ storeInfo, setStoreInfo }: ManajemenTokoProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempStore, setTempStore] = useState(storeInfo);

  const handleSave = () => {
    setStoreInfo(tempStore);
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden p-6 relative animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex items-center justify-between mb-6">
        <h4 className="font-bold text-slate-800 text-lg">Profil Toko / Bisnis</h4>
        {!isEditing ? (
          <button 
            onClick={() => { setIsEditing(true); setTempStore(storeInfo); }}
            className="text-sm font-bold text-amber-500 flex items-center gap-1 hover:underline cursor-pointer"
          >
            <Edit2 size={16} /> Edit Data
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={() => setIsEditing(false)} className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 cursor-pointer"><X size={16} /></button>
            <button onClick={handleSave} className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white hover:bg-amber-600 cursor-pointer"><Check size={16} /></button>
          </div>
        )}
      </div>

      <div className="space-y-6">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0 text-slate-500">
             <Store size={20} />
          </div>
          <div className="flex-1">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Nama Toko</p>
             {isEditing ? (
               <input type="text" value={tempStore.name} onChange={e => setTempStore({...tempStore, name: e.target.value})} className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg p-2 outline-none focus:border-amber-500" />
             ) : (
               <p className="text-sm text-slate-800 font-medium">{storeInfo.name}</p>
             )}
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0 text-slate-500">
             <Store size={20} />
          </div>
          <div className="flex-1">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Deskripsi Bisnis</p>
             {isEditing ? (
               <textarea value={tempStore.description} onChange={e => setTempStore({...tempStore, description: e.target.value})} className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg p-2 outline-none focus:border-amber-500 min-h-[80px]" />
             ) : (
               <p className="text-sm text-slate-800 font-medium leading-relaxed">{storeInfo.description}</p>
             )}
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0 text-slate-500">
             <MapPin size={20} />
          </div>
          <div className="flex-1">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Alamat Utama Toko</p>
             {isEditing ? (
               <textarea value={tempStore.address} onChange={e => setTempStore({...tempStore, address: e.target.value})} className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg p-2 outline-none focus:border-amber-500 min-h-[80px]" />
             ) : (
               <p className="text-sm text-slate-800 font-medium leading-relaxed">{storeInfo.address}</p>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}
