import React from 'react';
import BoxTestimoni from '../../../components/DetailPages/shared/BoxTestimoni';

interface SectionTestimoniProps {  onWriteReview?: () => void;

  hideTitle?: boolean;
  wisata: any;
}

export default function SectionTestimoni({ wisata, hideTitle = true , onWriteReview }: SectionTestimoniProps) {
  const testimonials = wisata.testimonials || wisata.reviewsList || wisata.testimoni;
  
  if (!testimonials || 
      (Array.isArray(testimonials) && testimonials.length === 0)) return null;

  return (
    <div className="mt-0 md:mt-8 pt-2 md:pt-0">
      <BoxTestimoni 
        testimonials={testimonials} 
        title="Testimoni Wisatawan"
      onWriteReview={onWriteReview} />
    </div>
  );
}
