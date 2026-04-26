import React from 'react';
import { motion } from 'motion/react';
import { Store, MapPin, Package, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SectionCardListTokoProps {
  tokoList: any[];
}

export default function SectionCardListToko({ tokoList }: SectionCardListTokoProps) {
  if (tokoList.length === 0) {
    return (
      <div className="p-8 text-center text-slate-500">
        Tidak ada toko yang ditemukan.
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="p-4 md:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
    >
      {tokoList.map((toko) => {
        const cover = toko.coverImage || toko.image || toko.gallery?.[0] || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=600';
        const avatar = toko.avatar || toko.logo || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(toko.name || toko.title || 'Toko') + '&background=0D8B4D&color=fff';
        
        return (
          <Link key={toko.id} to={`/${toko.username || toko.id || toko.slug}`} className="group block">
            <div className="bg-white border text-left border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all relative mt-8">
              <div className="h-24 md:h-32 w-full overflow-hidden bg-slate-100">
                 <img src={cover} alt="Cover" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
              
              <div className="px-5 pb-5 pt-10 relative">
                 <div className="absolute -top-10 left-5 w-16 h-16 bg-white p-1 rounded-2xl shadow-md border border-slate-100">
                    <img src={avatar} alt={toko.name} className="w-full h-full object-cover rounded-xl" />
                 </div>
                 
                 <div className="flex justify-between items-start mb-2">
                   <h3 className="font-bold text-lg text-slate-800 line-clamp-1">{toko.name || toko.title}</h3>
                   <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100 shrink-0">
                     <Star size={12} className="fill-amber-400 text-amber-400" />
                     <span className="text-xs font-bold text-amber-900">{toko.rating || '4.8'}</span>
                   </div>
                 </div>

                 <div className="flex flex-col gap-2 text-sm text-slate-500">
                   <div className="flex items-center gap-2">
                     <MapPin size={14} className="text-slate-400" />
                     <span className="line-clamp-1">{toko.location || toko.address || 'Purwakarta'}</span>
                   </div>
                   <div className="flex items-center gap-2">
                     <Package size={14} className="text-slate-400" />
                     <span>{toko.productCount || Math.floor(Math.random() * 50) + 10} Produk</span>
                   </div>
                 </div>
              </div>
            </div>
          </Link>
        );
      })}
    </motion.div>
  );
}
