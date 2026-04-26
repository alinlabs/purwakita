import React from 'react';
import { Store, ChevronRight, MessageCircle, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SectionProfilPenjualProps {
  hideTitle?: boolean;
  toko: any;
}

export default function SectionProfilPenjual({ toko, hideTitle = true }: SectionProfilPenjualProps) {
  if (!toko) return null;

  const tokoName = toko.name || toko.title || 'Nama Toko';
  const avatar = toko.avatar || toko.logo || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(tokoName) + '&background=8B4513&color=fff';

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 mt-4">
      <div className="bg-white/90 backdrop-blur-md border border-[#5C4C3C]/10 p-6 md:p-8 rounded-[2rem] shadow-[0_10px_40px_rgb(0,0,0,0.03)] hover:shadow-[0_15px_40px_rgb(0,0,0,0.06)] hover:border-[#5C4C3C]/20 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-8 overflow-hidden z-10 relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4A373]/10 rounded-full blur-[60px] opacity-60 pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#5C4C3C]/5 rounded-full blur-[40px] opacity-60 pointer-events-none translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="flex items-center gap-5 md:gap-6 z-10">
          <div className="w-[5.5rem] h-[5.5rem] md:w-[6.5rem] md:h-[6.5rem] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden bg-white border-2 border-white p-1 shrink-0 shadow-[0_8px_20px_rgb(0,0,0,0.05)] relative group-hover:scale-105 transition-transform duration-500">
            <div className="w-full h-full rounded-[1.25rem] md:rounded-[1.75rem] overflow-hidden relative">
               <img src={avatar} alt={tokoName} className="w-full h-full object-cover" />
               <div className="absolute inset-0 border border-black/5 rounded-[1.25rem] md:rounded-[1.75rem] pointer-events-none"></div>
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-1.5">
               <Store size={14} className="text-[#5C4C3C]/60"/>
               <span className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] text-[#5C4C3C]/60">Terverifikasi</span>
            </div>
            <h4 className="font-black text-[#3B4D3F] mb-1.5 text-xl md:text-2xl tracking-tight line-clamp-1">
              {tokoName}
            </h4>
            <div className="text-[13px] md:text-[14px] font-medium text-slate-500 flex items-center gap-2 flex-wrap">
               <span className="text-[#4A5D4E]/80">{toko.location || 'Purwakarta'}</span> <span className="text-[#5C4C3C]/20">•</span>
               <span className="flex items-center gap-1 bg-[#D4A373]/10 px-2 py-0.5 rounded-lg border border-[#D4A373]/20">
                 <Star size={12} className="text-[#D94F3D] fill-[#D94F3D]" />
                 <span className="font-extrabold text-[#D94F3D] mt-[1px]">{Number(toko.rating || 4.8).toFixed(1)}</span>
               </span>
               <span className="text-[#5C4C3C]/20">•</span> 
               <span className="font-bold text-[#3B4D3F]">{toko.followers || '1.2K'}</span> <span className="text-[#4A5D4E]/80">Pengikut</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3 w-full md:w-auto shrink-0 z-10 pt-2 border-t border-[#5C4C3C]/10 md:pt-0 md:border-none mt-2 md:mt-0">
          <button className="flex-1 md:flex-none border border-[#5C4C3C]/20 bg-white/50 backdrop-blur-md text-[#5C4C3C] px-5 py-3 rounded-[1.25rem] md:rounded-[1.5rem] text-[13px] md:text-[15px] font-black flex items-center justify-center gap-2.5 hover:bg-[#5C4C3C]/10 transition-all duration-300 shadow-sm hover:shadow-md active:scale-95 group/chat">
            <MessageCircle size={18} className="group-hover/chat:-rotate-12 transition-transform duration-300"/> <span className="mt-[2px]">Chat</span>
          </button>
          <Link 
            to={`/${toko.username || toko.id}`}
            className="flex-1 md:flex-none bg-[#5C4C3C] text-white px-6 md:px-7 py-3 rounded-[1.25rem] md:rounded-[1.5rem] text-[13px] md:text-[15px] font-black flex items-center justify-center gap-2.5 hover:bg-[#3B4D3F] transition-all duration-300 shadow-[0_4px_15px_rgb(92,76,60,0.3)] hover:shadow-[0_8px_20px_rgb(59,77,63,0.4)] hover:-translate-y-0.5 active:scale-95 group/btn"
          >
            <span className="mt-[2px] whitespace-nowrap">Lihat Toko</span> <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform duration-300"/>
          </Link>
        </div>
      </div>
    </div>
  );
}
