import React from 'react';
import { Users } from 'lucide-react';

export default function SectionPengikut({ toko, hideTitle = true }: { toko: any, hideTitle?: boolean }) {
  let followers = toko.pengikut;
  if (typeof followers === 'string') {
    try {
      followers = JSON.parse(followers);
    } catch {
      followers = [];
    }
  }

  if (!Array.isArray(followers) || followers.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <Users size={22} className="opacity-90" />
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Pengikut Toko</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Komunitas Toko</h4>
        </div>
      )}
      
      <div className="bg-gradient-to-r from-[#5C4C3C]/5 to-[#D4A373]/5 border border-[#5C4C3C]/10 p-6 md:p-8 rounded-[1.5rem] flex items-center justify-between sm:justify-start gap-6 sm:gap-8 hover:shadow-[0_4px_20px_rgb(0,0,0,0.02)] transition-all duration-300">
         <div className="text-5xl text-[#D94F3D] font-black tracking-tighter drop-shadow-sm">{followers.length}</div>
         <div className="text-[#3B4D3F]/80 font-medium leading-snug">Pengguna terdaftar yang<br/>setia mengikuti toko ini</div>
      </div>
    </div>
  );
}
