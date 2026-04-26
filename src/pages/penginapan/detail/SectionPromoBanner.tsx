import React, { useState } from 'react';
import { Ticket, CheckCircle2 } from 'lucide-react';
import { cn, formatRupiah } from '../../../lib/utils';
import ResponsiveModal from '../../../components/DetailPages/shared/ResponsiveModal';
import VoucherModal from '../../../components/DetailPages/shared/VoucherModal';

const parseVoucherData = (data: any) => {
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

export default function SectionPromoBanner({ penginapan }: { penginapan: any }) {
  let vouchers = parseVoucherData(penginapan.promoPenginapan || penginapan.promo || penginapan.voucher || []);
  
  const [copiedVoucher, setCopiedVoucher] = useState<string | null>(null);
  const [selectedVoucher, setSelectedVoucher] = useState<any>(null);

  if (!vouchers || vouchers.length === 0) return null;

  const handleCopyVoucher = (code: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(code);
    setCopiedVoucher(code);
    setTimeout(() => setCopiedVoucher(null), 2000);
  };

  return (
    <div className="mb-8 w-full">
      <h4 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2">
        <Ticket className="text-amber-800" size={18} /> Tersedia Voucher
      </h4>
      <div className="flex overflow-x-auto hide-scrollbar gap-4 pb-4 touch-pan-y">
        {vouchers.map((voucher: any, idx: number) => {
          const potong = voucher.potongan || voucher.discount || '';
          const judul = voucher.judul || voucher.title || 'Voucher Spesial';
          const code = voucher.code_voucher || voucher.kode_voucher || voucher.code || `VCR-${idx}`;

          let formattedPotong = potong;
          if (/^\d+$/.test(String(potong))) {
            formattedPotong = formatRupiah(Number(potong));
          }

          return (
            <div 
              key={`voucher-${idx}`} 
              onClick={() => setSelectedVoucher(voucher)}
              className="shrink-0 w-full min-w-full relative bg-gradient-to-br from-[#5C4C3C] to-[#3B4D3F] rounded-[1.5rem] p-5 sm:p-6 overflow-hidden flex flex-col justify-between shadow-[0_4px_20px_rgba(92,76,60,0.15)] hover:shadow-[0_12px_30px_rgba(92,76,60,0.25)] hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-[40px] pointer-events-none transition-all"></div>
              
              <div className="flex flex-col z-10 flex-1 w-full mb-4">
                 <div className="flex items-center gap-2 mb-2">
                   <Ticket size={16} className="text-[#E8DCC4]"/>
                   <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/80">Penawaran Eksklusif</span>
                 </div>
                 <h4 className="font-extrabold text-white text-[16px] sm:text-lg tracking-tight mb-2 leading-snug drop-shadow-sm">{judul}</h4>
                 <div className="flex items-center gap-2.5 mt-2">
                    <span className="font-black text-[#E8DCC4] text-[20px] sm:text-2xl drop-shadow-sm">{formattedPotong}</span>
                 </div>
              </div>

              {/* Divider Dashed inline style logic */}
              <div className="border-t-2 border-dashed border-white/20 w-full mb-4 z-10"></div>

              <div className="z-10 flex justify-between items-center w-full">
                 <span className="text-xs text-white/80 font-medium">Syarat & Ketentuan berlaku</span>
                 <span className="text-sm font-bold text-white group-hover:text-[#E8DCC4] transition-colors flex items-center gap-1">Detail &gt;</span>
              </div>
            </div>
          );
        })}
      </div>

      <VoucherModal 
        isOpen={selectedVoucher !== null}
        onClose={() => setSelectedVoucher(null)}
        voucher={selectedVoucher}
      />
    </div>
  );
}
