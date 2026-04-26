import React, { useState } from 'react';
import ResponsiveModal from './ResponsiveModal';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { cn } from '../../../lib/utils';
import { useNavigate } from 'react-router-dom';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
  price?: string | number;
  image?: string;
}

export default function CartModal({ isOpen, onClose, productName, price, image }: CartModalProps) {
  const [qty, setQty] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const navigate = useNavigate();

  // Mock variants for UI demonstration
  const variants = ['Regular', 'Large', 'Spicy', 'Original'];

  const handleClose = () => {
    setQty(1);
    setSelectedVariant(null);
    onClose();
  }

  const handleAddToCart = () => {
    // Navigate to cart or simply show success
    alert(`Ditambahkan ke keranjang: ${qty}x ${productName} (${selectedVariant || 'Regular'})`);
    handleClose();
    // navigate('/marketplace/keranjang');
  }

  const footerButton = (
    <button 
      onClick={handleAddToCart}
      className="w-full py-3.5 bg-[#5C4C3C] text-white font-bold rounded-xl shadow-[0_8px_20px_rgb(92,76,60,0.2)] hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2"
    >
      <ShoppingBag size={18} />
      <span>Masukkan ke Keranjang</span>
    </button>
  );

  return (
    <ResponsiveModal isOpen={isOpen} onClose={handleClose} title="Tambah ke Keranjang" footer={footerButton}>
      <div className="flex flex-col gap-6">
        {/* Product Brief Info */}
        <div className="flex gap-4 items-center">
           <img src={image || '/images/placeholder.jpg'} alt="Product" className="w-16 h-16 rounded-xl object-cover bg-slate-100 border border-slate-200" />
           <div className="flex flex-col">
             <h3 className="font-extrabold text-slate-900 text-base md:text-lg">{productName || 'Produk'}</h3>
             <span className="font-bold text-[#5C4C3C]">{typeof price === 'number' ? `Rp ${price.toLocaleString('id-ID')}` : price || 'Rp -'}</span>
             {selectedVariant && <span className="text-xs font-medium text-slate-500 mt-0.5">Varian: {selectedVariant}</span>}
           </div>
        </div>

        {/* Variants Selection */}
        <div className="flex flex-col gap-3">
          <div className="text-sm font-bold text-slate-800">Pilih Variasi</div>
          <div className="flex flex-wrap gap-2">
            {variants.map(variant => (
               <button 
                 key={variant}
                 onClick={() => setSelectedVariant(variant)}
                 className={cn(
                   "px-4 py-2 text-sm font-medium rounded-xl border transition-all",
                   selectedVariant === variant 
                     ? "bg-[#5C4C3C] text-white border-[#5C4C3C] shadow-md relative"
                     : "bg-white text-slate-600 border-slate-200 hover:border-[#5C4C3C]/50 hover:bg-slate-50"
                 )}
               >
                 {variant}
               </button>
            ))}
          </div>
        </div>

        {/* QTY Control */}
        <div className="flex flex-col gap-3">
          <div className="text-sm font-bold text-slate-800">Atur Jumlah</div>
          <div className="flex items-center gap-4">
             <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-100/50 p-1">
                <button 
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center bg-white rounded-lg border border-slate-200/60 shadow-sm text-slate-600 hover:text-[#5C4C3C] hover:border-[#5C4C3C]/30 disabled:opacity-50 transition-all focus:outline-none"
                  disabled={qty <= 1}
                >
                  <Minus size={16} />
                </button>
                <span className="w-10 text-center font-bold text-slate-900">{qty}</span>
                <button 
                  onClick={() => setQty(qty + 1)}
                  className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center bg-white rounded-lg border border-slate-200/60 shadow-sm text-slate-600 hover:text-[#5C4C3C] hover:border-[#5C4C3C]/30 transition-all focus:outline-none"
                >
                  <Plus size={16} />
                </button>
             </div>
             <div className="text-xs font-medium text-slate-500">
               Total: <span className="font-bold text-slate-800">
                 {typeof price === 'number' ? `Rp ${(price * qty).toLocaleString('id-ID')}` : '-'}
               </span>
             </div>
          </div>
        </div>

      </div>
    </ResponsiveModal>
  );
}
