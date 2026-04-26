import React from 'react';
import { AlignLeft } from 'lucide-react';

interface SectionDeskripsiProps {
  penginapan: any;
  hideTitle?: boolean;
  hideCard?: boolean;
}

export default function SectionDeskripsi({ penginapan, hideTitle, hideCard }: SectionDeskripsiProps) {
  const deskripsi = penginapan.description || penginapan.desc;

  if (!deskripsi) return null;

  return (
    <div className="relative group transition-all duration-500 h-full flex flex-col mb-4 md:mb-6 lg:mb-12">
      {!hideTitle && (
        <div className="flex items-center gap-4 mb-6 md:mb-8">
           <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
              <AlignLeft size={22} className="opacity-90" />
           </div>
           <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Menyelami Konsep</h3>
        </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Tentang Penginapan</h4>
        </div>
      )}
      
      <div className={hideCard ? "prose prose-slate max-w-none flex-1" : "bg-white/80 backdrop-blur-sm border border-[#5C4C3C]/5 p-6 md:p-8 rounded-[1.5rem] shadow-[0_4px_20px_rgb(0,0,0,0.02)] prose prose-slate max-w-none flex-1 hover:shadow-[0_12px_30px_rgb(0,0,0,0.04)] transition-all duration-300"}>
         <p className="text-[#4A5D4E]/80 font-medium leading-[1.8] whitespace-pre-wrap text-[15px] md:text-[16px] m-0">
            {deskripsi}
         </p>
      </div>
    </div>
  );
}
