import React from 'react';
import { motion } from 'motion/react';
import { Card } from '../../../../components/ui/Card';

interface SectionCardListProdukProps {
  produkList: any[];
  activeTab: string;
  searchQuery: string;
}

export default function SectionCardListProduk({ produkList, activeTab, searchQuery }: SectionCardListProdukProps) {
  if (produkList.length === 0) {
    return (
      <div className="p-8 text-center text-slate-500">
        Tidak ada produk barang yang ditemukan.
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      key={activeTab + searchQuery}
      className="p-4 md:p-8 grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-5"
    >
      {produkList.map((item) => {
        let priceStr = item.price;
        if (!priceStr || priceStr === '0' || priceStr === 'Rp 0') priceStr = 'Gratis';
        
        return (
          <Card 
            key={item.id}
            id={item.id}
            name={item.title || item.name}
            image={item.image || item.gallery?.[0]}
            price={priceStr}
            originalPrice={item.originalPrice}
            category={item.category || item.tokoName || 'Toko'}
            rating={item.rating}
            reviews={item.reviews}
            location={item.location}
            orientation="vertical"
            className="marketplace-card bg-[#5C4C3C] border-none"
            href={`/${item.tokoUsername || item.tokoSlug || item.toko_id || item.id_toko || (item.tokoName ? item.tokoName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') : item.tokoId)}/${(item.title || item.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}`}
          />
        );
      })}
    </motion.div>
  );
}
