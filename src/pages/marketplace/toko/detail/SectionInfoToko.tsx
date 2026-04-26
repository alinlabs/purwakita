import React from 'react';
import { MapPin } from 'lucide-react';

interface SectionInfoTokoProps {
  hideTitle?: boolean;
  toko: any;
}

export default function SectionInfoToko({ toko, hideTitle = true }: SectionInfoTokoProps) {
  const item = toko || {};
  if (!item.mapUrl && !item.mapEmbedUrl && !item.location) return null;

  let finalUrl = item.mapUrl || item.mapEmbedUrl || '';
  if (!finalUrl) {
    finalUrl = `https://maps.google.com/maps?q=${encodeURIComponent((item.title || item.name || 'Lokasi') + ' Purwakarta')}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  } else if (finalUrl.startsWith('http') && !finalUrl.includes('output=embed')) {
      finalUrl += finalUrl.includes('?') ? '&output=embed' : '?output=embed';
  }

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <MapPin size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Informasi & Lokasi Toko</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4 mt-8 lg:mt-0">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Pusat Lokasi</h4>
        </div>
      )}

      <div className="w-full h-[250px] md:h-[300px] lg:h-[350px] mt-4 rounded-[1.5rem] overflow-hidden border border-[#5C4C3C]/10 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] transition-all duration-300 relative bg-slate-100">
        <iframe 
           src={finalUrl} 
           className="absolute top-0 left-0 w-full h-full border-0" 
           allowFullScreen 
           loading="lazy" 
           referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}
