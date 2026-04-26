import { motion } from 'motion/react';
import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';

interface SectionFasilitasProps {
  hideTitle?: boolean;
  data: any;
}

export default function SectionFasilitas({ data, hideTitle = true }: SectionFasilitasProps) {
  let fasilitas = data.facilities || data.fasilitas || [];
  if (typeof fasilitas === 'string') {
    try {
      const parsed = JSON.parse(fasilitas);
      fasilitas = Array.isArray(parsed) ? parsed : [fasilitas];
    } catch {
      fasilitas = [fasilitas];
    }
  }
  
  if (!fasilitas || fasilitas.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <Star size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Fasilitas Lengkap</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Kenyamanan Anda</h4>
        </div>
      )}
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {fasilitas.map((item: any, idx: number) => {
          const name = typeof item === 'string' ? item : (item.name || item.nama);
          if (!name) return null;

          return (
             <div key={idx} className="bg-white border border-[#5C4C3C]/5 p-4 md:p-5 rounded-[1.25rem] flex items-center gap-3 md:gap-4 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:border-[#5C4C3C]/20 transition-all duration-300 group/item">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-[1rem] bg-[#5C4C3C]/5 text-[#5C4C3C] flex items-center justify-center shrink-0 group-hover/item:bg-[#5C4C3C]/10 transition-colors">
                   <CheckCircle2 size={16} className="md:w-5 md:h-5 opacity-80" />
                </div>
                <span className="text-[13px] md:text-[14px] font-bold text-slate-700 leading-tight tracking-tight capitalize">
                  {name}
                </span>
             </div>
          );
        })}
      </div>
    </div>
  );
}
