import React from 'react';
import { Sparkles } from 'lucide-react';

interface SectionDeskripsiProps {
  wisata: any;
  hideTitle?: boolean;
}

export default function SectionDeskripsi({ wisata, hideTitle }: SectionDeskripsiProps) {
  const deskripsi = wisata.description || wisata.desc;

  if (!deskripsi) return null;

  return (
    <div className="relative group transition-all duration-500 w-full flex flex-col mb-4 md:mb-8">
      
      {!hideTitle && (
        <div className="flex items-center gap-4 mb-6">
           <div className="w-12 h-12 rounded-2xl bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
              <Sparkles size={22} className="opacity-90 purwa-icon" />
           </div>
           <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">Tentang Destinasi</h3>
        </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Sekilas</h4>
        </div>
      )}
      
      <div className="relative pl-5 md:pl-6 before:content-[''] before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[3px] before:bg-gradient-to-b before:from-[#5C4C3C]/60 before:to-[#5C4C3C]/10 before:rounded-full pr-2 md:pr-4">
         <p className="text-slate-700 leading-[1.85] whitespace-pre-wrap text-[15px] md:text-[16px] font-medium">
            {deskripsi}
         </p>
      </div>
    </div>
  );
}
