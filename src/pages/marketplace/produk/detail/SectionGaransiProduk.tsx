import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface Garansi {
  nama: string;
  keterangan: string;
  masa_berlaku: string;
  syarat: string[];
}

interface SectionGaransiProdukProps {
  hideTitle?: boolean;
  produk: any;
}

export default function SectionGaransiProduk({ produk, hideTitle = true }: SectionGaransiProdukProps) {
  let garansiList: Garansi[] = [];
  
  if (produk.garansi) {
    try {
       let parsed = [];
       if (typeof produk.garansi === 'string') {
          parsed = JSON.parse(produk.garansi);
       } else if (Array.isArray(produk.garansi)) {
          parsed = produk.garansi;
       }
       
       if (Array.isArray(parsed)) {
          garansiList = parsed.map((item: any) => {
             const cleanItem: any = {};
             for (const key in item) {
                if (Object.prototype.hasOwnProperty.call(item, key)) {
                   cleanItem[key.trim()] = item[key];
                }
             }
             if (Array.isArray(cleanItem.syarat)) {
               cleanItem.syarat = cleanItem.syarat.map((s: string) => s.trim());
             }
             return cleanItem as Garansi;
          });
       }
    } catch (e) {
       console.error("Failed to parse garansi", e);
    }
  }

  if (garansiList.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <ShieldCheck size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Garansi Toko</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Jaminan Garansi</h4>
        </div>
      )}
      
      <div className="flex flex-col gap-4 md:gap-5">
        {garansiList.map((garansi, index) => (
           <div key={index} className="bg-white/80 backdrop-blur-sm border border-[#5C4C3C]/5 rounded-[1.5rem] p-6 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] hover:border-[#5C4C3C]/20 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between w-full">
              <div className="mb-4">
                 <div className="flex justify-between items-start mb-3">
                    <span className="font-extrabold text-[#3B4D3F] text-lg lg:text-xl tracking-tight">{garansi.nama}</span>
                    <span className="px-3 py-1.5 bg-[#4A5D4E]/10 text-[#4A5D4E] text-[11px] md:text-xs font-bold rounded-lg tracking-widest uppercase shadow-sm">
                       {garansi.masa_berlaku}
                    </span>
                 </div>
                 <p className="text-[14px] md:text-[15px] text-[#4A5D4E]/80 font-medium leading-[1.8]">{garansi.keterangan}</p>
              </div>
              
              {garansi.syarat && garansi.syarat.length > 0 && (
                <div className="bg-[#5C4C3C]/[0.02] rounded-[1rem] p-5 mt-2 border border-[#5C4C3C]/5">
                   <p className="text-[11px] text-[#5C4C3C]/60 font-black uppercase tracking-[0.2em] mb-3">Syarat & Ketentuan</p>
                   <ul className="list-disc pl-4 text-[13px] text-slate-500 font-medium space-y-2 leading-relaxed">
                     {garansi.syarat.map((s, i) => (
                       <li key={i}>{s}</li>
                     ))}
                   </ul>
                </div>
              )}
           </div>
        ))}
      </div>
    </div>
  );
}
