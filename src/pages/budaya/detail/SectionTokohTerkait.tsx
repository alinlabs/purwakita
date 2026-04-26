import { motion } from 'motion/react';
import React from 'react';
import { Users } from 'lucide-react';

interface SectionTokohTerkaitProps {
  hideTitle?: boolean;
  budaya: any;
}

export default function SectionTokohTerkait({ budaya, hideTitle = true }: SectionTokohTerkaitProps) {
  let tokohList = budaya.tokoh_terkait || budaya.tokohTerkait || [];
  if (typeof tokohList === 'string') {
    try { tokohList = JSON.parse(tokohList) } catch { tokohList = [] }
  }
  
  if (!tokohList || tokohList.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16 mt-6 lg:mt-12">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#8C6D46] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <Users size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-black text-[#2C241B] tracking-tight font-serif">Tokoh Terkait / Pelaku Seni</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#8C6D46]/60">Eksponen / Praktisi</h4>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
        {tokohList.map((tokoh: any, idx: number) => {
          const name = typeof tokoh === 'string' ? tokoh : (tokoh.name || tokoh.nama || tokoh.title || 'Tanpa Nama');
          const role = typeof tokoh === 'string' ? 'Tokoh Penting' : (tokoh.role || tokoh.peran || 'Tokoh Penting');
          const avatar = typeof tokoh !== 'string' ? (tokoh.poto || tokoh.foto || tokoh.avatar || tokoh.image) : null;
          
          return (
            <div key={idx} className="bg-white/80 backdrop-blur-sm border border-[#8C6D46]/5 p-5 md:p-6 lg:p-8 rounded-[1.5rem] md:rounded-[2rem] flex flex-col items-center text-center transition-all duration-300 hover:shadow-[0_12px_30px_rgb(0,0,0,0.04)] hover:border-[#8C6D46]/20 hover:-translate-y-2 group/tokoh relative overflow-hidden">
              {/* Subtle glow effect behind avatar */}
              <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-[#D4A373]/10 rounded-full blur-[20px] transition-all duration-500 group-hover/tokoh:bg-[#D4A373]/20 group-hover/tokoh:w-32 group-hover/tokoh:h-32"></div>

              <div className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden mb-5 border-2 border-white shadow-[0_8px_20px_rgb(0,0,0,0.08)] bg-[#FAF4E8] relative z-10 group-hover/tokoh:scale-105 transition-transform duration-500">
                <img 
                  src={avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`} 
                  alt={name} 
                  className="w-full h-full object-cover scale-100 group-hover/tokoh:scale-110 transition-transform duration-700 sepia-[0.2] group-hover/tokoh:sepia-0"
                />
              </div>
              <h4 className="font-extrabold text-[#2C241B] text-[15px] md:text-lg mb-1.5 leading-tight tracking-tight relative z-10">{name}</h4>
              <p className="text-[11px] md:text-xs text-[#8C6D46]/70 font-black tracking-widest uppercase relative z-10">{role}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
