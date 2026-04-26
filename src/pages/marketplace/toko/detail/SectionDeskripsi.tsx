import React from 'react';

export default function SectionDeskripsi({ toko }: { toko: any }) {
  const deskripsi = toko.deskripsi || toko.description || toko.desc;

  if (!deskripsi) return null;

  return (
    <div className="w-full relative group transition-all duration-500 mb-6 lg:mb-12 mt-4 md:mt-2">
      <div className="bg-white/80 backdrop-blur-sm border border-[#5C4C3C]/5 p-6 md:p-8 rounded-[1.5rem] shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgb(0,0,0,0.04)] transition-all duration-300 prose prose-slate prose-lg max-w-none flex-1">
         <p className="text-[#4A5D4E]/80 font-medium leading-[1.8] whitespace-pre-wrap text-[15px] md:text-[16px] m-0">
            {deskripsi}
         </p>
      </div>
    </div>
  );
}
