import React, { useState } from 'react';
import { Utensils, Coffee, ChevronDown, ChevronUp, Plus, CheckCircle2, Ticket } from 'lucide-react';
import { cn, formatRupiah } from '../../../lib/utils';
import { motion } from 'motion/react';
import ResponsiveModal from '../../../components/DetailPages/shared/ResponsiveModal';
import VoucherModal from '../../../components/DetailPages/shared/VoucherModal';

const parseMenuData = (data: any) => {
  if (Array.isArray(data)) return data;
  if (typeof data === 'string') {
    try {
       const cleaned = data.replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t");
       return JSON.parse(cleaned);
    } catch(e) {
       return [];
    }
  }
  return [];
};

const extractPriceNumber = (priceVal: any) => {
  if (typeof priceVal === 'number') return priceVal;
  if (!priceVal) return 0;
  const match = String(priceVal).replace(/\D/g, '');
  return match ? parseInt(match, 10) : 0;
};

interface SectionDaftarMenuProps {
  hideTitle?: boolean;
  kuliner: any;
  onAddToCart?: (item: { id: string, name: string, price: number, originalPrice?: number, image?: string, description?: string }) => void;
}

export default function SectionDaftarMenu({ kuliner, onAddToCart, hideTitle = true }: SectionDaftarMenuProps) {
  let menusSatuan = parseMenuData(kuliner.menusSatuan || kuliner.menu_satuan || []);
  let menusPaket = parseMenuData(kuliner.menusPaket || kuliner.menu_paket || []);
  let vouchers = parseMenuData(kuliner.voucher || kuliner.vouchers || []);
  
  const [expandedSatuan, setExpandedSatuan] = useState(false);
  const [copiedVoucher, setCopiedVoucher] = useState<string | null>(null);
  const [selectedVoucher, setSelectedVoucher] = useState<any>(null);

  if (menusSatuan.length === 0 && menusPaket.length === 0 && vouchers.length === 0) return null;

  const handleCopyVoucher = (code: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(code);
    setCopiedVoucher(code);
    setTimeout(() => setCopiedVoucher(null), 2000);
  };

  const renderPrice = (hp: number, hn: number) => {
     return (
        <div className="mt-2 flex flex-col gap-0.5">
           {hn > hp && hp > 0 && (
              <span className="text-[11px] text-slate-400 relative inline-block w-fit">
                {formatRupiah(hn)}
                <span className="absolute top-1/2 left-[-5%] w-[110%] h-[1px] bg-red-500 -rotate-[10deg] origin-center shadow-[0_0_2px_rgba(239,68,68,0.5)]"></span>
              </span>
           )}
           <span className="font-extrabold text-black text-[15px]">{hp === 0 ? 'Gratis' : formatRupiah(hp)}</span>
        </div>
     );
  };

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 lg:mb-12" id="section-daftarmenu">
      
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <Utensils size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">Daftar Menu</h3>
      </div>
      )}

      <div className="flex flex-col gap-10 md:gap-12">
          {vouchers.length > 0 && (
            <div className="w-full lg:hidden">
              <h4 className="font-bold text-lg md:text-xl text-slate-900 mb-4 flex items-center gap-2 tracking-tight">
                <Ticket className="text-[#5C4C3C]" size={20} /> Tersedia Voucher
              </h4>
              <div 
                className="flex overflow-x-auto hide-scrollbar gap-4 pb-4 touch-pan-y"
              >
                {vouchers.map((voucher: any, idx: number) => {
                  const potong = voucher.potongan || voucher.discount || '';
                  const judul = voucher.judul || voucher.title || 'Voucher Spesial';
                  const code = voucher.code_voucher || voucher.kode_voucher || voucher.code || `VCR-${idx}`;

                  let formattedPotong = potong;
                  if (/^\d+$/.test(potong)) {
                    formattedPotong = formatRupiah(Number(potong));
                  }

                  return (
                    <div 
                      key={`voucher-${idx}`} 
                      onClick={() => setSelectedVoucher(voucher)}
                      className="shrink-0 w-[90%] sm:w-[400px] relative bg-gradient-to-br from-[#D94F3D] to-[#9B2A1F] rounded-[1.5rem] p-5 sm:p-6 overflow-hidden flex flex-col justify-between shadow-[0_8px_30px_rgba(217,79,61,0.2)] hover:shadow-[0_15px_40px_rgba(217,79,61,0.3)] hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
                    >
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-[40px] pointer-events-none transition-all"></div>
                      
                      <div className="flex flex-col z-10 flex-1 w-full mb-4">
                         <div className="flex items-center gap-2 mb-2">
                           <Ticket size={16} className="text-[#FFE6A7]"/>
                           <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/80">Voucher Promo</span>
                         </div>
                         <h4 className="font-extrabold text-white text-[16px] sm:text-lg tracking-tight mb-2 leading-snug drop-shadow-sm">{judul}</h4>
                         <div className="flex items-center gap-2.5 mt-2">
                            <span className="font-black text-[#FFE6A7] text-[20px] sm:text-2xl drop-shadow-sm">{formattedPotong}</span>
                         </div>
                      </div>

                      {/* Divider Dashed inline style logic */}
                      <div className="border-t-2 border-dashed border-white/20 w-full mb-4 z-10"></div>

                      <div className="z-10 flex justify-between items-center w-full">
                         <span className="text-xs text-white/80 font-medium">Syarat & Ketentuan berlaku</span>
                         <span className="text-sm font-bold text-white group-hover:text-[#FFE6A7] transition-colors flex items-center gap-1">Detail &gt;</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {menusPaket.length > 0 && (
            <div>
               <h4 className="font-bold text-lg md:text-[22px] text-slate-900 mb-5 md:mb-6 flex items-center gap-3 tracking-tight">
                 <div className="w-8 h-8 rounded-full bg-[#5C4C3C]/10 flex items-center justify-center text-[#5C4C3C]">
                   <Utensils size={16} strokeWidth={2.5}/>
                 </div>
                 Paket Rekomendasi
               </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                 {menusPaket.map((paket: any, idx: number) => {
                   const hp = Number(paket.harga_promo) || extractPriceNumber(paket.price) || 0;
                   const hn = Number(paket.harga_normal) || extractPriceNumber(paket.originalPrice) || 0;
                   const fallbackImg = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop';
                   const imgToUse = (paket.gambar && paket.gambar[0]) ? paket.gambar[0] : (kuliner.image || (kuliner.gallery && kuliner.gallery[0]) || fallbackImg);
                   
                   return (
                  <div key={`paket-${idx}`} className="relative group/card flex flex-row items-center gap-4 md:gap-5 p-3 md:p-4 bg-white border border-[#5C4C3C]/5 rounded-[1.5rem] shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] transition-all duration-300 overflow-hidden">
                      <div className="w-24 h-24 md:w-[120px] md:h-[120px] shrink-0 rounded-[1.25rem] overflow-hidden bg-slate-100 shadow-inner relative z-10">
                         <img src={imgToUse} alt={paket.nama || paket.name} className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110" />
                         {hn > hp && hp > 0 && (
                           <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm z-20">
                             Promo
                           </div>
                         )}
                      </div>

                      <div className="flex flex-col flex-1 w-full py-1 z-10 min-w-0">
                          <h4 className="font-bold text-slate-800 text-[15px] md:text-[17px] mb-1 line-clamp-2 leading-snug tracking-tight group-hover/card:text-[#5C4C3C] transition-colors">{paket.name || paket.nama}</h4>
                          {(paket.description || paket.deskripsi) && (
                            <p className="text-[13px] md:text-[14px] text-slate-500 line-clamp-2 font-medium mb-1.5">{paket.description || paket.deskripsi}</p>
                          )}
                          
                          {paket.ketersediaan && paket.ketersediaan.length > 0 && (
                            <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 mb-1.5 hidden sm:flex">
                               {paket.ketersediaan.map((item: string, i: number) => (
                                  <span key={i} className="flex items-center gap-1.5 text-[12px] text-[#5C4C3C]/80 font-medium bg-[#5C4C3C]/5 px-2 py-0.5 rounded-md">
                                     <CheckCircle2 size={12} className="text-[#5C4C3C]" /> {item}
                                  </span>
                               ))}
                            </div>
                          )}

                          {renderPrice(hp, hn)}
                      </div>
                      
                      {onAddToCart && (
                        <div className="flex flex-col items-end sm:items-center sm:justify-center flex-shrink-0 pr-1 md:pr-2">
                            <button 
                              onClick={() => {
                                onAddToCart({
                                  id: `paket-${idx}`,
                                  name: paket.name || paket.nama,
                                  price: hp > 0 ? hp : hn,
                                  originalPrice: hn > hp && hp > 0 ? hn : undefined,
                                  image: imgToUse,
                                  description: paket.description || paket.deskripsi
                                });
                              }}
                              className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-slate-50 border border-slate-200 group-hover/card:border-[#5C4C3C]/30 hover:bg-[#5C4C3C] hover:border-[#5C4C3C] hover:text-white text-slate-600 flex items-center justify-center transition-all shadow-sm active:scale-95 group/btn"
                           >
                              <Plus size={20} className="group-hover/btn:scale-110 transition-transform" />
                           </button>
                        </div>
                      )}
                    </div>
                 )})}
               </div>
            </div>
          )}

          {menusSatuan.length > 0 && (
            <div>
               {menusPaket.length > 0 && (
                 <h4 className="font-bold text-lg md:text-[22px] text-slate-900 mb-5 md:mb-6 flex items-center gap-3 tracking-tight mt-2">
                   <div className="w-8 h-8 rounded-full bg-[#5C4C3C]/10 flex items-center justify-center text-[#5C4C3C]">
                     <Coffee size={16} strokeWidth={2.5}/>
                   </div>
                   Menu Ala Carte
                 </h4>
               )}
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                 {(expandedSatuan ? menusSatuan : menusSatuan.slice(0, 6)).map((menu: any, idx: number) => {
                   const hp = Number(menu.harga_promo) || extractPriceNumber(menu.price) || 0;
                   const hn = Number(menu.harga_normal) || extractPriceNumber(menu.originalPrice) || 0;
                   const fallbackImg = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop';
                   const imgToUse = (menu.gambar && menu.gambar[0]) ? menu.gambar[0] : (kuliner.image || (kuliner.gallery && kuliner.gallery[0]) || fallbackImg);
                   
                   return (
                     <div key={`satuan-${idx}`} className="relative group/card flex flex-row items-center gap-3.5 md:gap-4 p-3 bg-white border border-[#5C4C3C]/5 rounded-[1.25rem] shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] transition-all duration-300 overflow-hidden">
                      <div className="w-[84px] h-[84px] shrink-0 rounded-xl overflow-hidden bg-slate-100 shadow-inner relative z-10">
                         <img src={imgToUse} alt={menu.nama || menu.name} className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110" />
                      </div>

                      <div className="flex flex-col flex-1 py-1 z-10 min-w-0">
                          <h4 className="font-bold text-slate-800 text-[14.5px] md:text-[15px] mb-0.5 line-clamp-2 leading-snug tracking-tight group-hover/card:text-[#5C4C3C] transition-colors">{menu.name || menu.nama}</h4>
                          {(menu.description || menu.deskripsi) && (
                            <p className="text-[12px] text-slate-500 line-clamp-1 font-medium mb-1">{menu.description || menu.deskripsi}</p>
                          )}
                          {renderPrice(hp, hn)}
                      </div>
                      
                      {onAddToCart && (
                        <div className="flex flex-col items-end flex-shrink-0 pr-1 md:pr-2">
                           <button 
                              onClick={() => {
                                onAddToCart({
                                  id: `satuan-${idx}`,
                                  name: menu.name || menu.nama,
                                  price: hp > 0 ? hp : hn,
                                  originalPrice: hn > hp && hp > 0 ? hn : undefined,
                                  image: imgToUse,
                                  description: menu.description || menu.deskripsi
                                });
                              }}
                              className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 group-hover/card:border-[#5C4C3C]/30 hover:bg-[#5C4C3C] hover:border-[#5C4C3C] hover:text-white text-slate-600 flex items-center justify-center transition-all shadow-sm active:scale-95 group/btn"
                           >
                              <Plus size={18} className="group-hover/btn:scale-110 transition-transform" />
                           </button>
                        </div>
                      )}
                    </div>
                 )})}
               </div>
               
               {menusSatuan.length > 6 && (
                 <button 
                   onClick={() => setExpandedSatuan(!expandedSatuan)}
                   className="mt-6 w-full md:w-fit mx-auto md:px-8 p-3 md:p-3.5 rounded-full bg-slate-50 border border-slate-200 font-semibold text-[14px] text-slate-600 hover:text-slate-900 hover:bg-slate-100 hover:border-slate-300 transition-all flex items-center justify-center gap-2"
                 >
                   {expandedSatuan ? (
                     <>Tutup Sebagian <ChevronUp size={16} /></>
                   ) : (
                     <>Lihat {menusSatuan.length - 6} Menu Lainnya <ChevronDown size={16} /></>
                   )}
                 </button>
               )}
            </div>
          )}
      </div>

      <VoucherModal 
        isOpen={selectedVoucher !== null}
        onClose={() => setSelectedVoucher(null)}
        voucher={selectedVoucher}
      />
    </div>
  );
}
