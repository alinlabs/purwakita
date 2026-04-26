import { motion } from 'motion/react';
import React from 'react';
import { Card } from '../../../../components/ui/Card';
import { Store } from 'lucide-react';

interface SectionEtalaseProdukProps {
  hideTitle?: boolean;
  produkList: any[];
}

export default function SectionEtalaseProduk({ produkList, hideTitle = true, toko }: SectionEtalaseProdukProps & { toko?: any }) {
  if (produkList.length === 0) {
    return (
      <div className="mb-8 border border-[#5C4C3C]/10 bg-white/50 backdrop-blur-sm border-dashed rounded-[2rem] p-8 md:p-12 text-center text-slate-500 shadow-[0_4px_20px_rgb(0,0,0,0.01)] flex flex-col items-center gap-4">
        <Store size={48} className="text-slate-300" />
        <p className="text-[15px] md:text-base font-medium text-slate-500 leading-[1.8] max-w-md mx-auto">Toko ini belum memiliki informasi atau produk yang aktif untuk dipajang pada etalase ini.</p>
      </div>
    );
  }

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <Store size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Etalase Keunggulan</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-6 px-1">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Koleksi Produk</h4>
        </div>
      )}
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
        {produkList.map((item) => (
           <Card 
             key={item.id}
             id={item.id}
             username={toko?.username || toko?.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
             href={`/${toko?.username || toko?.slug || (toko?.name ? toko.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') : toko?.id)}/${(item.title || item.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}`}
             name={item.title || item.name}
             image={item.image || item.gallery?.[0]}
             price={item.price}
             originalPrice={item.originalPrice}
             category={item.category || 'Terlaris'}
             rating={item.rating}
             reviews={item.reviews}
             location={item.location}
             orientation="vertical"
             className="marketplace-card bg-[#5C4C3C] border-none"
           />
        ))}
      </div>
    </div>
  );
}
