import React from 'react';
import { ShoppingBag, Trash2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import ResponsiveModal from '../../components/DetailPages/shared/ResponsiveModal';

interface KeranjangBelanjaProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: Record<string, number | { qty: number; price: number; originalPrice?: number; name?: string; image?: string }>;
  handleUpdateCart: (variant: string, delta: number, priceOverride?: number, originalPriceOverride?: number, imageOverride?: string, nameOverride?: string) => void;
  itemName: string;
  itemImage?: string;
  itemPrice: string | number;
}

export default function KeranjangBelanja({
  isOpen,
  onClose,
  cartItems = {},
  handleUpdateCart,
  itemName,
  itemImage,
  itemPrice
}: KeranjangBelanjaProps) {
  const rawPrice = typeof itemPrice === 'number' ? itemPrice : parseInt(String(itemPrice).replace(/[^0-9]/g, '')) || 0;

  const items = Object.entries(cartItems).filter(([_, item]) => {
    if (typeof item === 'number') return item > 0;
    return item.qty > 0;
  });

  const getQty = (item: any) => typeof item === 'number' ? item : item.qty;
  const getPrice = (item: any) => typeof item === 'number' ? rawPrice : item.price;
  const getImage = (item: any) => typeof item === 'number' ? itemImage : (item.image || itemImage);

  const totalQty = items.reduce((sum, [_, item]) => sum + getQty(item), 0);
  const totalPrice = items.reduce((sum, [_, item]) => sum + getQty(item) * getPrice(item), 0);

  const footerContent = (
    <div className="flex flex-col w-full">
      <div className="flex items-center justify-between mb-4 px-1">
        <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Total</span>
        <span className="text-xl md:text-2xl font-black text-slate-800">
          Rp {totalPrice.toLocaleString('id-ID')}
        </span>
      </div>
      <button 
        disabled={items.length === 0}
        className="w-full h-12 sm:h-14 bg-slate-800 text-white font-bold text-[15px] rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-900 shadow-lg shadow-slate-800/20 transition-all flex items-center justify-center gap-2"
        onClick={() => {
            alert('Melanjutkan ke Pembayaran (Mock)');
            onClose();
        }}
      >
        Checkout Sekarang ({totalQty})
      </button>
    </div>
  );

  return (
    <ResponsiveModal 
      isOpen={isOpen} 
      onClose={onClose} 
      title="Keranjang Belanja" 
      maxWidth="max-w-xl"
      footer={footerContent}
    >
      <div className="flex flex-col space-y-3 pb-2 -mx-1 px-1">
        {items.length === 0 ? (
          <div className="py-12 flex flex-col items-center justify-center text-slate-400">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
              <ShoppingBag size={32} className="text-slate-300" />
            </div>
            <p className="font-medium text-slate-500">Keranjang Anda masih kosong</p>
            <p className="text-xs mt-1">Silahkan pilih produk dan variasi terlebih dahulu.</p>
          </div>
        ) : (
          items.map(([variant, item]) => {
            const qty = getQty(item);
            const itemPriceNum = getPrice(item);
            const img = getImage(item);
            const nameOverride = typeof item === 'object' && item.name ? item.name : undefined;
            const originalPriceOverride = typeof item === 'object' && item.originalPrice ? item.originalPrice : undefined;

            return (
            <div key={variant} className="flex gap-4 items-center bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
              {img && (
                <img 
                  src={img} 
                  alt={nameOverride || itemName} 
                  className="w-16 h-16 object-cover rounded-xl shrink-0 border border-slate-100" 
                />
              )}
              <div className="flex-1 min-w-0">
                <h4 className="text-sm md:text-[15px] font-bold text-slate-800 truncate mb-1">{nameOverride || itemName}</h4>
                <div className="flex items-center justify-between">
                   <div>
                      <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-500 text-[10px] uppercase tracking-wider font-bold rounded mb-1">
                        {variant === 'default' ? 'Standar' : variant}
                      </span>
                      <div className="flex items-center gap-2">
                         {originalPriceOverride && originalPriceOverride > itemPriceNum && (
                            <span className="text-xs font-bold text-slate-400 line-through">
                              Rp {(originalPriceOverride * qty).toLocaleString('id-ID')}
                            </span>
                         )}
                         <p className="text-[13px] font-extrabold text-[#5C4C3C]">
                           Rp {(itemPriceNum * qty).toLocaleString('id-ID')}
                         </p>
                      </div>
                   </div>
                </div>
              </div>
              
              <div className="flex flex-col items-end shrink-0 justify-between h-full gap-2">
                 <button 
                    onClick={() => handleUpdateCart(variant, -qty)} 
                    className="text-slate-400 p-1 hover:text-red-500 rounded-lg transition-colors"
                    title="Hapus item"
                  >
                   <Trash2 size={16} />
                 </button>

                 <div className="flex items-center gap-2 border border-slate-200 rounded-lg bg-slate-50 p-0.5 h-8 mt-2">
                    <button 
                      onClick={() => handleUpdateCart(variant, -1)} 
                      className="w-7 h-full flex items-center justify-center text-slate-600 font-bold text-lg hover:bg-white rounded-md transition-colors"
                    >
                      -
                    </button>
                    <span className="w-5 text-center text-sm font-bold text-slate-700">{qty}</span>
                    <button 
                      onClick={() => handleUpdateCart(variant, 1)} 
                      className="w-7 h-full flex items-center justify-center text-slate-600 font-bold text-lg hover:bg-white rounded-md transition-colors"
                    >
                      +
                    </button>
                 </div>
              </div>
            </div>
            );
          })
        )}
      </div>
    </ResponsiveModal>
  );
}
