import React, { useState } from 'react';
import { cn } from '../../../lib/utils';
import ResponsiveModal from './ResponsiveModal';

interface BoxGaleriProps {
  itemId: string;
  images: string[];
  title: string;
  category?: string;
  rating?: number | string;
  reviews?: number | string;
  className?: string;
}

export default function BoxGaleri({
  images,
  title,
  className
}: BoxGaleriProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  if (!images || images.length === 0) return null;

  return (
    <>
      <div className={cn("w-full grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4", className)}>
        {images.map((img, idx) => (
          <div 
            key={idx} 
            onClick={() => setSelectedImage(img)}
            className={cn(
              "relative overflow-hidden rounded-2xl group cursor-pointer shadow-sm hover:shadow-md transition-shadow",
              // Buat gambar pertama lebih besar di awal
              idx === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
            )}
          >
            <img 
              src={img} 
              alt={`${title} - Galeri ${idx + 1}`} 
              className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
          </div>
        ))}
      </div>

      <ResponsiveModal
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        title="Galeri"
        maxWidth="max-w-5xl"
      >
        <div className="w-full h-full flex items-center justify-center p-4">
          {selectedImage && (
            <img 
              src={selectedImage} 
              alt="Full screen preview" 
              className="max-w-full max-h-full object-contain rounded-xl"
            />
          )}
        </div>
      </ResponsiveModal>
    </>
  );
}
