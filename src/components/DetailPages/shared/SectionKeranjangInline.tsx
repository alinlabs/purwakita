import React, { useEffect, useState } from 'react';
import { ShoppingBag, Minus, Plus, Trash2, ChevronRight } from 'lucide-react';
import { cn } from '../../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import ResponsiveModal from './ResponsiveModal';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  variant?: string;
  image?: string;
  originalPrice?: number;
  description?: string;
}

interface CartViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

function CartItemRow({ item, onUpdateQuantity, onRemove }: { item: CartItem, onUpdateQuantity: (id: string, qty: number) => void, onRemove: (id: string) => void }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, height: 0, marginTop: 0, marginBottom: 0, overflow: 'hidden' }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="flex gap-3 p-3 rounded-2xl bg-white border border-slate-100 shadow-sm"
    >
      <div className="relative shrink-0">
        <img 
          src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=200&auto=format&fit=crop'} 
          alt={item.name} 
          className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-xl shadow-xs border border-slate-200/60 bg-white"
        />
        {(item.originalPrice && item.originalPrice > item.price) ? (
           <div className="absolute -top-2 -left-2 bg-red-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-md border border-white shadow-xs">
             -{Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}%
           </div>
        ) : null}
      </div>
      
      <div className="flex flex-col flex-1 min-w-0 justify-between">
        <div>
           <h3 className="font-bold text-slate-800 text-sm md:text-[15px] leading-tight line-clamp-2 mb-1">{item.name}</h3>
           {item.variant && <span className="inline-block px-1.5 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded mb-1">{item.variant}</span>}
           
           {item.description && (
              <div className="text-[11px] text-slate-500 mb-2">
                 <span className={cn("transition-all duration-300 block", isExpanded ? "whitespace-pre-line" : "line-clamp-2")} style={{wordBreak: "break-word"}}>
                    {item.description}
                 </span>
                 <button 
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="text-amber-600 font-bold hover:underline mt-0.5 inline-flex items-center"
                 >
                   {isExpanded ? 'Sembunyikan' : 'Selengkapnya'} 
                   <ChevronRight size={10} className={cn("ml-0.5 transition-transform duration-300", isExpanded && "rotate-90")} />
                 </button>
              </div>
           )}
        </div>
        
        <div className="flex items-end justify-between mt-1 gap-2">
           <div className="flex flex-col items-start gap-0.5">
              {item.originalPrice && item.originalPrice > item.price && (
                 <span className="text-[10px] text-slate-400 line-through font-bold leading-none">Rp {item.originalPrice.toLocaleString('id-ID')}</span>
              )}
              <span className="font-black text-[#5C4C3C] text-sm md:text-base leading-none">
                Rp {item.price.toLocaleString('id-ID')}
              </span>
           </div>

           <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200/60 rounded-lg p-0.5 shadow-xs shrink-0">
             <button 
               onClick={() => item.quantity > 1 ? onUpdateQuantity(item.id, item.quantity - 1) : onRemove(item.id)}
               className="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-white hover:text-amber-700 rounded-md transition-all shadow-sm"
             >
               {item.quantity <= 1 ? <Trash2 size={12} className="text-red-500" /> : <Minus size={12} />}
             </button>
             <span className="w-5 text-center font-bold text-slate-900 text-xs">{item.quantity}</span>
             <button 
               onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
               className="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-white hover:text-amber-700 rounded-md transition-all shadow-sm"
             >
               <Plus size={12} />
             </button>
           </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function CartViewModal({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemove,
  onCheckout
}: CartViewModalProps) {
  const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const maxDiscountObj = items.reduce((acc, item) => {
    if (item.originalPrice && item.originalPrice > item.price) {
       const discount = item.originalPrice - item.price;
       const pct = Math.round((discount / item.originalPrice) * 100);
       acc.totalSavings += (discount * item.quantity);
       if (pct > acc.maxPct) acc.maxPct = pct;
    }
    return acc;
  }, { totalSavings: 0, maxPct: 0 });

  const footerContent = items.length > 0 ? (
    <div className="flex flex-col w-full">
      <div className="flex items-end justify-between mb-4">
         <div className="flex flex-col">
            {maxDiscountObj.totalSavings > 0 && (
              <div className="flex items-center gap-1.5 mb-1">
                 <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                   Hemat Rp {maxDiscountObj.totalSavings.toLocaleString('id-ID')}
                 </span>
                 <span className="text-[9px] font-black text-white bg-red-500 px-1 py-0.5 rounded shadow-sm">
                   -{maxDiscountObj.maxPct}%
                 </span>
              </div>
            )}
            <span className="font-bold text-slate-500 text-[11px] uppercase tracking-wider">Total Harga</span>
         </div>
         <span className="font-black text-slate-900 text-xl drop-shadow-sm ml-auto text-right">
           Rp {total.toLocaleString('id-ID')}
         </span>
      </div>
      
      <button 
        onClick={() => {
          onClose();
          onCheckout();
        }}
        className="w-full py-3.5 rounded-xl bg-slate-900 text-white font-extrabold text-base md:text-lg transition-all hover:bg-slate-800 active:scale-[0.98] shadow-md flex items-center justify-center gap-2"
      >
        Checkout Sekarang
      </button>
    </div>
  ) : undefined;

  return (
    <ResponsiveModal 
      isOpen={isOpen} 
      onClose={onClose} 
      title="Keranjang Anda" 
      maxWidth="max-w-xl"
      footer={footerContent}
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
          <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center mb-4 text-slate-300">
            <ShoppingBag size={32} />
          </div>
          <h4 className="font-bold text-slate-800 text-lg mb-1">Keranjang masih kosong</h4>
          <p className="text-slate-500 text-sm max-w-[280px]">Silakan tambahkan produk atau menu sebelum melakukan pembayaran.</p>
          <button 
            onClick={onClose}
            className="mt-6 font-bold text-[#5C4C3C] bg-[#5C4C3C]/10 px-6 py-2.5 rounded-xl hover:bg-[#5C4C3C]/20 transition-colors text-sm"
          >
            Mulai Belanja
          </button>
        </div>
      ) : (
        <div className="flex flex-col space-y-3 pb-2 -mx-1 px-1">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <CartItemRow 
                key={item.id} 
                item={item} 
                onUpdateQuantity={onUpdateQuantity} 
                onRemove={onRemove} 
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </ResponsiveModal>
  );
}
