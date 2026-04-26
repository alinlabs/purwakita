import React from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';

interface ManajemenProdukProps {
  products: any[];
}

export function ManajemenProduk({ products }: ManajemenProdukProps) {
  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex justify-between items-center mb-2">
        <h4 className="font-bold text-slate-800 text-lg">Produk Anda</h4>
        <button className="bg-amber-500 text-white px-4 py-2 flex items-center gap-2 rounded-xl text-sm font-bold hover:bg-amber-600 transition-colors shadow-sm cursor-pointer">
          <Plus size={16} /> Tambah
        </button>
      </div>

      {products.map((product) => (
        <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 flex gap-4 relative group">
          <img src={product.image} alt={product.name} className="w-20 h-20 rounded-xl object-cover" />
          <div className="flex-1 min-w-0">
            <h5 className="font-bold text-slate-800 line-clamp-1">{product.name}</h5>
            <p className="text-purwa-green font-bold text-sm mb-2">{product.price}</p>
            <div className="flex gap-4 text-xs font-medium text-slate-500">
              <span>Stok: {product.stock}</span>
              <span>Terjual: {product.sales}</span>
            </div>
          </div>
          <div className="flex flex-col gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity justify-center pr-2">
             <button className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 cursor-pointer"><Edit2 size={14} /></button>
             <button className="w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 cursor-pointer"><Trash2 size={14} /></button>
          </div>
        </div>
      ))}
      
      {products.length === 0 && (
         <div className="p-8 text-center text-slate-500 bg-white rounded-2xl border border-slate-100 border-dashed">
            Belum ada produk di etalase Anda.
         </div>
      )}
    </div>
  );
}
