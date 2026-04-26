import { motion } from 'motion/react';
import React from 'react';
import { ImageIcon } from 'lucide-react';

interface SectionGaleriProps {
  hideTitle?: boolean;
  budaya: any;
}

export default function SectionGaleri({ budaya, hideTitle = true }: SectionGaleriProps) {
  const images = budaya.gallery || budaya.galeri;
  
  if (!images || !Array.isArray(images) || images.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16 mt-6 lg:mt-12">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#8C6D46] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <ImageIcon size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-black text-[#2C241B] tracking-tight font-serif">Dokumentasi Galeri</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#8C6D46]/60">Dokumentasi Visual</h4>
        </div>
      )}
      
      <div className="columns-2 md:columns-3 gap-4 space-y-4 pt-2">
        {images.map((img: string, idx: number) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6, ease: "easeOut" }}
            className="w-full relative rounded-[1rem] md:rounded-[1.5rem] overflow-hidden break-inside-avoid bg-white p-2 shadow-[0_4px_15px_rgb(0,0,0,0.03)] border border-[#8C6D46]/10 hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-full rounded-xl overflow-hidden bg-slate-100">
               <img 
                 src={img} 
                 alt={`Dokumentasi ${budaya.name || 'Budaya'} ${idx + 1}`} 
                 className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                 loading="lazy"
               />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
