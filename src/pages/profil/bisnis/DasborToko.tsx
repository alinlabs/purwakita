import React from 'react';
import { Store, RefreshCw, TrendingUp, Package, ShoppingBag } from 'lucide-react';

interface DasborTokoProps {
  storeInfo: any;
  toggleBusinessMode: () => void;
  productsCount: number;
  setActiveTab: (val: string) => void;
}

export function DasborToko({ storeInfo, toggleBusinessMode, productsCount, setActiveTab }: DasborTokoProps) {
  return (
    <div className="space-y-6">
      <div className="bg-slate-800 rounded-2xl shadow-sm overflow-hidden p-6 text-white relative animate-in fade-in slide-in-from-bottom-2 duration-300">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="flex justify-between items-start mb-6">
          <div className="relative z-10">
            <span className="inline-block px-3 py-1 bg-amber-500/20 text-amber-400 text-[10px] font-bold rounded-full mb-3 uppercase tracking-wider border border-amber-500/20">Akun Bisnis Aktif</span>
            <h4 className="font-bold text-xl mb-1">{storeInfo.name}</h4>
          </div>
          <button 
            onClick={toggleBusinessMode}
            className="relative z-10 bg-white/10 text-white px-3 py-1.5 justify-center rounded-lg font-medium text-xs hover:bg-white/20 transition-colors flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw size={14} /> Kembali ke Personal
          </button>
        </div>
        
        <div className="grid grid-cols-2 gap-4 relative z-10">
           <div className="p-4 bg-white/10 rounded-xl border border-white/5">
             <div className="flex items-center gap-2 text-slate-300 mb-2">
               <TrendingUp size={16} /> 
               <p className="text-xs font-medium">Pendapatan Bulan Ini</p>
             </div>
             <p className="text-xl md:text-2xl font-bold text-white">Rp 4.500.000</p>
           </div>
           <div className="p-4 bg-white/10 rounded-xl border border-white/5">
             <div className="flex items-center gap-2 text-slate-300 mb-2">
               <Store size={16} /> 
               <p className="text-xs font-medium">Kunjungan Toko</p>
             </div>
             <p className="text-xl md:text-2xl font-bold text-white">1.245</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300 delay-75">
        <div onClick={() => setActiveTab('Pesanan Masuk')} className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-3 cursor-pointer hover:shadow-md hover:border-amber-500/30 transition-all">
          <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center relative">
             <Package size={28} />
             <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full text-xs font-bold text-white flex items-center justify-center border-2 border-white">2</span>
          </div>
          <span className="text-slate-700 font-bold text-sm">Pesanan Baru</span>
        </div>
        <div onClick={() => setActiveTab('Kelola Produk')} className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-3 cursor-pointer hover:shadow-md hover:border-amber-500/30 transition-all">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center">
             <ShoppingBag size={28} />
          </div>
          <span className="text-slate-700 font-bold text-sm">Etalase ({productsCount})</span>
        </div>
      </div>
    </div>
  );
}
