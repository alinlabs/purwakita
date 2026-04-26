import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export default function SectionDayaTarik({ wisata, hideTitle }: { wisata: any, hideTitle?: boolean }) {
  const dayaTarik = wisata.daya_tarik || wisata.sorotan;
  
  if (!dayaTarik || !Array.isArray(dayaTarik) || dayaTarik.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6">
      {!hideTitle && (
        <div className="flex items-center gap-4 mb-5 md:mb-6">
           <div className="w-12 h-12 rounded-2xl bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
              <Sparkles size={24} />
           </div>
           <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">Sorotan Utama</h3>
        </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Daya Tarik</h4>
        </div>
      )}
      
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
           {dayaTarik.map((dt: any, i: number) => {
              const dtName = typeof dt === 'string' ? dt : (dt.name || dt.judul);
              if (!dtName) return null;
              return (
                <div key={i} className="relative group/card p-4 md:p-5 bg-white/60 backdrop-blur-sm border border-[#5C4C3C]/5 rounded-[1.5rem] shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] hover:bg-white transition-all duration-500 overflow-hidden flex items-center gap-4">
                   <div className="w-10 h-10 rounded-[1rem] bg-gradient-to-br from-[#5C4C3C]/10 to-transparent text-[#5C4C3C] flex items-center justify-center shrink-0 border border-[#5C4C3C]/10">
                     <CheckCircle2 size={18} strokeWidth={2.5} />
                   </div>
                   <p className="text-[14px] md:text-[15px] font-bold text-slate-800 leading-snug flex-1 min-w-0 break-words tracking-tight">{dtName}</p>
                </div>
              )
           })}
        </div>
      </div>
    </div>
  );
}
