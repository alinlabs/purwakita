import React from 'react';
import { Package } from 'lucide-react';
import { cn } from '../../../lib/utils';

interface PesananMasukProps {
  incomingOrders: any[];
}

export function PesananMasuk({ incomingOrders }: PesananMasukProps) {
  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <h4 className="font-bold text-slate-800 text-lg mb-2">Pesanan Pelanggan</h4>
      
      {incomingOrders.map((order) => (
        <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
           <div className="flex justify-between items-center mb-4 border-b border-slate-50 pb-3">
             <div className="flex items-center gap-2">
               <Package size={16} className="text-slate-400" />
               <span className="text-xs font-bold text-slate-500">{order.id}</span>
             </div>
             <span className={cn(
               "text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider",
               order.status === 'Baru' ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"
             )}>
               {order.status}
             </span>
           </div>
           
           <div className="mb-4">
             <p className="font-bold text-slate-800">{order.title}</p>
             <div className="flex justify-between items-end mt-1">
               <p className="text-sm text-slate-500">Pembeli: <span className="font-medium text-slate-700">{order.customer}</span></p>
               <p className="font-bold text-purwa-green">{order.total}</p>
             </div>
           </div>
           
           <div className="flex gap-3">
             {order.status === 'Baru' && (
                <button className="flex-1 bg-amber-500 text-white font-bold py-2.5 rounded-xl text-sm hover:bg-amber-600 transition-colors shadow-sm cursor-pointer">
                  Proses Pesanan
                </button>
             )}
             <button className="flex-1 bg-white border border-slate-200 text-slate-700 font-bold py-2.5 rounded-xl text-sm hover:bg-slate-50 transition-colors cursor-pointer">
               Detail
             </button>
           </div>
        </div>
      ))}
      
      {incomingOrders.length === 0 && (
         <div className="p-8 text-center text-slate-500 bg-white rounded-2xl border border-slate-100 border-dashed">
            Belum ada pesanan masuk.
         </div>
      )}
    </div>
  );
}
