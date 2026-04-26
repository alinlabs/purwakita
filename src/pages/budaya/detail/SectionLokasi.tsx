import React from 'react';
import { MapPin } from 'lucide-react';

interface SectionLokasiProps {
  hideTitle?: boolean;
  budaya: any;
}

export default function SectionLokasi({ budaya, hideTitle = true }: SectionLokasiProps) {
  const item = budaya || {};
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
         <div className="w-12 h-12 rounded-[1rem] bg-[#8C6D46] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <MapPin size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-black text-[#2C241B] tracking-tight font-serif">Lokasi Pemetaan</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#8C6D46]/60">Titik Kordinat / Maps</h4>
        </div>
      )}

      <div className="w-full h-[250px] md:h-[350px] lg:h-[400px] mt-4 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden border-[6px] border-white shadow-[0_12px_40px_rgb(0,0,0,0.06)] relative bg-slate-100 group-hover:shadow-[0_20px_50px_rgb(0,0,0,0.1)] transition-shadow duration-500">
        <iframe 
           src={finalUrl} 
           className="absolute top-0 left-0 w-full h-full border-0 filter grayscale-[0.2] contrast-[0.95] group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-700" 
           allowFullScreen 
           loading="lazy" 
           referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}
