import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Ticket, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../../../lib/utils';
import VoucherModal from '../../../../components/DetailPages/shared/VoucherModal';

interface Voucher {
  judul: string;
  deskripsi: string;
  syarat: string;
  potongan: number;
  kode_voucher: string;
}

interface SectionVoucherProdukProps {
  hideTitle?: boolean;
  produk: any;
}

export default function SectionVoucherProduk({ produk, hideTitle = true }: SectionVoucherProdukProps) {
  const [selectedVoucher, setSelectedVoucher] = useState<Voucher | null>(null);
  let voucherList: Voucher[] = [];
  
  if (produk.voucher_produk) {
    try {
       let parsed = [];
       if (typeof produk.voucher_produk === 'string') {
          parsed = JSON.parse(produk.voucher_produk);
       } else if (Array.isArray(produk.voucher_produk)) {
          parsed = produk.voucher_produk;
       }
       
       if (Array.isArray(parsed)) {
          voucherList = parsed.map((item: any) => {
             const cleanItem: any = {};
             for (const key in item) {
                if (Object.prototype.hasOwnProperty.call(item, key)) {
                   cleanItem[key.trim()] = item[key];
                }
             }
             return cleanItem as Voucher;
          });
       }
    } catch (e) {
       console.error("Failed to parse voucher", e);
    }
  }

  if (voucherList.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-0 lg:mb-0">
      <div className={cn(
        "flex pb-4 sm:pb-6",
        voucherList.length > 1 ? "overflow-x-auto gap-4 md:gap-5 snap-x snap-mandatory hide-scrollbar" : "flex-col gap-4 md:gap-5"
      )}>
        {voucherList.map((voucher, index) => (
           <div 
             key={index} 
             onClick={() => setSelectedVoucher(voucher)}
             className={cn(
               "relative rounded-[1.5rem] md:rounded-[2rem] overflow-hidden flex flex-col md:flex-row cursor-pointer group/voucher transition-all duration-300 shrink-0 snap-center outline outline-1 outline-transparent hover:outline-[#D94F3D]/30",
               voucherList.length > 1 ? "w-[90%] md:w-[480px]" : "w-full"
             )}
           >
             {/* Main voucher body */}
             <div className="bg-[#D94F3D] text-white p-5 md:p-6 lg:p-7 flex-1 flex flex-col justify-center relative overflow-hidden">
               {/* Pattern overlay */}
               <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
               {/* Glow effect */}
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

               <div className="relative z-10">
                 <div className="flex items-start justify-between mb-2">
                   <h4 className="text-xl md:text-2xl font-black leading-tight drop-shadow-sm pr-4 line-clamp-2" dangerouslySetInnerHTML={{ __html: voucher.judul }}></h4>
                 </div>
                 
                 <div className="flex flex-wrap items-end gap-3 mt-4 md:mt-5">
                   <span className="text-2xl md:text-[32px] font-black tracking-tighter text-[#FFE5B4] drop-shadow-md leading-none">
                     {typeof voucher.potongan === 'number' ? `Rp${voucher.potongan.toLocaleString('id-ID')}` : voucher.potongan || ''}
                   </span>
                 </div>
               </div>
             </div>
             
             {/* Divider Dashed with cutouts */}
             <div className="relative bg-[#D94F3D] md:bg-transparent flex flex-row md:flex-col items-center">
                 {/* Desktop cutouts */}
                 <div className="hidden md:block absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#FAFAFA] rounded-full z-10 shadow-[inner_0_2px_4px_rgba(0,0,0,0.1)]"></div>
                 <div className="hidden md:block absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#FAFAFA] rounded-full z-10 shadow-[inner_0_2px_4px_rgba(0,0,0,0.1)]"></div>
                 
                 {/* Mobile cutouts */}
                 <div className="md:hidden absolute top-1/2 -left-3 -translate-y-1/2 w-6 h-6 bg-[#FAFAFA] rounded-full z-10 shadow-[inner_0_2px_4px_rgba(0,0,0,0.1)]"></div>
                 <div className="md:hidden absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 bg-[#FAFAFA] rounded-full z-10 shadow-[inner_0_2px_4px_rgba(0,0,0,0.1)]"></div>
                 
                 {/* The dashed line */}
                 <div className="w-full h-px md:w-px md:h-full border-t-2 md:border-t-0 md:border-l-2 border-dashed border-white/30 my-0 md:mx-0"></div>
             </div>
             
             {/* Right/Bottom Action Area */}
             <div className="bg-[#B93826] p-4 md:p-6 lg:p-7 flex flex-row md:flex-col justify-between md:justify-center items-center gap-4 group-hover/voucher:bg-[#A63020] transition-colors duration-300 relative overflow-hidden" onClick={(e) => { e.stopPropagation(); setSelectedVoucher(voucher); }}>
                 <div className="absolute -bottom-6 -left-6 opacity-[0.05] pointer-events-none">
                   <Ticket size={100} className="-rotate-12" />
                 </div>
                 <div className="flex-1 md:flex-none">
                    <span className="inline-block bg-white/10 text-white border border-white/20 px-3 py-1.5 md:py-2 rounded-[0.75rem] text-[10px] md:text-[11px] font-black tracking-[0.2em] uppercase leading-none drop-shadow-sm backdrop-blur-sm whitespace-nowrap">
                       Promo Code
                    </span>
                 </div>
                 <button className="bg-[#FFE5B4] hover:bg-white text-[#B93826] font-black py-2.5 px-5 md:py-3 md:px-6 rounded-[1rem] transition-all duration-300 text-[12px] md:text-[13px] shadow-[0_4px_15px_rgb(0,0,0,0.1)] ring-2 ring-transparent group-hover/voucher:ring-[#FFE5B4]/50 whitespace-nowrap active:scale-95 uppercase tracking-wider relative z-10">
                   Klaim
                 </button>
             </div>
           </div>
        ))}
      </div>

      <VoucherModal 
        isOpen={selectedVoucher !== null} 
        onClose={() => setSelectedVoucher(null)} 
        voucher={selectedVoucher} 
      />
    </div>
  );
}
