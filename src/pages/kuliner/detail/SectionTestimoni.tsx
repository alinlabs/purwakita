import React from 'react';
import { MessageSquareText } from 'lucide-react';
import BoxTestimoni from '../../../components/DetailPages/shared/BoxTestimoni';

interface SectionTestimoniProps {  onWriteReview?: () => void;

  hideTitle?: boolean;
  kuliner: any;
}

export default function SectionTestimoni({ kuliner, hideTitle = false , onWriteReview }: SectionTestimoniProps) {
  const testimonials = kuliner.testimonials || kuliner.reviewsList || kuliner.testimoni;
  
  if (!testimonials || 
      (Array.isArray(testimonials) && testimonials.length === 0)) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 lg:mb-12">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <MessageSquareText size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">Testimoni Pengunjung</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-2">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Ulasan</h4>
        </div>
      )}
      
      <BoxTestimoni 
        testimonials={testimonials} 
        title=""
      onWriteReview={onWriteReview} />
    </div>
  );
}
