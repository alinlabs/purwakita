import React from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface SectionGaleriTokoProps {
  hideTitle?: boolean;
  toko: any;
}

export default function SectionGaleriToko({ toko, hideTitle = true }: SectionGaleriTokoProps) {
  const item = toko || {};
  
  // Extract images
  let images: string[] = [];
  if (item.gallery && item.gallery.length > 0) {
    images = item.gallery;
  } else if (item.gambar && Array.isArray(item.gambar) && item.gambar.length > 0) {
    images = item.gambar;
  } else if (item.images && item.images.length > 0) {
    images = item.images;
  }

  // If no images exist outside of cover/logo, don't show the gallery
  if (!images || images.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      <div className="columns-2 lg:columns-3 gap-3 md:gap-4 space-y-3 md:space-y-4 pt-4 lg:pt-0">
        {images.map((img: string, idx: number) => (
          <div 
            key={idx} 
            className="rounded-[1.25rem] md:rounded-[1.5rem] overflow-hidden cursor-pointer hover:opacity-90 hover:scale-[1.02] transition-all bg-white shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] border border-[#5C4C3C]/5 break-inside-avoid relative group/img"
          >
             <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/10 transition-colors duration-300 z-10 pointer-events-none"></div>
             <img src={img} alt={`Galeri Toko ${idx + 1}`} className="w-full h-auto object-cover relative z-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
