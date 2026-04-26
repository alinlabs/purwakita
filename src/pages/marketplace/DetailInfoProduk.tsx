import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

export default function ProductDetails({
  isProduct,
  activeDetailTab,
  productVariations,
  cartItems = {},
  handleUpdateCart,
  voucherProduk,
  productSpecs,
  place,
  onVariantImageSelect
}: {
  isProduct: boolean;
  activeDetailTab: string;
  productVariations: any;
  cartItems?: Record<string, any>;
  handleUpdateCart?: (variant: string, delta: number, priceOverride?: number, originalPriceOverride?: number, imageOverride?: string, nameOverride?: string) => void;
  voucherProduk: any;
  productSpecs: any[];
  place?: any;
  onVariantImageSelect?: (image: string) => void;
}) {
  const [selectedOptions, setSelectedOptions] = React.useState<Record<string, string>>({});

  if (!isProduct) return null;

  const safeVariations = Array.isArray(productVariations) && productVariations.length > 0 && typeof productVariations[0] === 'object' ? productVariations : [];
  
  let augmentedSpecs = Array.isArray(productSpecs) ? [...productSpecs] : [];
  if (place?.berat !== undefined) {
    augmentedSpecs.push({ label: 'Berat', isi: `${place.berat} Gram` });
  }
  if (place?.dimensi !== undefined) {
    let cleanDim: any = {};
    if (typeof place.dimensi === 'string') {
      try {
        const parsed = JSON.parse(place.dimensi);
        for (const key in parsed) {
          if (Object.prototype.hasOwnProperty.call(parsed, key)) {
            cleanDim[key.trim()] = parsed[key];
          }
        }
      } catch (e) {
        console.error("Failed to parse dimensi", e);
      }
    } else if (typeof place.dimensi === 'object') {
      for (const key in place.dimensi) {
        if (Object.prototype.hasOwnProperty.call(place.dimensi, key)) {
          cleanDim[key.trim()] = place.dimensi[key];
        }
      }
    }
    
    if (cleanDim.panjang !== undefined && cleanDim.lebar !== undefined && cleanDim.tinggi !== undefined) {
      augmentedSpecs.push({ label: 'Dimensi (P x L x T)', isi: `${cleanDim.panjang} x ${cleanDim.lebar} x ${cleanDim.tinggi} cm` });
    }
  }

  const safeSpecs = augmentedSpecs;

  const variantKeys = safeVariations.length > 0
    ? Object.keys(safeVariations[0]).filter(k => 
        !['Stok', 'Harga Normal', 'Harga Promo', 'Terjual', 'stok', 'harga_normal', 'harga_promo', 'price', 'originalPrice', 'gambar', 'image', 'gallery'].includes(k)
      )
    : [];

  const optionsMap: Record<string, string[]> = {};
  if (safeVariations.length > 0) {
    variantKeys.forEach(k => {
      optionsMap[k] = Array.from(new Set(safeVariations.map(v => v[k]).filter(Boolean)));
    });
  }

  React.useEffect(() => {
    if (safeVariations.length > 0 && Object.keys(selectedOptions).length === 0) {
      const initial: Record<string, string> = {};
      const firstAssigned = safeVariations[0];
      if (firstAssigned) {
         variantKeys.forEach(k => { initial[k] = firstAssigned[k]; });
      }
      setSelectedOptions(initial);
    }
  }, [safeVariations]);

  const handleOptionSelect = (key: string, value: string) => {
    setSelectedOptions(prev => {
      const nextState = { ...prev, [key]: value };
      const matchingVariant = safeVariations.find(v => variantKeys.every(vk => v[vk] === nextState[vk]));
      
      if (matchingVariant && matchingVariant.gambar && onVariantImageSelect) {
        onVariantImageSelect(matchingVariant.gambar);
      }
      
      if (matchingVariant) return nextState;

      const fallbackVariant = safeVariations.find(v => v[key] === value);
      if (fallbackVariant) {
         if (fallbackVariant.gambar && onVariantImageSelect) {
           onVariantImageSelect(fallbackVariant.gambar);
         }
         const newState: Record<string, string> = {};
         variantKeys.forEach(vk => { newState[vk] = fallbackVariant[vk]; });
         return newState;
      }
      return nextState;
    });
  };

  const currentVariantObj = safeVariations.find(v => {
    return variantKeys.every(k => v[k] === selectedOptions[k]);
  });

  let hp = currentVariantObj?.["Harga Promo"] || currentVariantObj?.["harga_promo"];
  let hn = currentVariantObj?.["Harga Normal"] || currentVariantObj?.["harga_normal"];
  
  let finalPrice = hp || hn || 0;
  let originalPrice = Number(hn) > Number(finalPrice) ? hn : 0;

  if (currentVariantObj && voucherProduk) {
      const v = voucherProduk;
      if (typeof v.potongan === 'string' && v.potongan.includes('%')) {
          const num = parseFloat(v.potongan.replace('%', ''));
          finalPrice = finalPrice - (finalPrice * num / 100);
      } else if (typeof v.potongan === 'number') {
          finalPrice = finalPrice - v.potongan;
      } else if (typeof v.potongan === 'string' && !isNaN(Number(v.potongan))) {
          finalPrice = finalPrice - Number(v.potongan);
      }
  }

  const comboString = currentVariantObj 
    ? variantKeys.map((k: any) => selectedOptions[k]).filter(Boolean).join(' - ')
    : 'default';

  const cartItemKey = currentVariantObj ? comboString : 'default';

  return (
    <>
      <div className={cn("mb-8 space-y-6", !['Semua', 'Ringkasan'].includes(activeDetailTab) ? "hidden" : "block")}>
        
        {/* Variations & Quantity */}
        <div className="flex flex-col gap-6">
          {safeVariations.length > 0 ? (
            <div className="flex-1 w-full border border-slate-200 p-4 rounded-xl bg-slate-50/50 space-y-4">
              {variantKeys.map((k: string, gIdx: number) => (
                <div key={gIdx} className="space-y-2">
                  <h4 className="text-sm font-bold text-slate-800 tracking-wide">{k} <span className="text-slate-400 font-normal text-xs ml-1">(Pilih satu)</span></h4>
                  <div className="flex flex-wrap gap-2">
                    {optionsMap[k].map((opt: string, idx: number) => {
                      const isSelected = selectedOptions[k] === opt;
                      return (
                        <button
                          key={idx}
                          onClick={() => handleOptionSelect(k, opt)}
                          className={cn(
                            "px-3 py-1.5 border rounded-lg text-sm transition-all duration-200 ease-out outline-none focus-visible:ring-2 focus-visible:ring-purwa-green/50",
                            isSelected 
                              ? "bg-purwa-green border-purwa-green text-white font-semibold shadow-sm" 
                              : "bg-white border-slate-200 text-slate-600 font-medium hover:border-purwa-green/50 hover:bg-emerald-50/30"
                          )}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Price and Cart Action for complex variant */}
              <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                 <div>
                   <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Harga Variasi</p>
                   {currentVariantObj ? (
                     <div className="flex flex-wrap items-center gap-2">
                       <span className="text-2xl font-black text-purwa-green">Rp {Math.round(finalPrice).toLocaleString('id-ID')}</span>
                       {!!originalPrice && (
                         <span className="text-sm font-bold text-slate-400 line-through decoration-slate-300">
                           Rp {Math.round(originalPrice).toLocaleString('id-ID')}
                         </span>
                       )}
                     </div>
                   ) : (
                     <span className="text-[15px] font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg inline-block">Varian Belum Tersedia</span>
                   )}
                   {currentVariantObj && (
                     <p className="text-xs font-medium text-emerald-600 mt-1">Sisa Stok: {currentVariantObj["Stok"]}</p>
                   )}
                 </div>

                 {currentVariantObj && handleUpdateCart && (
                    <div className="flex flex-col gap-2">
                      {cartItems[cartItemKey] ? (
                        <div className="flex items-center gap-3 bg-emerald-50 rounded-xl p-1 border border-purwa-green/30 w-full sm:w-auto h-12">
                          <button 
                            onClick={() => handleUpdateCart(cartItemKey, -1)}
                            className="w-10 h-full flex items-center justify-center text-purwa-green font-bold text-xl hover:bg-white rounded-lg transition-colors shadow-sm"
                          >
                            -
                          </button>
                          <span className="text-sm font-bold w-6 text-center text-purwa-green">{cartItems[cartItemKey].qty || cartItems[cartItemKey]}</span>
                          <button 
                            onClick={() => {
                              handleUpdateCart(cartItemKey, 1, finalPrice, originalPrice);
                            }}
                            className="w-10 h-full flex items-center justify-center text-white bg-purwa-green hover:bg-purwa-green-dark rounded-lg font-bold text-xl transition-colors shadow-md"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button 
                          onClick={() => {
                            handleUpdateCart(cartItemKey, 1, finalPrice, originalPrice);
                          }}
                          className="w-full sm:w-auto px-6 h-12 bg-purwa-green text-white font-bold rounded-xl hover:bg-purwa-green-dark transition-all shadow-lg shadow-purwa-green/20"
                        >
                          Tambah ke Keranjang
                        </button>
                      )}
                    </div>
                 )}
              </div>
            </div>
          ) : handleUpdateCart ? (
            <div className="shrink-0">
              <h3 className="text-lg font-bold text-slate-900 mb-3">Atur Jumlah</h3>
              <div className="flex items-center gap-3 border border-slate-200 rounded-xl bg-white w-max p-1 h-11">
                <button 
                  onClick={() => handleUpdateCart('default', -1)}
                  className="w-9 h-full flex items-center justify-center text-purwa-green font-bold text-xl hover:bg-purwa-green/10 transition-colors rounded-lg"
                >
                  -
                </button>
                <span className="text-sm font-bold w-6 text-center text-slate-800">{Math.max(1, (cartItems['default']?.qty ?? cartItems['default']) || 1)}</span>
                <button 
                  onClick={() => handleUpdateCart('default', 1)}
                  className="w-9 h-full flex items-center justify-center text-purwa-green font-bold text-xl hover:bg-purwa-green/10 transition-colors rounded-lg"
                >
                  +
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.52 }}
        className={cn("mb-10 space-y-8", activeDetailTab === 'Ringkasan' ? "hidden" : "block")}
      >
        {['Semua', 'Spesifikasi'].includes(activeDetailTab) && safeSpecs.length > 0 && (
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Spesifikasi Produk</h3>
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              {safeSpecs.map((spec: any, idx: number) => (
                <div key={idx} className={cn(
                  "flex items-center px-4 py-3 text-sm",
                  idx % 2 === 0 ? "bg-slate-50" : "bg-white"
                )}>
                  <span className="w-1/3 font-semibold text-slate-600">{spec.label}</span>
                  <span className="w-2/3 text-slate-800">{spec.value || spec.nilai || spec.isi}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {['Semua', 'Layanan Pengiriman'].includes(activeDetailTab) && place?.layanan_pengiriman && place.layanan_pengiriman.length > 0 && (
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Layanan Pengiriman</h3>
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm space-y-3">
              {place.layanan_pengiriman.map((kurir: any, kIdx: number) => (
                <div key={kIdx} className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-800 uppercase">{kurir.pihak} <span className="capitalize font-medium text-slate-600 ml-1 whitespace-nowrap">({kurir.layanan})</span></p>
                    <p className="text-xs text-slate-500 mt-0.5">Estimasi {kurir.estimasi_pengiriman}</p>
                  </div>
                  <span className="font-semibold text-purwa-green whitespace-nowrap">Rp {Number(kurir.estimasi_harga).toLocaleString('id-ID')}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {['Semua', 'Spesifikasi'].includes(activeDetailTab) && (place?.cod !== undefined || place?.garansi !== undefined) && (
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Informasi Tambahan</h3>
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
              {place.cod !== undefined && (
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm">
                  <span className="w-full sm:w-1/3 font-semibold text-slate-600">Bayar di Tempat (COD)</span>
                  <span className="text-slate-800">{place.cod ? 'Mendukung COD' : 'Tidak Tersedia'}</span>
                </div>
              )}
              {place.garansi !== undefined && (
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm">
                  <span className="w-full sm:w-1/3 font-semibold text-slate-600">Garansi</span>
                  <span className="text-slate-800">{place.garansi ? place.garansi : 'Tidak ada garansi'}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </>
  );
}
