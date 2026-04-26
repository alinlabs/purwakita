import React, { useState } from 'react';
import { cn, formatRupiah } from '../../../../lib/utils';
import { Layers, Minus, Plus, ShoppingBag } from 'lucide-react';

// Helper
const safeParse = (str: any) => {
  let parsed: any[] = [];
  if (Array.isArray(str)) {
     parsed = str;
  } else if (!str) {
     parsed = [];
  } else {
     try {
       parsed = JSON.parse(str);
       if (!Array.isArray(parsed)) parsed = [parsed];
     } catch(e) {
       parsed = [str];
     }
  }
  
  if (Array.isArray(parsed)) {
     return parsed.map((item: any) => {
        if (typeof item !== 'object' || item === null) return item;
        const cleanItem: any = {};
        for (const key in item) {
           if (Object.prototype.hasOwnProperty.call(item, key)) {
              cleanItem[key.trim()] = item[key];
           }
        }
        return cleanItem;
     });
  }
  return parsed;
}

const extractPriceNumber = (priceStr: string | number) => {
  if (typeof priceStr === 'number') return priceStr;
  if (!priceStr) return 0;
  const match = String(priceStr).replace(/\D/g, '');
  return match ? parseInt(match, 10) : 0;
};

interface SectionVarianProdukProps {
  hideTitle?: boolean;
  produk: any;
  onAddToCart?: (item: { id: string, name: string, price: number, variant: string, quantity: number, maxQty?: number }) => void;
  onVariantChange?: (idx: number) => void;
}

