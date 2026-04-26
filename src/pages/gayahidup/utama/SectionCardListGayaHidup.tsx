import React from 'react';
import { motion } from 'motion/react';
import { Card } from '../../../components/ui/Card';

interface SectionCardListGayaHidupProps {
  list: any[];
  activeTab: string;
  searchQuery: string;
}

export default function SectionCardListGayaHidup({ list, activeTab, searchQuery }: SectionCardListGayaHidupProps) {
  if (list.length === 0) {
    return (
      <div className="p-8 text-center text-slate-500">
        Titik gaya hidup tidak ditemukan.
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      key={activeTab + searchQuery}
      className="p-4 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6"
    >
      {list.map((item) => (
        <Card 
          key={item.id}
          id={item.id}
          name={item.title || item.name}
          image={item.image || item.gallery?.[0]}
          category={item.category || item.type || 'Layanan'}
          price={item.price}
          originalPrice={item.originalPrice}
          rating={item.rating}
          reviews={item.reviews}
          location={item.location}
          orientation="overlay-right"
          className="h-48 md:h-56 lg:h-64"
        />
      ))}
    </motion.div>
  );
}
