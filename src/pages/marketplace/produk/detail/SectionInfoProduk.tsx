import React from 'react';
import { Star } from 'lucide-react';

interface SectionInfoProdukProps {
  hideTitle?: boolean;
  produk: any;
}

export default function SectionInfoProduk({ produk, hideTitle = true }: SectionInfoProdukProps) {
  const isGratis = produk.price === 'Gratis' || produk.price === '0';

  return (
    <div className="relative w-full mb-6 lg:mb-8 mt-4 md:mt-2 group">
      <div className="bg-white/80 backdrop-blur-sm border text-left border-[#5C4C3C]/5 rounded-[1.5rem] md:rounded-[2rem] p-6 lg:p-8 shadow-[0_4px_20px_rgb(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_12px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
         {/* Subtle corner badge glow */}
         <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#D4A373]/10 rounded-full blur-[40px] pointer-events-none group-hover:bg-[#D4A373]/20 transition-all duration-700"></div>

         <div className="flex items-center gap-2 mb-4 relative z-10">
            {produk.category && (
              <span className="px-3 py-1.5 bg-[#5C4C3C]/5 text-[#5C4C3C] text-[11px] md:text-[12px] font-bold rounded-lg uppercase tracking-[0.2em]">
                {produk.category}
              </span>
            )}
         </div>
         
         <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#3B4D3F] mb-4 leading-snug tracking-tight relative z-10 drop-shadow-sm">{produk.title || produk.name}</h1>
         
         <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-[14px] md:text-[15px] text-slate-500 relative z-10">
           {Number(produk.rating) > 0 && (
             <span className="flex items-center gap-1.5 font-bold text-[#5C4C3C] bg-[#5C4C3C]/5 px-3 py-1.5 rounded-lg border border-[#5C4C3C]/5">
               <Star size={16} className="fill-[#D4A373] text-[#D4A373]" />
               {produk.rating} {produk.reviews ? <span className="text-slate-400 font-medium ml-0.5">({produk.reviews} ulasan)</span> : ''}
             </span>
           )}
           {Number(produk.terjual) > 0 && (
             <span className="flex items-center gap-2 font-medium tracking-wide">
               <span className="w-1.5 h-1.5 rounded-full bg-[#5C4C3C]/30"></span>
               Terjual <span className="font-bold text-[#5C4C3C]">{produk.terjual}</span>
             </span>
           )}
           {produk.kondisi && (
             <span className="flex items-center gap-2 font-medium tracking-wide">
               <span className="w-1.5 h-1.5 rounded-full bg-[#5C4C3C]/30"></span>
               Kondisi: <span className="font-bold text-[#5C4C3C]">{produk.kondisi}</span>
             </span>
           )}
         </div>
      </div>
    </div>
  );
}
