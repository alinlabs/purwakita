import React from 'react';
import { ListChecks } from 'lucide-react';

interface SectionSpesifikasiProdukProps {
  hideTitle?: boolean;
  produk: any;
}

export default function SectionSpesifikasiProduk({ produk, hideTitle = true }: SectionSpesifikasiProdukProps) {
  let spekUtama: Record<string, string> = {};
  
  if (produk.spesifikasi) {
    try {
       let parsed = typeof produk.spesifikasi === 'string' ? JSON.parse(produk.spesifikasi) : produk.spesifikasi;
       
       if (Array.isArray(parsed)) {
          parsed.forEach((item: any) => {
             if (item && item.label && item.isi) {
                spekUtama[item.label.trim()] = item.isi;
             }
          });
       } else if (typeof parsed === 'object' && parsed !== null) {
          for (const key in parsed) {
             if (Object.prototype.hasOwnProperty.call(parsed, key)) {
                spekUtama[key.trim()] = parsed[key];
             }
          }
       }
    } catch (e) {
       console.error("Failed to parse spesifikasi", e);
    }
  }

  // Handle berat and dimensi
  if (produk.berat !== undefined && produk.berat !== null) {
    spekUtama['Berat'] = `${produk.berat} Gram`;
  }

  if (produk.dimensi) {
    try {
       let dimParsed = typeof produk.dimensi === 'string' ? JSON.parse(produk.dimensi) : produk.dimensi;
       if (dimParsed && typeof dimParsed === 'object') {
          const cleanDim: any = {};
          for (const key in dimParsed) {
             if (Object.prototype.hasOwnProperty.call(dimParsed, key)) {
                cleanDim[key.trim()] = dimParsed[key];
             }
          }
          if (cleanDim.panjang !== undefined && cleanDim.lebar !== undefined && cleanDim.tinggi !== undefined) {
             spekUtama['Dimensi (P x L x T)'] = `${cleanDim.panjang} x ${cleanDim.lebar} x ${cleanDim.tinggi} cm`;
          }
       }
    } catch(e) {
       console.error("Failed to parse dimensi", e);
    }
  }

  if (Object.keys(spekUtama).length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <ListChecks size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Spesifikasi</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Spesifikasi Utama</h4>
        </div>
      )}
      
      <div className="bg-white/80 backdrop-blur-sm border border-[#5C4C3C]/5 rounded-[1.5rem] overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgb(0,0,0,0.04)] transition-all duration-300">
        <ul className="divide-y divide-[#5C4C3C]/5">
          {Object.entries(spekUtama).map(([key, value], index) => (
            <li key={index} className="flex flex-col sm:flex-row sm:items-center px-6 md:px-8 py-4 md:py-5 hover:bg-[#5C4C3C]/[0.02] transition-colors duration-300">
              <span className="text-[14px] text-slate-500 tracking-wider uppercase font-bold sm:w-1/3 mb-1 sm:mb-0 opacity-80">{key}</span>
              <span className="font-bold text-[#4A5D4E] text-[15px] sm:w-2/3 leading-snug">{value}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
