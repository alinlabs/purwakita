import React from 'react';
import { ScrollText, AlignLeft } from 'lucide-react';

interface SectionSejarahDeskripsiProps {
  hideTitle?: boolean;
  budaya: any;
  showDeskripsiOnly?: boolean;
  showSejarahOnly?: boolean;
}

export default function SectionSejarahDeskripsi({ budaya, showDeskripsiOnly, showSejarahOnly, hideTitle = true }: SectionSejarahDeskripsiProps) {
  const description = budaya.description || budaya.desc || budaya.deskripsi;
  const history = budaya.sejarah;

  if (!description && !history) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10">
      {description && !showSejarahOnly && (
        <div className="mb-0 relative">
          {/* Subtle quote-like accent left */}
          <div className="hidden lg:block absolute -left-6 top-1.5 bottom-1.5 w-1 bg-gradient-to-b from-[#8C6D46] to-transparent rounded-full opacity-30"></div>
          
          <p className="text-[17px] md:text-[19px] lg:text-[21px] font-medium text-[#4A4036] leading-[1.9] md:leading-[2.1] whitespace-pre-wrap font-serif drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
            {description}
          </p>
        </div>
      )}

      {history && !showDeskripsiOnly && (
        <div className="mb-6 md:mb-8 mt-4 md:mt-8">
      {!hideTitle && (
           <div className="flex items-center gap-4 mb-6 md:mb-8">
             <div className="w-12 h-12 rounded-[1rem] bg-[#8C6D46] text-white flex items-center justify-center shadow-sm flex-shrink-0">
                <ScrollText size={22} className="opacity-90"/>
             </div>
             <h3 className="text-xl md:text-2xl font-black text-[#2C241B] tracking-tight font-serif">Sejarah Budaya</h3>
          </div>
      )}
      
      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#8C6D46]/60">Catatan Sejarah</h4>
        </div>
      )}
          
          <div className="bg-white/60 backdrop-blur-sm border border-[#8C6D46]/10 p-6 md:p-8 lg:p-10 rounded-[1.5rem] md:rounded-[2rem] shadow-[0_4px_20px_rgb(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_12px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
             {/* Decorative watermark/icon */}
             <div className="absolute -bottom-8 -right-8 opacity-[0.03] pointer-events-none transform -rotate-12">
               <ScrollText size={200} />
             </div>

            <p className="text-[15px] md:text-[17px] font-medium text-[#4A4036]/90 leading-[1.9] md:leading-[2] whitespace-pre-wrap relative z-10">
              {history}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
