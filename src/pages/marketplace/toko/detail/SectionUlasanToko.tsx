import React from 'react';
import { MessageSquareText } from 'lucide-react';
import BoxTestimoni from '../../../../components/DetailPages/shared/BoxTestimoni';

interface SectionUlasanTokoProps {  onWriteReview?: () => void;

  hideTitle?: boolean;
  toko: any;
}

export default function SectionUlasanToko({ toko, hideTitle = true , onWriteReview }: SectionUlasanTokoProps) {
  const testimonials = toko.testimonials || toko.reviewsList || toko.testimoni;
  
  if (!testimonials || 
      (Array.isArray(testimonials) && testimonials.length === 0)) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 mt-8 lg:mt-0 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <MessageSquareText size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Ulasan Pembeli</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Feedback Pelanggan</h4>
        </div>
      )}
      
      <BoxTestimoni 
        testimonials={testimonials} 
        title=""
      onWriteReview={onWriteReview} />
    </div>
  );
}
