import React from 'react';
import { Activity } from 'lucide-react';

interface SectionKegiatanProps {
  hideTitle?: boolean;
  budaya: any;
}

export default function SectionKegiatan({ budaya, hideTitle = true }: SectionKegiatanProps) {
  let kegiatanList = budaya.kegiatan || budaya.budayaKegiatanList || [];
  if (typeof kegiatanList === 'string') {
    try { kegiatanList = JSON.parse(kegiatanList) } catch { kegiatanList = [] }
  }
  
  if (!kegiatanList || kegiatanList.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16 mt-6 lg:mt-12">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#8C6D46] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <Activity size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-black text-[#2C241B] tracking-tight font-serif">Kegiatan Pelestarian</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#8C6D46]/60">Program Terkait</h4>
        </div>
      )}

      <div className="flex flex-col gap-4 md:gap-5">
        {kegiatanList.map((kegiatan: any, idx: number) => {
          const title = typeof kegiatan === 'string' ? kegiatan : (kegiatan.title || kegiatan.nama || kegiatan.name || kegiatan.judul);
          const text = typeof kegiatan === 'string' ? '' : (kegiatan.description || kegiatan.desc || kegiatan.deskripsi);
          
          return (
            <div key={idx} className="bg-white/80 backdrop-blur-sm border border-[#8C6D46]/10 p-6 md:p-8 lg:p-10 rounded-[1.5rem] md:rounded-[2rem] shadow-[0_4px_15px_rgb(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_12px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 relative overflow-hidden group/kegiatan">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4A373]/5 rounded-full blur-[30px] -translate-y-1/2 translate-x-1/2 pointer-events-none transition-transform duration-700 group-hover/kegiatan:scale-150"></div>

              <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6 relative z-10">
                 <div className="flex-1">
                    <h4 className="font-extrabold text-[#2C241B] text-[17px] md:text-xl mb-2 lg:mb-3">{title}</h4>
                    {text && <p className="text-[15px] md:text-[16px] font-medium text-[#4A4036]/80 leading-[1.8]">{text}</p>}
                 </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
