import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { CalendarDays, ChevronRight } from 'lucide-react';
import { Card } from '../../components/ui/Card';

interface SectionEventMendatangProps {
  upcomingEvents: any[];
}

export default function SectionEventMendatang({ upcomingEvents }: SectionEventMendatangProps) {
  if (!upcomingEvents || upcomingEvents.length === 0) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between px-4 md:px-8 mb-3 md:mb-6">
        <div className="flex items-start gap-2 md:gap-3">
          <CalendarDays size={20} className="text-purwa-green shrink-0 mt-0.5 md:w-6 md:h-6" />
          <div>
            <h3 className="font-bold text-lg md:text-xl text-slate-800 leading-none">
              Event Mendatang
            </h3>
            <p className="text-xs md:text-sm text-slate-500 mt-1 md:mt-1.5">Jangan lewatkan acara seru</p>
          </div>
        </div>
        <Link to="/acara" className="text-sm text-purwa-green font-medium flex items-center hover:underline shrink-0 ml-2">
          Selengkapnya <ChevronRight size={16} />
        </Link>
      </div>

      <div className="mx-4 md:mx-8 pb-4 md:pb-6 flex overflow-x-auto snap-x snap-mandatory gap-4 md:gap-5 hide-scrollbar" style={{ scrollBehavior: 'smooth' }}>
        {upcomingEvents.map((event) => (
          <div key={event.id} className="snap-start snap-always shrink-0 w-full md:w-[calc((100%-1.25rem)/2)]">
            <Card 
              id={event.id}
              name={event.title}
              image={event.sampul || event.image || event.gambar}
              price={event.price || 'Gratis'}
              originalPrice={event.originalPrice}
              category={event.category || 'Event'}
              rating={event.rating}
              reviews={event.reviews}
              orientation="overlay-right"
              className="h-32 md:h-48 w-full"
            />
          </div>
        ))}
      </div>
    </motion.section>
  );
}