export default function SectionVarianProduk({ produk, onAddToCart, onVariantChange, hideTitle = true }: SectionVarianProdukProps) {
  const variants = safeParse(produk.varian || produk.variants || []);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState<number>(-1);
  const [qty, setQty] = useState(1);

  const selectedVariant = selectedVariantIdx >= 0 ? variants[selectedVariantIdx] : null;
  const hasVariants = variants.length > 0;
  
  // Find lowest price if no variant is selected
  let hp = 0;
  let hn = 0;
  
  if (selectedVariant) {
    hp = Number(selectedVariant.harga_promo) || 0;
    hn = Number(selectedVariant.harga_normal || selectedVariant.harga) || 0;
  } else if (hasVariants) {
    // Find min prices among available variants
    let minHp = Infinity;
    let minHn = Infinity;
    
    variants.forEach((v: any) => {
        const vHp = Number(v.harga_promo) || 0;
        const vHn = Number(v.harga_normal || v.harga) || 0;
        
        let p = vHp > 0 ? vHp : vHn;
        if (p > 0 && p < minHp) minHp = p;
        if (vHn > 0 && vHn < minHn) minHn = vHn;
    });
    
    if (minHp !== Infinity) hp = minHp;
    if (minHn !== Infinity) hn = minHn;
  }
  
  let activeHp = hp > 0 ? hp : hn;
  let activeHn = hn;

  if (activeHp === 0 && produk.price) {
     activeHp = extractPriceNumber(produk.price);
     activeHn = produk.originalPrice ? extractPriceNumber(produk.originalPrice) : activeHp;
  }
  
  if (activeHn === 0 && activeHp > 0) {
      activeHn = activeHp;
  }

  const handleAdd = () => {
    if (onAddToCart) {
      const maxStok = selectedVariant ? (Number(selectedVariant.stok !== undefined ? selectedVariant.stok : selectedVariant.Stok) || 0) : Infinity;

      onAddToCart({
        id: `prod-${produk.id}${selectedVariant ? `-${selectedVariantIdx}` : ''}`,
        name: produk.title || produk.name,
        price: activeHp,
        originalPrice: activeHn > activeHp ? activeHn : undefined,
        variant: selectedVariant ? (selectedVariant.nama || selectedVariant.name || selectedVariant.Jenis) : '',
        quantity: Math.min(qty, maxStok),
        maxQty: maxStok,
        image: selectedVariant?.gambar || selectedVariant?.image || produk.images?.[0] || produk.image,
        description: produk.description || produk.deskripsi
      } as any);
      // reset qty
      setQty(1);
    }
  }

  // Update quantity bound when changing variant
  const handleVariantSelect = (idx: number) => {
    setSelectedVariantIdx(idx);
    if (onVariantChange) onVariantChange(idx);
    const newVariant = variants[idx];
    const stok = Number(newVariant?.stok !== undefined ? newVariant.stok : newVariant?.Stok) || 0;
    if (qty > stok && stok > 0) {
       setQty(stok);
    }
  };

  return (
    <div className="relative group transition-all duration-500 w-full mb-0 lg:mb-0">
      <div className="bg-[#5C4C3C]/[0.02] border border-[#5C4C3C]/10 p-5 md:p-6 lg:p-8 rounded-[1.5rem] md:rounded-[2rem] flex flex-col gap-6 lg:gap-8 shadow-[0_4px_20px_rgb(0,0,0,0.01)] hover:shadow-[0_12px_30px_rgb(0,0,0,0.03)] hover:border-[#5C4C3C]/20 transition-all duration-300">
        {hasVariants && (
           <div>
              <p className="text-[12px] md:text-[13px] text-[#5C4C3C]/60 mb-4 tracking-[0.2em] uppercase font-black">Pilih Varian:</p>
              <div className="flex flex-wrap gap-3">
                {variants.map((v: any, index: number) => {
                  const isSelected = selectedVariantIdx === index;
                  const vStock = Number(v.stok !== undefined ? v.stok : v.Stok) || 0;
                  const isOutOfStock = vStock <= 0;
                  const vName = v.nama || v.name || v.Jenis || `Varian ${index+1}`;
                  
                  return (
                    <button 
                      key={index}
                      onClick={() => !isOutOfStock && handleVariantSelect(index)}
                      disabled={isOutOfStock}
                      className={cn(
                        "px-5 py-3 rounded-[1rem] text-center transition-all border shadow-sm font-bold text-[14px]",
                        isSelected 
                          ? "border-[#D94F3D] bg-[#D94F3D] text-white ring-4 ring-[#D94F3D]/20 ring-offset-2" 
                          : "border-[#5C4C3C]/10 bg-white hover:border-[#5C4C3C]/30 hover:bg-[#5C4C3C]/5 text-[#3B4D3F]",
                        isOutOfStock && "opacity-50 grayscale cursor-not-allowed text-slate-400 bg-slate-50 relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[80%] after:h-[1.5px] after:bg-slate-400 after:-rotate-6"
                      )}
                    >
                       {vName}
                    </button>
                  )
                })}
              </div>
           </div>
        )}

        <div className={cn("flex flex-col gap-6 pt-3 pb-1 md:mt-1", hasVariants && "border-t border-[#5C4C3C]/10 pt-6 lg:pt-8 md:mt-2")}>
                 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 md:gap-8 w-full">
                     <div className="flex items-center gap-6 md:gap-8 lg:gap-10">
                        <div className="flex flex-col gap-2 md:gap-3">
                           <p className="text-[12px] md:text-[13px] text-[#5C4C3C]/60 font-black tracking-[0.2em] uppercase flex-shrink-0">Jumlah</p>
                           <div className="flex items-center bg-white border border-[#5C4C3C]/10 rounded-[1.25rem] overflow-hidden p-1.5 shadow-[0_4px_15px_rgb(0,0,0,0.02)] w-fit flex-shrink-0">
                              <button 
                                onClick={() => setQty(Math.max(1, qty - 1))}
                                className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-[#5C4C3C] hover:bg-[#5C4C3C]/5 hover:text-[#D94F3D] rounded-[0.85rem] transition-all border border-transparent hover:border-[#5C4C3C]/10 disabled:opacity-40"
                                disabled={qty <= 1}
                              >
                                <Minus size={18} className="md:w-[20px] md:h-[20px]" />
                              </button>
                              <span className="w-10 md:w-14 text-center font-black text-[#3B4D3F] text-lg md:text-xl">{qty}</span>
                              <button 
                                onClick={() => {
                                   const maxStok = selectedVariant ? (Number(selectedVariant.stok !== undefined ? selectedVariant.stok : selectedVariant.Stok) || 0) : Infinity;
                                   if (qty < maxStok) setQty(qty + 1);
                                }}
                                className={cn(
                                   "w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-[0.85rem] transition-all border border-transparent",
                                   (!selectedVariant || qty < (Number(selectedVariant.stok !== undefined ? selectedVariant.stok : selectedVariant.Stok) || 0)) 
                                      ? "text-[#5C4C3C] hover:bg-[#5C4C3C]/5 hover:text-[#D94F3D] hover:border-[#5C4C3C]/10" 
                                      : "text-slate-300 cursor-not-allowed"
                                )}
                              >
                                <Plus size={18} className="md:w-[20px] md:h-[20px]" />
                              </button>
                           </div>
                        </div>
                        {hasVariants && selectedVariant && (
                           <div className="flex flex-col gap-2 md:gap-3">
                              <p className="text-[12px] md:text-[13px] text-[#5C4C3C]/60 font-black tracking-[0.2em] uppercase flex-shrink-0">Tersisa</p>
                              <div className="flex items-center h-[52px] md:h-[60px] px-2 md:px-4 flex-shrink-0">
                                 <span className="text-center font-black text-[#D94F3D] text-xl md:text-2xl drop-shadow-sm">
                                    {Math.max(0, (Number(selectedVariant.stok !== undefined ? selectedVariant.stok : selectedVariant.Stok) || 0) - qty)}
                                 </span>
                              </div>
                           </div>
                        )}
                     </div>

                     <div className="flex flex-col items-start sm:items-end gap-1 md:gap-1.5 text-left sm:text-right shrink-0 mt-2 sm:mt-0 pt-0">
                         {activeHn > activeHp && activeHp > 0 && <span className="text-sm md:text-base text-slate-400 line-through font-bold decoration-slate-300">{formatRupiah(activeHn * qty)}</span>}
                         <span className="text-[24px] md:text-[28px] leading-[28px] font-black text-[#3B4D3F] tracking-tight">{formatRupiah(activeHp * qty)}</span>
                      </div>
                  </div>
                  {onAddToCart && (
                    <button 
                      onClick={handleAdd}
                      disabled={hasVariants && (!selectedVariant || (Number(selectedVariant.stok !== undefined ? selectedVariant.stok : selectedVariant.Stok) || 0) <= 0)}
                      className="w-full py-3.5 md:py-4 px-6 md:px-8 rounded-[1.25rem] bg-[#5C4C3C] text-white font-black hover:bg-[#3B4D3F] transition-all duration-300 shadow-[0_8px_20px_rgb(92,76,60,0.25)] hover:shadow-[0_12px_25px_rgb(59,77,63,0.35)] hover:-translate-y-1 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-[0_8px_20px_rgb(92,76,60,0.25)] text-[14px] md:text-[16px] tracking-wide"
                    >
                      <ShoppingBag size={22} className="flex-shrink-0" />
                      <span className="whitespace-nowrap">{hasVariants && (!selectedVariant || (Number(selectedVariant.stok !== undefined ? selectedVariant.stok : selectedVariant.Stok) || 0) <= 0) ? 'Stok Habis' : 'Tambah Ke Keranjang'}</span>
                    </button>
                  )}
          </div>
      </div>
    </div>
  );
}
