import React from 'react';
import { MapPin } from 'lucide-react';

interface SectionLokasiProps {
  hideTitle?: boolean;
  event: any;
}

export default function SectionLokasi({ event, hideTitle = true }: SectionLokasiProps) {
  const item = event || {};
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
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Lokasi Acara</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Peta Lokasi</h4>
        </div>
      )}

      <div className="w-full h-[250px] md:h-[300px] lg:h-[400px] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden border border-[#5C4C3C]/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative bg-[#F2F0EB]">
        <iframe 
           src={finalUrl} 
           className="absolute top-0 left-0 w-full h-full border-0 grayscale opacity-90 transition-all duration-700 hover:grayscale-0 hover:opacity-100" 
           allowFullScreen 
           loading="lazy" 
           referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        <div className="absolute inset-0 border border-black/5 rounded-[1.5rem] md:rounded-[2rem] pointer-events-none"></div>
      </div>
    </div>
  );
}
