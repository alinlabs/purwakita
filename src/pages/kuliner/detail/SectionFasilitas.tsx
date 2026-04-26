import { motion } from 'motion/react';
import React from 'react';
import { Star, Clock, Utensils, CheckCircle2 } from 'lucide-react';

interface SectionFasilitasProps {
  hideTitle?: boolean;
  kuliner: any;
}

export default function SectionFasilitas({ kuliner, hideTitle = false }: SectionFasilitasProps) {
  const fasilitas = kuliner.facilities || kuliner.fasilitas || kuliner.highlights;
  
  if (!fasilitas || !Array.isArray(fasilitas) || fasilitas.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 lg:mb-12">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-5 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <Star size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">Fasilitas Tersedia</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Fasilitas</h4>
        </div>
      )}
      
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
           {fasilitas.map((fas: any, i: number) => {
              const fName = typeof fas === 'string' ? fas : (fas.name || fas.nama);
              if (!fName) return null;
              return (
                <div key={i} className="relative group/card flex items-center gap-4 p-4 md:p-5 bg-white/60 backdrop-blur-sm border border-[#5C4C3C]/5 rounded-[1.5rem] shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] hover:bg-white transition-all duration-500 overflow-hidden">
                   <div className="w-10 h-10 rounded-[1rem] bg-gradient-to-br from-[#5C4C3C]/10 to-transparent text-[#5C4C3C] flex items-center justify-center shrink-0 border border-[#5C4C3C]/10">
                     <CheckCircle2 size={18} strokeWidth={2.5} />
                   </div>
                   <p className="text-[14px] md:text-[15px] font-bold text-slate-800 leading-snug flex-1 min-w-0 break-words tracking-tight">{fName}</p>
                </div>
              )
           })}
        </div>
      </div>
    </div>
  );
}
