import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Globe, ChevronRight } from 'lucide-react';
import { Card } from '../../components/ui/Card';

interface SectionBudayaBerandaProps {
  budayaTerkini: any[];
}

export default function SectionBudayaBeranda({ budayaTerkini }: SectionBudayaBerandaProps) {
  if (!budayaTerkini || budayaTerkini.length === 0) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between px-4 md:px-8 mb-3 md:mb-6">
        <div className="flex items-start gap-2 md:gap-3">
          <Globe size={20} className="text-purwa-green shrink-0 mt-0.5 md:w-6 md:h-6" />
          <div>
            <h3 className="font-bold text-lg md:text-xl text-slate-800 leading-none">
              Budaya & Tradisi
            </h3>
            <p className="text-xs md:text-sm text-slate-500 mt-1 md:mt-1.5">Jelajahi kekayaan budaya lokal</p>
          </div>
        </div>
        <Link to="/budaya" className="text-sm text-purwa-green font-medium flex items-center hover:underline shrink-0 ml-2">
          Selengkapnya <ChevronRight size={16} />
        </Link>
      </div>
      <div className="mx-4 md:mx-8 pb-4 md:pb-6 flex overflow-x-auto snap-x snap-mandatory gap-4 md:gap-5 hide-scrollbar" style={{ scrollBehavior: 'smooth' }}>
        {budayaTerkini.map(budaya => {
          const generateSlug = (name: string) => {
            const safeName = name ? name.toLowerCase().replace(/[^a-z0-9]+/g, '-') : 'place';
            return safeName.replace(/^-+|-+$/g, '');
          };
          const slug = generateSlug(budaya.title || budaya.nama);
          
          return (
          <div key={budaya.id} className="snap-start snap-always shrink-0 w-[calc((100%-1rem)/2)] md:w-[calc((100%-3.75rem)/4)] max-w-full">
            <Card 
              id={budaya.id}
              name={budaya.title || budaya.nama}
              href={`/budaya/${slug}`}
              image={budaya.sampul || budaya.image || budaya.gambar}
              category={budaya.category || budaya.kategori || 'Budaya'}
              rating={budaya.rating || 0}
              reviews={budaya.reviews || 0}
              orientation="overlay-right"
              className="h-32 md:h-48 w-full"
            />
          </div>
        )})}
      </div>
    </motion.section>
  );
}
