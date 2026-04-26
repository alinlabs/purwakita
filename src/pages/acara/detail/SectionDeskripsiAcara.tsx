import React from 'react';
import { AlignLeft } from 'lucide-react';

interface SectionDeskripsiAcaraProps {
  hideTitle?: boolean;
  event: any;
}

export default function SectionDeskripsiAcara({ event, hideTitle = true }: SectionDeskripsiAcaraProps) {
  const deskripsi = event.description || event.desc;

  if (!deskripsi) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Tentang Acara</h4>
        </div>
      )}
      
      <div className="bg-white/50 backdrop-blur-sm border border-[#5C4C3C]/5 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 lg:p-10 shadow-[0_4px_20px_rgb(0,0,0,0.01)] hover:shadow-[0_12px_30px_rgb(0,0,0,0.03)] transition-all duration-300">
        <p className="text-[15px] md:text-[17px] font-medium text-[#4A5D4E]/80 leading-[1.9] md:leading-[2] whitespace-pre-wrap">
          {deskripsi}
        </p>
      </div>
    </div>
  );
}
