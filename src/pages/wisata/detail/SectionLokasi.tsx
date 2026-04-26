import React from 'react';
import { MapPin } from 'lucide-react';

interface SectionLokasiProps {
  hideTitle?: boolean;
  wisata: any;
}

export default function SectionLokasi({ wisata, hideTitle = false }: SectionLokasiProps) {
  const item = wisata || {};
  if (!item.mapUrl && !item.mapEmbedUrl && !item.location) return null;

  let finalUrl = item.mapUrl || item.mapEmbedUrl || '';
  if (!finalUrl) {
    finalUrl = `https://maps.google.com/maps?q=${encodeURIComponent((item.title || item.name || 'Lokasi') + ' Purwakarta')}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  } else if (finalUrl.startsWith('http') && !finalUrl.includes('output=embed')) {
      finalUrl += finalUrl.includes('?') ? '&output=embed' : '?output=embed';
  }

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 lg:mb-12">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6">
         <div className="w-12 h-12 rounded-2xl bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <MapPin size={24} />
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">Lokasi Peta</h3>
      </div>
      )}

      <div className="w-full h-[250px] md:h-[300px] lg:h-[350px] mt-4 rounded-2xl overflow-hidden border border-[#5C4C3C]/10 shadow-[0_8px_30px_rgb(0,0,0,0.03)] relative bg-slate-100">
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
