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

interface SectionVoucherPenginapanProps {
  hideTitle?: boolean;
  penginapan: any;
}

export default function SectionVoucherPenginapan({ penginapan, hideTitle = true }: SectionVoucherPenginapanProps) {
  const [selectedVoucher, setSelectedVoucher] = useState<Voucher | null>(null);
  let voucherList: Voucher[] = [];
  
  const rawVoucher = penginapan.promoPenginapan || penginapan.promo || penginapan.voucher;
  if (rawVoucher) {
    try {
       let parsed = [];
       if (typeof rawVoucher === 'string') {
          parsed = JSON.parse(rawVoucher);
       } else if (Array.isArray(rawVoucher)) {
          parsed = rawVoucher;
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
        {voucherList.map((voucher, index) => {
           const title = voucher.judul || (voucher as any).nama_voucher || 'Voucher Spesial';
           const code = voucher.kode_voucher || (voucher as any).code_voucher || 'VOUCHER';
           
           return (
           <div 
             key={index} 
             onClick={() => setSelectedVoucher(voucher)}
             className={cn(
               "bg-gradient-to-br from-[#5C4C3C] to-[#3B4D3F] text-white rounded-[1.5rem] overflow-hidden flex flex-col relative cursor-pointer shadow-[0_8px_30px_rgba(92,76,60,0.2)] hover:shadow-[0_15px_40px_rgba(92,76,60,0.3)] hover:-translate-y-1 transition-all duration-300 shrink-0 snap-center",
               voucherList.length > 1 ? "w-[90%] md:w-full" : "w-full"
             )}
           >
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-[40px] pointer-events-none transition-all"></div>
             
             <div className="p-5 md:p-6 flex-1 flex flex-col justify-center relative z-10">
               <div className="flex items-center gap-2 mb-2">
                 <Ticket size={16} className="text-[#E8DCC4]"/>
                 <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/80">Penawaran Eksklusif</span>
               </div>
               <h4 className="text-xl md:text-xl font-extrabold mb-1 leading-tight text-white drop-shadow-sm">{title}</h4>
               
               <div className="flex flex-wrap items-center gap-3 mt-4">
                 <span className="text-3xl font-black text-[#E8DCC4] drop-shadow-sm">
                   {typeof voucher.potongan === 'number' ? `Rp ${voucher.potongan.toLocaleString('id-ID')}` : voucher.potongan || ''}
                 </span>
               </div>
             </div>
             
             {/* Divider Dashed */}
             <div className="border-t-2 border-dashed border-white/20 mx-4 relative z-10"></div>
             
             <div className="p-4 px-6 flex justify-between items-center relative z-10">
                <span className="text-[12px] text-white/80 font-medium">Syarat & Ketentuan berlaku</span>
                <span className="text-sm font-bold text-white group-hover:text-[#E8DCC4] transition-colors flex items-center gap-1">Detail &gt;</span>
             </div>
           </div>
        )})}
      </div>

      <VoucherModal 
        isOpen={selectedVoucher !== null} 
        onClose={() => setSelectedVoucher(null)} 
        voucher={selectedVoucher} 
      />
    </div>
  );
}
