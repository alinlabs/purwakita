import { motion } from 'motion/react';
import React from 'react';
import { Users } from 'lucide-react';

interface SectionPengisiProps {
  hideTitle?: boolean;
  event: any;
}

export default function SectionPengisi({ event, hideTitle = true }: SectionPengisiProps) {
  const speakers = event.eventSpeakers || event.pengisi_acara || event.pengurus || [];
  
  if (!speakers || speakers.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <Users size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Pengisi Acara</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Guest Stars / Speakers</h4>
        </div>
      )}
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
        {speakers.map((speaker: any, idx: number) => (
          <div key={idx} className="bg-white/80 backdrop-blur-sm border border-[#5C4C3C]/5 p-5 md:p-6 lg:p-8 rounded-[1.5rem] md:rounded-[2rem] flex flex-col items-center text-center transition-all duration-300 hover:shadow-[0_12px_30px_rgb(0,0,0,0.04)] hover:border-[#5C4C3C]/20 hover:-translate-y-2 group/speaker relative overflow-hidden">
            {/* Subtle glow effect behind avatar */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-[#D4A373]/10 rounded-full blur-[20px] transition-all duration-500 group-hover/speaker:bg-[#D4A373]/20 group-hover/speaker:w-32 group-hover/speaker:h-32"></div>

            <div className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden mb-5 border-2 border-white shadow-[0_8px_20px_rgb(0,0,0,0.08)] relative z-10 group-hover/speaker:scale-105 transition-transform duration-500">
              <img 
                src={speaker.avatar || speaker.foto || `https://ui-avatars.com/api/?name=${encodeURIComponent(speaker.name || speaker.nama || 'P')}&background=random`} 
                alt={speaker.name || speaker.nama} 
                className="w-full h-full object-cover scale-100 group-hover/speaker:scale-110 transition-transform duration-700"
              />
            </div>
            <h4 className="font-extrabold text-[#3B4D3F] text-[15px] md:text-lg mb-1.5 leading-tight tracking-tight relative z-10">{speaker.name || speaker.nama}</h4>
            <p className="text-[11px] md:text-xs text-[#5C4C3C]/60 font-black tracking-widest uppercase relative z-10">{speaker.role || speaker.peran || 'Pengisi Acara'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
