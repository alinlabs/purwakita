import React from 'react';
import { FileText, AlertCircle } from 'lucide-react';

interface SectionAturanInapProps {
  hideTitle?: boolean;
  penginapan: any;
}

export default function SectionAturanInap({ penginapan, hideTitle = true }: SectionAturanInapProps) {
  const deskripsi = penginapan.description || penginapan.desc;

  let importantInfos = penginapan.importantInfos || penginapan.info_penting || [];
  
  if (typeof importantInfos === 'string') {
    try {
      importantInfos = JSON.parse(importantInfos);
    } catch {
      // Biarkan sebagai string jika bukan JSON
    }
  }

  // Transformasi menjadi struktur array list yang seragam [{label: 'x', keterangan: 'y'}]
  let infoList: any[] = [];
  
  if (Array.isArray(importantInfos)) {
    infoList = importantInfos;
  } else if (importantInfos && typeof importantInfos === 'object') {
    for (const [key, value] of Object.entries(importantInfos)) {
      if (key !== 'label' && key !== 'name' && key !== 'title' && typeof value === 'string') {
        infoList.push({ label: key, keterangan: value });
      } else if (key === 'label' || key === 'name' || key === 'title') {
        infoList.push(importantInfos);
        break;
      } else {
        infoList.push({ label: key, keterangan: typeof value === 'object' ? JSON.stringify(value) : String(value) });
      }
    }
  } else if (importantInfos) {
    infoList = [importantInfos];
  }

  const parsedInfos = infoList.map((item: any) => {
    let obj = item;
    if (typeof item === 'string' && item.includes('{') && item.includes('}')) {
      try {
        const cleanedStr = item.replace(/'/g, '"');
        obj = JSON.parse(cleanedStr);
      } catch (e) {
        try { obj = JSON.parse(item); } catch (e2) { obj = item; }
      }
    }
    
    if (typeof obj === 'object' && obj !== null) {
      if (obj.label && obj.keterangan) return obj;

      const normalizedObject: any = {};
      for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
          normalizedObject[key.trim().toLowerCase()] = obj[key];
        }
      }
      
      const label = normalizedObject.label || normalizedObject.name || normalizedObject.title || 'Informasi';
      const keterangan = normalizedObject.keterangan || normalizedObject.desc || normalizedObject.description || normalizedObject.value || JSON.stringify(obj);

      return {
         label: String(label).trim(),
         keterangan: String(keterangan).trim()
      };
    }
    
    return {
      label: 'Informasi',
      keterangan: String(obj).trim()
    };
  });

  if (!parsedInfos || parsedInfos.length === 0) return null;

  return (
    <div className="flex flex-col gap-6 lg:gap-12 w-full mb-6 md:mb-10 mt-0 lg:mb-16">
      <div className="relative group transition-all duration-500 w-full">
      {!hideTitle && (
        <div className="flex items-center gap-4 mb-6 md:mb-8">
           <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
              <AlertCircle size={22} className="opacity-90"/>
           </div>
           <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Aturan & Info Penting</h3>
        </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Kebijakan Penginapan</h4>
        </div>
      )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {parsedInfos.map((item: any, idx: number) => (
             <div key={idx} className="p-5 md:p-6 rounded-[1.5rem] bg-white border border-[#5C4C3C]/5 shadow-[0_4px_20px_rgb(0,0,0,0.02)] flex flex-col gap-2 hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] transition-all duration-300">
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-[#5C4C3C]/40"></div>
                 <h4 className="font-bold text-[14px] md:text-[15px] text-slate-800 capitalize leading-tight tracking-tight">{item.label}</h4>
               </div>
               <p className="font-medium text-[14px] md:text-[15px] text-slate-600 leading-relaxed whitespace-pre-line pl-5">{item.keterangan}</p>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}
