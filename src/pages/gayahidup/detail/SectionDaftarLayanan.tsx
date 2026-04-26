import { motion } from 'motion/react';
import React from 'react';
import { Tag } from 'lucide-react';

interface SectionDaftarLayananProps {
  hideTitle?: boolean;
  data: any;
}

export default function SectionDaftarLayanan({ data, hideTitle = true }: SectionDaftarLayananProps) {
  let services = data.services || data.layanan || data.aktivitas || data.activities || data.harga_paket || [];
  if (typeof services === 'string') {
    try {
      const parsed = JSON.parse(services);
      services = Array.isArray(parsed) ? parsed : [services];
    } catch {
      services = [services];
    }
  }
  const singlePrice = data.price || data.harga_tiket || data.harga;
  
  if ((!services || services.length === 0) && !singlePrice) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <Tag size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Aktivitas & Layanan</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Pilihan Layanan</h4>
        </div>
      )}
      
      {services && services.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
           {services.map((svc: any, idx: number) => {
              const name = typeof svc === 'string' ? svc : (svc.name || svc.nama || svc.item || svc.title || svc.judul);
              const price = typeof svc === 'string' ? '' : (svc.price || svc.harga || svc.harga_paket);
              const desc = typeof svc === 'string' ? '' : (svc.description || svc.desc || svc.deskripsi);
              if (!name) return null;

              return (
                 <div key={idx} className="bg-white border border-[#5C4C3C]/5 hover:border-[#5C4C3C]/20 p-5 md:p-6 lg:p-7 rounded-[1.5rem] shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] transition-all duration-300 flex flex-col justify-between group/svc">
                    <div>
                       <h4 className="font-bold text-slate-800 text-[16px] md:text-[18px] mb-3 leading-snug tracking-tight group-hover/svc:text-[#D94F3D] transition-colors">{name}</h4>
                       {desc && <p className="text-[14px] md:text-[15px] font-medium text-slate-500 leading-relaxed mb-5">{desc}</p>}
                    </div>
                    {price && (
                       <div className="mt-auto pt-4 border-t border-[#5C4C3C]/5 flex items-end justify-between">
                          <span className="text-[11px] md:text-xs text-slate-400 uppercase font-bold tracking-wider">Mulai dari</span>
                          <span className="font-black text-[#5C4C3C] text-[18px] tracking-tight">{price}</span>
                       </div>
                    )}
                 </div>
              );
           })}
        </div>
      ) : singlePrice ? (
        <div className="bg-gradient-to-r from-[#5C4C3C]/5 to-[#D4A373]/5 border border-[#5C4C3C]/10 p-6 md:p-8 rounded-[1.5rem] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
           <div>
              <h4 className="font-bold text-[#3B4D3F] text-lg lg:text-xl tracking-tight mb-1">Layanan Standard</h4>
              <p className="text-[14px] text-slate-500 font-medium">Berdasarkan informasi pihak penyelenggara</p>
           </div>
           <div className="flex flex-col items-start sm:items-end">
              <span className="text-[11px] md:text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-[0.15em]">Estimasi Biaya</span>
              <span className="font-black text-[#D94F3D] text-[24px] tracking-tight">{singlePrice}</span>
           </div>
        </div>
      ) : null}
    </div>
  );
}
