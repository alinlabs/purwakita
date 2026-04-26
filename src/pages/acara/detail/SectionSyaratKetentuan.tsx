import React from 'react';
import { FileText, AlertCircle } from 'lucide-react';

interface SectionSyaratKetentuanProps {
  hideTitle?: boolean;
  event: any;
}

export default function SectionSyaratKetentuan({ event, hideTitle = true }: SectionSyaratKetentuanProps) {
  let rawInfos = event.importantInfos || event.info_penting || [];
  
  if (typeof rawInfos === 'string') {
    try { rawInfos = JSON.parse(rawInfos.replace(/'/g, '"')); } catch {
        try { rawInfos = JSON.parse(rawInfos); } catch {}
    }
  }

  if (Array.isArray(rawInfos)) {
      rawInfos = rawInfos.map((r: any) => {
          if (typeof r === 'string' && r.trim().startsWith('{')) {
              try { return JSON.parse(r); } catch { return r; }
          }
          return r;
      });
  }

  let items: any[] = [];
  
  const processObject = (obj: any) => {
      if (!obj) return;
      if (obj.label || obj.title || obj.name) {
          items.push({
             label: String(obj.label || obj.title || obj.name || 'Informasi').trim(),
             keterangan: String(obj.keterangan || obj.desc || obj.description || obj.value || JSON.stringify(obj)).trim()
          });
      } else {
          Object.keys(obj).forEach(key => {
             items.push({
                 label: String(key).trim(),
                 keterangan: String(obj[key]).trim()
             });
          });
      }
  };

  if (Array.isArray(rawInfos)) {
      rawInfos.forEach((item: any) => {
          if (typeof item === 'object' && item !== null) {
              processObject(item);
          } else {
              items.push({ label: 'Informasi', keterangan: String(item).trim() });
          }
      });
  } else if (typeof rawInfos === 'object' && rawInfos !== null) {
      processObject(rawInfos);
  } else if (rawInfos) {
      items.push({ label: 'Informasi', keterangan: String(rawInfos).trim() });
  }

  const parsedInfos = items;

  if (!parsedInfos || parsedInfos.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <FileText size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Syarat & Ketentuan</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Informasi Penting & S&K</h4>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        {parsedInfos.map((item: any, idx: number) => (
           <div key={idx} className="p-5 md:p-6 lg:p-7 rounded-[1.5rem] bg-white/80 backdrop-blur-sm border border-[#5C4C3C]/10 shadow-[0_4px_15px_rgb(0,0,0,0.02)] flex flex-col gap-2.5 hover:shadow-[0_10px_25px_rgb(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300">
             <div className="flex items-center gap-2.5 mb-1.5">
                <AlertCircle size={16} className="text-[#D94F3D]/80" />
                <h4 className="font-extrabold text-[15px] md:text-lg text-[#3B4D3F] capitalize leading-tight">{item.label}</h4>
             </div>
             <p className="font-medium text-[14px] md:text-[15px] text-[#4A5D4E]/80 leading-[1.8] whitespace-pre-line ml-6 md:ml-[1.65rem]">{item.keterangan}</p>
           </div>
        ))}
      </div>
    </div>
  );
}
