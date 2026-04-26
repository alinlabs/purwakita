import React from 'react';
import { motion } from 'motion/react';
import { Card } from '../../../components/ui/Card';

interface SectionCardListProps {
  events: any[];
  activeTab: string;
  searchQuery: string;
}

export default function SectionCardList({ events, activeTab, searchQuery }: SectionCardListProps) {
  if (events.length === 0) {
    return (
      <div className="p-8 text-center text-slate-500">
        Tidak ada event yang ditemukan.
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
      {events.map((event) => {
        let priceStr = event.price;
        if (!priceStr || priceStr === '0' || priceStr === 'Rp 0') priceStr = 'Gratis';
        
        return (
          <Card 
            key={event.id}
            id={event.id}
            name={event.title}
            image={event.sampul || event.image || event.gambar || (event.gallery ? event.gallery[0] : undefined)}
            price={priceStr}
            originalPrice={event.originalPrice}
            category={event.category || 'Event'}
            rating={event.rating}
            reviews={event.reviews}
            orientation="overlay-right"
            className="h-48 md:h-56 lg:h-64"
          />
        );
      })}
    </motion.div>
  );
}
