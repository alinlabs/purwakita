import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Sparkles, ChevronRight } from 'lucide-react';
import { Card } from '../../components/ui/Card';

interface SectionWisataPopulerProps {
  popularPlaces: any[];
}

export default function SectionWisataPopuler({ popularPlaces }: SectionWisataPopulerProps) {
  if (!popularPlaces || popularPlaces.length === 0) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between px-4 md:px-8 mb-3 md:mb-6">
        <div className="flex items-start gap-2 md:gap-3">
          <Sparkles size={20} className="text-purwa-green shrink-0 mt-0.5 md:w-6 md:h-6" />
          <div>
            <h3 className="font-bold text-lg md:text-xl text-slate-800 leading-none">
              <span className="hidden md:inline">Populer di Purwakarta</span>
              <span className="md:hidden">Terpopuler</span>
            </h3>
            <p className="text-xs md:text-sm text-slate-500 mt-1 md:mt-1.5">Destinasi favorit wisatawan</p>
          </div>
        </div>
        <Link to="/wisata" className="text-sm text-purwa-green font-medium flex items-center hover:underline shrink-0 ml-2">
          Selengkapnya <ChevronRight size={16} />
        </Link>
      </div>
      
      <div className="flex lg:grid overflow-x-auto lg:overflow-visible hide-scrollbar px-4 md:px-8 gap-3 md:gap-5 pb-4 lg:pb-0 lg:grid-cols-5">
        {popularPlaces.slice(0, 5).map((place) => (
          <Card 
            key={place.id}
            id={place.id}
            name={place.name}
            image={place.image}
            category={place.category}
            orientation="overlay"
          />
        ))}
      </div>
    </motion.section>
  );
}
