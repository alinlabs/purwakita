import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Ticket, X } from 'lucide-react';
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

interface SectionVoucherWisataProps {
  hideTitle?: boolean;
  wisata: any;
}

export default function SectionVoucherWisata({ wisata, hideTitle = true }: SectionVoucherWisataProps) {
  const [selectedVoucher, setSelectedVoucher] = useState<Voucher | null>(null);
  let voucherList: Voucher[] = [];
  
  if (wisata.voucher) {
    try {
       let parsed = [];
       if (typeof wisata.voucher === 'string') {
          parsed = JSON.parse(wisata.voucher);
       } else if (Array.isArray(wisata.voucher)) {
          parsed = wisata.voucher;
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
               "bg-[#cc0000] text-white rounded-[2rem] overflow-hidden flex flex-row relative cursor-pointer hover:shadow-lg transition-all shrink-0 snap-center",
               voucherList.length > 1 ? "w-[90%] md:w-full" : "w-full"
             )}
           >
             <div className="p-4 sm:p-6 md:p-8 flex-1 flex flex-col justify-center">
               <h4 className="text-xl md:text-2xl font-extrabold mb-2 md:mb-3 leading-tight text-white">{voucher.judul}</h4>
               
               <div className="flex flex-wrap items-center gap-2 md:gap-3 mt-auto">
                 <span className="text-2xl md:text-3xl font-black text-[#ffcc00]">
                   {typeof voucher.potongan === 'number' ? `Rp ${voucher.potongan.toLocaleString('id-ID')}` : voucher.potongan || ''}
                 </span>
                 <span className="bg-[#b30000] text-white px-2 py-1 rounded-full text-[10px] md:text-xs font-bold tracking-wider uppercase">
                   PROMO
                 </span>
               </div>
             </div>
             
             {/* Divider Dashed */}
             <div className="border-l-2 border-dashed border-white/40"></div>
             
             <div className="p-4 sm:p-6 md:p-8 bg-[#b30000] flex flex-col justify-center items-center gap-3" onClick={(e) => { e.stopPropagation(); setSelectedVoucher(voucher); }}>
                <button className="w-full max-w-[160px] bg-[#ffcc00] hover:bg-[#ffdb4d] text-[#cc0000] font-bold py-2 px-3 md:py-3 md:px-6 rounded-xl transition-colors mt-0 md:mt-2 text-xs md:text-sm shadow-sm ring-2 ring-transparent focus:ring-[#ffcc00]/50 whitespace-nowrap">
                  Lihat Detail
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
