import React from 'react';
import { AlertCircle, FileText } from 'lucide-react';

interface SectionInfoAdatProps {
  hideTitle?: boolean;
  budaya: any;
}

export default function SectionInfoAdat({ budaya, hideTitle = true }: SectionInfoAdatProps) {
  let infos = budaya.importantInfos || budaya.info_penting || budaya.informasi_penting || budaya.aturan_adat || budaya.custom_info || budaya.informasi_adat || [];
  if (typeof infos === 'string') {
    try {
      const parsed = JSON.parse(infos);
      if (Array.isArray(parsed)) infos = parsed;
      else if (typeof parsed === 'object' && parsed !== null) {
        infos = Object.entries(parsed).map(([key, value]) => ({ label: key, keterangan: value }));
      } else infos = [infos];
    } catch {
      infos = [infos];
    }
  } else if (infos && !Array.isArray(infos) && typeof infos === 'object') {
    infos = Object.entries(infos).map(([key, value]) => ({ label: key, keterangan: value }));
  } else if (infos && !Array.isArray(infos)) {
    infos = [infos];
  }

  const parsedInfos = (infos || []).map((item: any) => {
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
      if (obj.label !== undefined || obj.name !== undefined || obj.title !== undefined || obj.keterangan !== undefined || obj.desc !== undefined) {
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
      
      const keys = Object.keys(obj);
      if (keys.length === 1) {
         return {
            label: keys[0],
            keterangan: String(obj[keys[0]]).trim()
         };
      }
    }
    
    return {
      label: 'Informasi',
      keterangan: typeof obj === 'string' ? obj.trim() : JSON.stringify(obj)
    };
  });

  // Flat out nested items just in case
  const finalInfos: any[] = [];
  for (const info of parsedInfos) {
     if (typeof info.keterangan === 'string' && info.keterangan.startsWith('{') && info.label === 'Informasi') {
        try {
           const parsed = JSON.parse(info.keterangan);
           if (typeof parsed === 'object' && parsed !== null) {
             for (const [key, value] of Object.entries(parsed)) {
                finalInfos.push({ label: key, keterangan: String(value) });
             }
             continue;
           }
        } catch(e) {}
     }
     finalInfos.push(info);
  }

  if (!finalInfos || finalInfos.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#8C6D46] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <FileText size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-black text-[#2C241B] tracking-tight font-serif">Aturan & Adat Istiadat</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4 mt-2">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#8C6D46]/60">Informasi Penting</h4>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        {finalInfos.map((item: any, idx: number) => (
           <div key={idx} className="p-5 md:p-6 lg:p-7 rounded-[1.5rem] bg-white/80 backdrop-blur-sm border border-[#8C6D46]/10 shadow-[0_4px_15px_rgb(0,0,0,0.02)] flex flex-col gap-2.5 hover:shadow-[0_10px_25px_rgb(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300">
             <div className="flex items-center gap-2.5 mb-1.5">
                <AlertCircle size={16} className="text-[#8C6D46]/80" />
                <h4 className="font-extrabold text-[15px] md:text-lg text-[#2C241B] capitalize leading-tight">{item.label}</h4>
             </div>
             <p className="font-medium text-[14px] md:text-[15px] text-[#4A4036]/80 leading-[1.8] whitespace-pre-line ml-6 md:ml-[1.65rem]">{item.keterangan}</p>
           </div>
        ))}
      </div>
    </div>
  );
}
