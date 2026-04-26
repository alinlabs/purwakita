import { motion } from 'motion/react';
import React from 'react';
import { Layers, CheckCircle2 } from 'lucide-react';

interface SectionUnsurBudayaProps {
  hideTitle?: boolean;
  budaya: any;
}

export default function SectionUnsurBudaya({ budaya, hideTitle = true }: SectionUnsurBudayaProps) {
  let unsur = budaya.unsur || budaya.sorotan || budaya.highlights || [];
  if (typeof unsur === 'string') {
    try { unsur = JSON.parse(unsur) } catch { unsur = [unsur] }
  }
  
  if (!unsur || unsur.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#8C6D46] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <Layers size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-black text-[#2C241B] tracking-tight font-serif">Unsur Budaya</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#8C6D46]/60">Elemen / Unsur</h4>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        {unsur.map((item: any, idx: number) => {
          const itemText = typeof item === 'string' ? item : (item.name || item.title || item.kegiatan || JSON.stringify(item));
          if (!itemText) return null;

          return (
             <div key={idx} className="bg-white/80 backdrop-blur-sm border border-[#8C6D46]/10 p-5 md:p-6 lg:p-7 rounded-[1.5rem] flex items-center gap-4 shadow-[0_4px_15px_rgb(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_25px_rgb(0,0,0,0.04)] hover:bg-white group/item relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4A373]/5 rounded-full blur-[20px] -translate-y-1/2 translate-x-1/2 pointer-events-none transition-transform duration-500 group-hover/item:scale-150"></div>
                
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#FAF4E8] text-[#8C6D46] flex items-center justify-center shrink-0 border border-[#8C6D46]/20 transition-colors duration-300 group-hover/item:bg-[#8C6D46] group-hover/item:text-[#FAF4E8] relative z-10">
                   <CheckCircle2 size={20} className="md:w-6 md:h-6" />
                </div>
                <p className="text-[15px] md:text-[16px] font-bold text-[#4A4036] leading-[1.6] relative z-10">{itemText}</p>
             </div>
          );
        })}
      </div>
    </div>
  );
}
