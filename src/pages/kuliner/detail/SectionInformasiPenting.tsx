import React from 'react';
import { Info, HelpCircle } from 'lucide-react';
import { cn } from '../../../lib/utils';

export default function SectionInformasiPenting({ kuliner, hideTitle = false }: { kuliner: any, hideTitle?: boolean }) {
  let rawInfo = kuliner.informasiPenting || kuliner.informasi_penting;
  
  if (!rawInfo) return null;

  let infoObject: Record<string, string> = {};
  if (typeof rawInfo === 'string') {
    try {
      infoObject = JSON.parse(rawInfo);
    } catch {
      return null;
    }
  } else if (typeof rawInfo === 'object') {
    infoObject = rawInfo;
  }

  const keys = Object.keys(infoObject);
  if (keys.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 mt-0 lg:mb-16">
      {!hideTitle && (
        <div className="flex items-center gap-4 mb-6 md:mb-8">
           <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
              <Info size={22} className="opacity-90"/>
           </div>
           <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">Perlu Diketahui</h3>
        </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Informasi Penting</h4>
        </div>
      )}
      
      <div className="grid grid-cols-1 gap-3 md:gap-4">
        {keys.map((key, i) => (
           <div key={i} className="p-5 md:p-6 rounded-[1.5rem] bg-white border border-[#5C4C3C]/5 shadow-[0_4px_20px_rgb(0,0,0,0.02)] flex flex-col gap-2 hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] transition-all duration-300">
             <div className="flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-[#5C4C3C]/40"></div>
               <h4 className="font-bold text-[14px] md:text-[15px] text-slate-800 capitalize leading-tight tracking-tight">{key}</h4>
             </div>
             <p className="font-medium text-[14px] md:text-[15px] text-slate-600 leading-relaxed whitespace-pre-line pl-5">{infoObject[key]}</p>
           </div>
        ))}
      </div>
    </div>
  );
}
