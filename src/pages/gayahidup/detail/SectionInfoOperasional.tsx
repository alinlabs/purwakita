import React from 'react';
import { Clock } from 'lucide-react';

interface SectionInfoOperasionalProps {
  hideTitle?: boolean;
  data: any;
}

export default function SectionInfoOperasional({ data, hideTitle = true }: SectionInfoOperasionalProps) {
  let infoPenting = data.importantInfos || data.informasi_penting || data.operatingHours || data.jamBuka || data.jam_operasional;
  if (typeof infoPenting === 'string') {
    try {
      const parsed = JSON.parse(infoPenting);
      infoPenting = parsed;
    } catch {}
  }

  if (!infoPenting || (typeof infoPenting === 'object' && Object.keys(infoPenting).length === 0)) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <Clock size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Informasi Penting</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Jam Operasional</h4>
        </div>
      )}
      
      <div className="bg-white/80 backdrop-blur-sm border border-[#5C4C3C]/5 p-6 md:p-8 rounded-[1.5rem] shadow-[0_4px_20px_rgb(0,0,0,0.02)] overflow-hidden">
        <div className="text-[15px] md:text-[16px] font-medium text-slate-600 leading-[1.8]">
          {typeof infoPenting === 'string' ? (
            <p className="whitespace-pre-wrap text-[#4A5D4E]/80">{infoPenting}</p>
          ) : Array.isArray(infoPenting) ? (
            <div className="flex flex-col gap-5">
              {infoPenting.map((item, idx) => {
                 const label = item.label || item.judul || item.title || `Info ${idx+1}`;
                 const text = item.keterangan || item.desc || item.deskripsi || item.text || item.value || JSON.stringify(item);
                 return (
                    <div key={idx} className="flex flex-col sm:flex-row sm:items-start justify-between border-b border-[#5C4C3C]/5 pb-5 last:border-0 last:pb-0 gap-2 sm:gap-4">
                       <span className="font-bold text-slate-800 text-[15px] tracking-tight sm:w-1/3">{label}</span>
                       <span className="text-slate-500 font-medium text-[14px] leading-relaxed sm:flex-1">{text}</span>
                    </div>
                 );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-5">
               {Object.entries(infoPenting).map(([day, time]: [string, any], idx) => {
                  const timeText = typeof time === 'string' ? time : (time?.text || time?.teks || time?.jam || time?.keterangan || JSON.stringify(time));
                  return (
                    <div key={idx} className="flex items-center justify-between border-b border-[#5C4C3C]/5 pb-5 last:border-0 last:pb-0 gap-4">
                       <span className="font-bold text-slate-800 text-[15px] md:text-[16px] tracking-tight capitalize">{day}</span>
                       <span className="text-slate-500 font-medium text-[14px] md:text-[15px] bg-[#5C4C3C]/5 px-3 py-1 rounded-[0.5rem]">{timeText}</span>
                    </div>
                  );
               })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
