import { motion } from 'motion/react';
import React from 'react';
import { Check, Coffee } from 'lucide-react';

interface SectionFasilitasProps {
  hideTitle?: boolean;
  wisata: any;
}

export default function SectionFasilitas({ wisata, hideTitle = false }: SectionFasilitasProps) {
  const fasilitas = wisata.facilities || wisata.fasilitas || wisata.highlights || [];
  
  if (!fasilitas || fasilitas.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 lg:mb-12">
      
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-2xl bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <Coffee size={22} className="opacity-90 purwa-icon" />
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">Fasilitas Tersedia</h3>
      </div>
      )}
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
        {fasilitas.map((item: any, idx: number) => {
          const name = typeof item === 'string' ? item : (item.name || item.nama);
          if (!name) return null;
          return (
            <div key={idx} className="flex items-center gap-4 p-4 md:p-5 rounded-[1.5rem] border border-[#5C4C3C]/5 bg-white/80 backdrop-blur-md shadow-[0_4px_20px_rgb(0,0,0,0.02)] transition-all duration-300 group/item hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] hover:-translate-y-0.5 hover:bg-white">
              <div className="w-10 h-10 rounded-[1rem] bg-gradient-to-br from-[#5C4C3C]/10 to-transparent flex items-center justify-center shrink-0 border border-[#5C4C3C]/10">
                 <Check className="text-[#5C4C3C] transition-colors" size={18} strokeWidth={3} />
              </div>
              <span className="text-[14.5px] font-bold text-slate-800 leading-tight tracking-tight">{name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
