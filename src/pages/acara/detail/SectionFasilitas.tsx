import { motion } from 'motion/react';
import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';

interface SectionFasilitasProps {
  hideTitle?: boolean;
  event: any;
}

export default function SectionFasilitas({ event, hideTitle = true }: SectionFasilitasProps) {
  const facilities = event.facilities || event.fasilitas || [];
  
  if (!facilities || facilities.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <Star size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Fasilitas</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Fasilitas Acara</h4>
        </div>
      )}
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 lg:gap-5">
        {facilities.map((fasilitas: any, idx: number) => {
          const fasName = typeof fasilitas === 'string' ? fasilitas : (fasilitas.name || fasilitas.nama);
          if (!fasName) return null;
          return (
            <div key={idx} className="bg-white/80 backdrop-blur-sm border border-[#5C4C3C]/5 p-5 md:p-6 rounded-[1.5rem] flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-start gap-4 transition-all duration-300 hover:shadow-[0_10px_25px_rgb(0,0,0,0.04)] hover:border-[#5C4C3C]/15 hover:-translate-y-1 text-center sm:text-left group/fas">
               <div className="w-10 h-10 md:w-12 md:h-12 rounded-[1rem] bg-[#5C4C3C]/5 text-[#4A5D4E] flex items-center justify-center shrink-0 border border-[#5C4C3C]/10 group-hover/fas:bg-[#4A5D4E] group-hover/fas:text-white transition-colors duration-300">
                  <CheckCircle2 size={20} className="md:w-6 md:h-6" />
               </div>
               <div className="flex flex-col justify-center h-full">
                 <p className="text-[14px] md:text-[15px] font-extrabold text-[#3B4D3F] leading-tight">{fasName}</p>
               </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
