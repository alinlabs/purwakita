import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Ticket, X, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../../lib/utils';
import VoucherModal from '../../../components/DetailPages/shared/VoucherModal';

interface Voucher {
  judul: string;
  deskripsi: string;
  syarat: string;
  potongan: number | string;
  kode_voucher: string;
}

interface SectionVoucherAcaraProps {
  hideTitle?: boolean;
  event: any;
}

export default function SectionVoucherAcara({ event, hideTitle = true }: SectionVoucherAcaraProps) {
  const [selectedVoucher, setSelectedVoucher] = useState<Voucher | null>(null);
  let voucherList: Voucher[] = [];
  
  if (event.voucher) {
    try {
       let parsed = [];
       if (typeof event.voucher === 'string') {
          parsed = JSON.parse(event.voucher);
       } else if (Array.isArray(event.voucher)) {
          parsed = event.voucher;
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
        "flex",
        voucherList.length > 1 ? "overflow-x-auto gap-4 snap-x snap-mandatory hide-scrollbar pb-4" : "flex-col gap-4"
      )}>
        {voucherList.map((voucher, index) => (
           <div 
             key={index} 
             onClick={() => setSelectedVoucher(voucher)}
             className={cn(
               "bg-[#3B4D3F] text-white rounded-[2rem] overflow-hidden flex flex-row relative cursor-pointer hover:shadow-[0_12px_30px_rgb(0,0,0,0.15)] transition-all shrink-0 snap-center group/promo",
               voucherList.length > 1 ? "w-[90%] md:w-full" : "w-full"
             )}
           >
             {/* Decorative glow */}
             <div className="absolute top-0 right-1/4 w-32 h-32 bg-[#D4A373]/20 rounded-full blur-[40px] pointer-events-none transition-transform duration-700 group-hover/promo:scale-150"></div>

             <div className="p-5 sm:p-6 md:p-8 flex-1 flex flex-col justify-center relative z-10">
               <h4 className="text-xl md:text-2xl font-black mb-1 md:mb-2 leading-tight tracking-tight text-white">{voucher.judul}</h4>
               
               <div className="flex flex-wrap items-center gap-2 md:gap-3 mt-4 md:mt-6">
                 <span className="text-2xl md:text-3xl font-black text-[#D4A373] tracking-tighter">
                   {typeof voucher.potongan === 'number' ? `Rp ${voucher.potongan.toLocaleString('id-ID')}` : voucher.potongan || ''}
                 </span>
                 <span className="bg-[#5C4C3C]/80 text-[#FAFAFA] px-2.5 py-1 rounded-[0.5rem] text-[10px] md:text-[11px] font-bold tracking-[0.1em] uppercase shadow-inner">
                   PROMO TERBATAS
                 </span>
               </div>
             </div>
             
             {/* Ticket Cutout Dividers */}
             <div className="relative flex flex-col justify-between items-center w-8 shrink-0 relative z-10">
                <div className="w-8 h-4 bg-[#FAFAFA] rounded-b-full absolute top-0"></div>
                <div className="h-full w-px border-l-[3px] border-dashed border-white/20 my-4"></div>
                <div className="w-8 h-4 bg-[#FAFAFA] rounded-t-full absolute bottom-0"></div>
             </div>
             
             <div className="p-5 sm:p-6 md:p-8 bg-[#4A5D4E] flex flex-col justify-center items-center gap-3 relative z-10 transition-colors duration-300 group-hover/promo:bg-[#5C4C3C]" onClick={(e) => { e.stopPropagation(); setSelectedVoucher(voucher); }}>
                <button className="w-full max-w-[160px] bg-[#D4A373] hover:bg-[#E3B887] text-[#3B4D3F] font-black py-2.5 px-3 md:py-3 md:px-6 rounded-[1rem] transition-all hover:scale-105 duration-300 mt-0 md:mt-2 text-xs md:text-sm shadow-md whitespace-nowrap">
                  Klaim & Info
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
