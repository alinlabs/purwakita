import React from 'react';
import { Ticket, CheckCircle2 } from 'lucide-react';
import { formatRupiah } from '../../../lib/utils';

// Helper parse JSON
const parseTiket = (data: any) => {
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

interface SectionTiketHargaProps {
  hideTitle?: boolean;
  event: any;
}

export default function SectionTiketHarga({ event, hideTitle = true }: SectionTiketHargaProps) {
  const tiketList = parseTiket(event.tiket || []);

  if (tiketList.length === 0) {
    const price = event.price || 'Gratis';
    return (
      <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
        <div className="flex items-center gap-4 mb-6 md:mb-8">
           <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
              <Ticket size={22} className="opacity-90"/>
           </div>
           <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Informasi Tiket</h3>
        </div>
      )}
      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Informasi Tiket</h4>
        </div>
      )}
        
        <div className="bg-white/80 backdrop-blur-sm border border-[#5C4C3C]/10 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-5 shadow-[0_4px_20px_rgb(0,0,0,0.02)]">
           <div className="flex flex-col items-center md:items-start w-full">
              <span className="text-[11px] md:text-xs text-[#5C4C3C]/60 tracking-[0.2em] uppercase font-black mb-2">Tiket Masuk / Registrasi</span>
              <span className="text-3xl md:text-4xl font-black text-[#D94F3D] tracking-tight drop-shadow-sm">{price}</span>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <Ticket size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Daftar Tiket</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Pilihan Tiket</h4>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 lg:gap-8">
         {tiketList.map((tiket: any, index: number) => {
            const hp = Number(tiket.harga_promo) || 0;
            const hn = Number(tiket.harga_normal) || 0;
            const isFree = hp === 0;
            
            return (
              <div key={index} className="flex flex-col h-full relative group/tiket transition-all duration-300 hover:-translate-y-1">
                 {/* Top part of ticket */}
                 <div className="bg-white/90 backdrop-blur-md border border-[#5C4C3C]/10 border-b-0 p-6 md:p-8 rounded-t-[1.5rem] shadow-[0_4px_15px_rgb(0,0,0,0.02)] flex flex-col flex-grow relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4A373]/5 rounded-full blur-[30px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                    <div className="mb-2">
                       <h4 className="text-xl md:text-2xl font-black text-[#3B4D3F] leading-tight tracking-tight mb-2 md:mb-3">{tiket.judul}</h4>
                       <p className="text-[14px] md:text-[15px] text-[#4A5D4E]/80 font-medium leading-[1.8]">{tiket.deskripsi}</p>
                    </div>
                    
                    {tiket.ketersediaan && tiket.ketersediaan.length > 0 && (
                      <div className="flex flex-col gap-2.5 mt-4 md:mt-5">
                         {tiket.ketersediaan.map((item: string, i: number) => (
                            <div key={i} className="flex items-start gap-3">
                               <CheckCircle2 size={16} className="text-[#D94F3D]/80 mt-[3px] flex-shrink-0" />
                               <span className="text-[14px] text-[#4A5D4E]/80 font-semibold">{item}</span>
                            </div>
                         ))}
                      </div>
                    )}
                 </div>
                 
                 {/* Ticket Perforation */}
                 <div className="relative flex items-center bg-transparent">
                    <div className="absolute left-0 w-4 h-8 bg-[#FAFAFA] rounded-r-full -ml-[1px] border-r border-[#5C4C3C]/10 border-y border-[#5C4C3C]/10 z-10 shadow-[inset_2px_0_4px_rgba(0,0,0,0.02)]"></div>
                    <div className="w-full h-px border-t-2 border-dashed border-[#5C4C3C]/20 z-10"></div>
                    <div className="absolute right-0 w-4 h-8 bg-[#FAFAFA] rounded-l-full -mr-[1px] border-l border-[#5C4C3C]/10 border-y border-[#5C4C3C]/10 z-10 shadow-[inset_-2px_0_4px_rgba(0,0,0,0.02)]"></div>
                 </div>
                 
                 {/* Bottom part of ticket */}
                 <div className="bg-white/90 backdrop-blur-md border border-[#5C4C3C]/10 border-t-0 p-6 md:p-8 rounded-b-[1.5rem] shadow-[0_4px_15px_rgb(0,0,0,0.02)] flex flex-col items-center justify-center relative overflow-hidden group-hover/tiket:bg-[#FAFAFA]/50 transition-colors duration-300">
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#D4A373]/5 rounded-full blur-[40px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
                    <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#5C4C3C]/60 mb-2.5">Harga Tiket</span>
                    <div className="flex flex-col items-center gap-0.5">
                       {hn > hp && !isFree && (
                          <span className="text-sm md:text-[15px] font-bold text-slate-400 line-through decoration-slate-300">{formatRupiah(hn)}</span>
                       )}
                       <span className="text-3xl md:text-4xl font-black text-[#D94F3D] tracking-tighter drop-shadow-sm">
                          {isFree ? 'Gratis' : formatRupiah(hp)}
                       </span>
                    </div>
                 </div>
              </div>
            );
         })}
      </div>
    </div>
  );
}
