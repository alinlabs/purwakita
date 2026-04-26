import React from 'react';
import { motion } from 'motion/react';
import { Card } from '../../../components/ui/Card';

interface SectionCardListProps {
  budayaList: any[];
  activeTab: string;
  searchQuery: string;
}

export default function SectionCardList({ budayaList, activeTab, searchQuery }: SectionCardListProps) {
  if (budayaList.length === 0) {
    return (
      <div className="p-8 text-center text-slate-500">
        Tidak ada data budaya yang ditemukan.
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
      {budayaList.map((item) => (
        <Card 
          key={item.id}
          id={item.id}
          name={item.title || item.name}
          image={item.sampul || item.image || item.gambar || (item.gallery ? item.gallery[0] : undefined)}
          category={item.category || 'Budaya'}
          description={item.description || item.desc || item.sejarah}
          orientation="overlay-right"
          className="h-48 md:h-56 lg:h-64"
        />
      ))}
    </motion.div>
  );
}
