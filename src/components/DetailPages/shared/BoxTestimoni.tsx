import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Star, MessageCircleHeart, Edit3, ChevronRight } from 'lucide-react';
import { cn } from '../../../lib/utils';
import { fetchAkun } from '../../../data/api';

export default function BoxTestimoni({
  testimonials,
  title = 'Ulasan Wisatawan',
  className,
  onWriteReview
}: {
  testimonials?: any[];
  title?: string;
  className?: string;
  onWriteReview?: () => void;
}) {
  const [users, setUsers] = useState<Record<string, any>>({});
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetchAkun().then((res) => {
      const userMap: Record<string, any> = {};
      res.forEach((u: any) => {
        userMap[u.id] = u;
      });
      setUsers(userMap);
    });
  }, []);

  let displayTestimonials = [];
  if (Array.isArray(testimonials)) {
    displayTestimonials = testimonials;
  } else if (typeof testimonials === 'string') {
    try {
      displayTestimonials = JSON.parse(testimonials);
    } catch(e) {}
  }

  if (!Array.isArray(displayTestimonials)) {
    displayTestimonials = [];
  }

  const parseRelativeDate = (dateStr: string) => {
    if (!dateStr) return '';
    let date;
    if (dateStr.includes('/')) {
      const parts = dateStr.split('/');
      if (parts.length === 3 && parts[2].length === 4) {
        date = new Date(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0]));
      } else {
        date = new Date(dateStr);
      }
    } else {
      date = new Date(dateStr);
    }
    if (isNaN(date.getTime())) return dateStr;
    
    const now = new Date();
    const diffMs = Math.max(0, now.getTime() - date.getTime());
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffMins < 60) return `${diffMins || 1} menit yang lalu`;
    if (diffHours < 24) return `${diffHours} jam yang lalu`;
    if (diffDays < 7) return `${diffDays} hari yang lalu`;
    if (diffDays < 30) return `${Math.floor(diffDays/7)} minggu yang lalu`;
    if (diffDays < 365) return `${Math.floor(diffDays/30)} bulan yang lalu`;
    return `${Math.floor(diffDays/365)} tahun yang lalu`;
  };

  const containerClasses = showAll 
    ? "w-full grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 pb-8 md:pb-4"
    : "w-full flex overflow-x-auto snap-x snap-mandatory gap-4 md:gap-6 pb-4 hide-scrollbar";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn("w-full mt-6 lg:mt-10 mb-6 lg:mb-12", className)}
    >
      {(title || (!showAll && displayTestimonials.length > 0)) ? (
        <div className="flex items-center justify-between mb-8 w-full">
           <div className="flex items-center gap-4">
               {title && (
                 <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
                   {title}
                 </h3>
               )}
           </div>
           {!showAll && displayTestimonials.length > 0 && (
             <button 
                onClick={() => setShowAll(true)}
                className="hidden sm:inline-flex items-center gap-1 text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-wider"
             >
                Lihat Semua <ChevronRight size={16} />
             </button>
           )}
        </div>
      ) : null}
      
      <div className={containerClasses} style={!showAll ? { scrollBehavior: 'smooth' } : {}}>
        {displayTestimonials.length === 0 ? (
          <div className={`${showAll ? 'col-span-full' : 'w-full'} py-12 text-center flex flex-col items-center justify-center bg-white/50 rounded-2xl border border-slate-200 border-dashed`}>
            <MessageCircleHeart className="w-12 h-12 text-slate-300 mb-4" />
            <p className="text-slate-500 font-medium pb-2">Belum ada ulasan untuk tempat ini.</p>
            <p className="text-slate-400 text-sm max-w-sm mb-6">Jadilah yang pertama untuk membagikan pengalaman Anda!</p>
          </div>
        ) : (
          displayTestimonials.map((testi: any, idx: number) => {
            const ratingValue = Number(testi.rating) || 5;
          
          let user = users[testi.user_id];
          if (!user && testi.user_id) {
             const searchId = String(testi.user_id).replace(/\D/g, '');
             const found = Object.values(users).find((u: any) => String(u.id).replace(/\D/g, '') === searchId);
             if (found) user = found;
          }
          user = user || {};
          
          const isProtected = testi.lindungi === true || testi.lindungi === "true";
          
          let originalName = user.nama_lengkap || testi.nama_pengguna || testi.nama_lengkap || testi.name || testi.nama || testi.user_id || "Anonim";
          
          if (typeof originalName === 'string' && /^(AKN|AKUN|USR)/i.test(originalName) && !user.nama_lengkap) {
             originalName = "Pengguna Anonim";
          }
          
          let name = originalName;
          let avatar = user.foto || user.avatar || testi.avatar || testi.foto || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`;
          
          if (isProtected && originalName && originalName !== "Anonim") {
              name = originalName.split(' ').map((word: string) => {
                if (word.length <= 1) return word.toUpperCase();
                return word.charAt(0).toUpperCase() + '*'.repeat(word.length - 1);
              }).join(' ');
              const firstChar = originalName.charAt(0).toUpperCase();
              avatar = `https://ui-avatars.com/api/?name=${firstChar}&background=e2e8f0&color=64748b`;
          } else if (isProtected) {
              name = "A*****";
              avatar = "https://ui-avatars.com/api/?name=A&background=e2e8f0&color=64748b";
          }
          
          return (
          <div 
            key={idx} 
            className={cn(
              "p-5 md:p-7 bg-white/60 backdrop-blur-sm border border-[#5C4C3C]/5 rounded-[1.5rem] shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] hover:bg-white transition-all duration-500 flex flex-col group relative overflow-hidden",
              showAll ? "w-full" : "shrink-0 w-[90%] md:w-[calc((100%-3rem)/3)] snap-start snap-always"
            )}
          >
            {/* Subtle glow effect */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4A373]/20 rounded-full blur-[40px] group-hover:bg-[#D4A373]/30 transition-colors duration-700 pointer-events-none -z-10"></div>
            
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3 md:gap-4">
                <img src={avatar} alt={name} className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover shadow-sm bg-slate-50 border border-slate-100" />
                <div>
                  <p className="font-bold text-slate-800 text-[14px] md:text-[15px] tracking-tight">{name}</p>
                  <p className="text-[12px] text-slate-500 font-medium">{parseRelativeDate(testi.date || testi.tanggal || new Date().toISOString())}</p>
                </div>
              </div>
            </div>
            
            <div className="flex-1 mt-1 mb-5">
              <p className="text-slate-600 leading-[1.7] text-[14px] md:text-[15px] line-clamp-4 italic font-medium">"{testi.ulasan || testi.komentar || ""}"</p>
            </div>

            <div className="flex items-center justify-between mt-auto pt-3 md:pt-4 border-t border-[#5C4C3C]/5">
              <span className="text-[12px] md:text-[13px] text-slate-400 font-semibold tracking-wider uppercase">Penilaian</span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => {
                  const numericRating = Number(ratingValue) || 5;
                  if (numericRating >= star) {
                    return <Star key={star} className="w-[14px] h-[14px] md:w-4 md:h-4 text-[#F2A65A] fill-[#F2A65A]" />;
                  } else if (numericRating < star && numericRating > star - 1) {
                    const percentage = (numericRating - (star - 1)) * 100;
                    return (
                      <div key={star} className="relative inline-block w-[14px] h-[14px] md:w-4 md:h-4">
                        <Star className="w-[14px] h-[14px] md:w-4 md:h-4 text-[#F2A65A] absolute top-0 left-0" />
                        <div className="absolute top-0 left-0 overflow-hidden h-full" style={{ width: `${percentage}%` }}>
                          <Star className="w-[14px] h-[14px] md:w-4 md:h-4 text-[#F2A65A] fill-[#F2A65A]" />
                        </div>
                      </div>
                    );
                  } else {
                    return <Star key={star} className="w-[14px] h-[14px] md:w-4 md:h-4 text-[#F2A65A]" />;
                  }
                })}
                <span className="ml-1 md:ml-1.5 pl-1.5 md:pl-2 border-l border-slate-200 text-[12px] md:text-[13px] font-extrabold text-slate-700">{Number(ratingValue || 5).toFixed(1)}</span>
              </div>
            </div>
          </div>
        )}))}
      </div>

      <div className="flex flex-col gap-3 sm:hidden mt-2">
         <button onClick={onWriteReview} className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors active:scale-[0.98]">
            <Edit3 size={18} />
            <span>Tulis Ulasan</span>
         </button>
         {!showAll && displayTestimonials.length > 0 && (
           <button 
              onClick={() => setShowAll(true)}
              className="w-full bg-white text-slate-700 border border-slate-300 font-bold py-3.5 rounded-xl shadow-sm flex items-center justify-center hover:bg-slate-50 transition-colors active:scale-[0.98]"
           >
              <span>Lihat Semua Ulasan</span>
           </button>
         )}
      </div>

    </motion.div>
  );
}
