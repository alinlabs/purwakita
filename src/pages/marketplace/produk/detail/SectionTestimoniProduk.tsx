import React from 'react';
import BoxTestimoni from '../../../../components/DetailPages/shared/BoxTestimoni';
import { MessageCircleHeart } from 'lucide-react';

interface SectionTestimoniProdukProps {  onWriteReview?: () => void;

  hideTitle?: boolean;
  produk: any;
}

export default function SectionTestimoniProduk({ produk, hideTitle = true , onWriteReview }: SectionTestimoniProdukProps) {
  let testimoniList = [];
  
  if (produk.testimoni) {
    try {
       let parsed = [];
       if (typeof produk.testimoni === 'string') {
          parsed = JSON.parse(produk.testimoni);
       } else if (Array.isArray(produk.testimoni)) {
          parsed = produk.testimoni;
       }
       if (Array.isArray(parsed)) {
          testimoniList = parsed.map((item: any) => {
             const cleanItem: any = {};
             for (const key in item) {
                if (Object.prototype.hasOwnProperty.call(item, key)) {
                   cleanItem[key.trim()] = item[key];
                }
             }
             if (typeof cleanItem.tanggal === 'string') cleanItem.tanggal = cleanItem.tanggal.replace(/\s+/g, '');
             if (typeof cleanItem.id_pengguna === 'string') cleanItem.id_pengguna = cleanItem.id_pengguna.replace(/\s+/g, '');
             if (typeof cleanItem.ulasan === 'string') cleanItem.ulasan = cleanItem.ulasan.trim();
             return cleanItem;
          });
       }
    } catch (e) {
       console.error("Failed to parse testimoni", e);
    }
  }

  if (testimoniList.length === 0) return null;

  // Transform data format to fit BoxTestimoni if needed, or simply pass it 
  // since BoxTestimoni can handle a JSON string or an array directly
  const formattedTestimonials = testimoniList.map((t: any) => ({
     ...t,
     rating: t.penilaian || t.rating,
     user_id: t.id_pengguna || t.user_id,
     date: t.tanggal || t.date,
  }));

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-2 md:mb-4">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <MessageCircleHeart size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Ulasan Pembeli</h3>
      </div>
      )}

      <div className="w-full">
        <BoxTestimoni 
          testimonials={formattedTestimonials} 
          title={hideTitle ? "Ulasan Pembeli" : ""}
          className="!mt-0"
          onWriteReview={onWriteReview} 
        />
      </div>
    </div>
  );
}
