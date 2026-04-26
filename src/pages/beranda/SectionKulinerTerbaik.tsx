import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Utensils, ChevronRight, Heart, Star } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useWishlist } from '../../contexts/KonteksDaftarKeinginan';

interface SectionKulinerTerbaikProps {
  bestKuliner: any[];
}

export default function SectionKulinerTerbaik({ bestKuliner }: SectionKulinerTerbaikProps) {
  const { toggleWishlist, isInWishlist } = useWishlist();

  if (!bestKuliner || bestKuliner.length === 0) return null;

  const handleWishlistClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(id);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between px-4 md:px-8 mb-3 md:mb-6">
        <div className="flex items-start gap-2 md:gap-3">
          <Utensils size={20} className="text-purwa-green shrink-0 mt-0.5 md:w-6 md:h-6" />
          <div>
            <h3 className="font-bold text-lg md:text-xl text-slate-800 leading-none">
              <span className="hidden md:inline">Best Kuliner di Purwakarta</span>
              <span className="md:hidden">Best Kuliner</span>
            </h3>
            <p className="text-xs md:text-sm text-slate-500 mt-1 md:mt-1.5">Rekomendasi makanan lezat</p>
          </div>
        </div>
        <Link to="/kuliner" className="text-sm text-purwa-green font-medium flex items-center hover:underline shrink-0 ml-2">
          Selengkapnya <ChevronRight size={16} />
        </Link>
      </div>
      
      <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-4 md:gap-5 mx-4 md:mx-8 pb-4 md:pb-2" style={{ scrollBehavior: 'smooth' }}>
        {bestKuliner.slice(0, 8).map((place) => {
          const isWishlisted = isInWishlist(place.id);
          return (
          <Link 
            to={`/kuliner/${(place.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}`} 
            key={place.id}
            className="relative h-48 md:h-48 rounded-2xl overflow-hidden shadow-sm group cursor-pointer block transition-all duration-300 hover:shadow-md shrink-0 snap-start snap-always w-full md:w-[calc((100%-2.5rem)/3)]"
          >
            <img src={place.image} alt={place.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-l from-black/90 via-black/40 to-transparent transition-opacity duration-300 group-hover:opacity-95" />
            
            <button 
              onClick={(e) => handleWishlistClick(e, place.id)}
              className="absolute top-3 left-3 p-1.5 md:p-2 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 transition-colors z-10"
            >
              <Heart size={14} className={cn("md:w-4 md:h-4", isWishlisted ? "fill-red-500 text-red-500" : "text-white")} />
            </button>

            {place.rating && (
              <div className="absolute top-3 right-3 flex items-center gap-1 text-[10px] md:text-xs font-bold text-white bg-black/40 backdrop-blur-sm px-2 py-1 rounded-md z-10">
                <Star size={10} className="fill-amber-400 text-amber-400 md:w-3 md:h-3" />
                {place.rating}
              </div>
            )}

            <div className="absolute inset-y-0 right-0 p-4 md:p-5 w-2/3 md:w-3/5 flex flex-col justify-end text-right transition-transform duration-300 group-hover:translate-x-[-4px]">
              <h4 className="font-bold text-white text-sm md:text-lg line-clamp-2 leading-tight mb-1 md:mb-2 pr-1">{place.name}</h4>
              <div className="flex flex-col items-end pt-1 mt-1 md:mt-2">
                {(place.price || place.originalPrice) && (
                  <div className="flex flex-col items-end">
                    {place.originalPrice && (
                      <div className="flex items-center text-[10px] md:text-xs text-slate-300 font-light pr-1 mb-0.5">
                        <span className="mr-1">Mulai Dari</span>
                        <span className="relative inline-flex items-center text-slate-100 font-medium">
                          {place.originalPrice}
                          <span className="absolute top-1/2 left-0 w-full h-[1.5px] bg-red-500 -rotate-12 transform origin-center rounded-full -translate-y-1/2"></span>
                        </span>
                      </div>
                    )}
                    {place.price && <span className="font-bold text-white drop-shadow-md text-sm md:text-base pr-1">{place.price}</span>}
                  </div>
                )}
              </div>
            </div>
          </Link>
        )})}
      </div>
    </motion.section>
  );
}
