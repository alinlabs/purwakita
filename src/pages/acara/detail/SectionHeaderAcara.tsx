import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, Calendar, Tag } from 'lucide-react';
import { cn } from '../../../lib/utils';

export default function SectionHeaderAcara({ event }: any) {
  const item = event || {};
  const [isPlaying, setIsPlaying] = useState(false);

  const coverImage = item.sampul || item.banner || item.poster || 
    (item.gambar && Array.isArray(item.gambar) && item.gambar[0]) ||
    item.image ||
    'https://images.unsplash.com/photo-1505159940484-eb2b9f2588e2?q=80&w=800&auto=format&fit=crop';
    
  const profileImage = item.logo_penyelenggara || item.logo || 
    'https://ui-avatars.com/api/?name=Event&background=random';

  const getYoutubeEmbedUrl = (url: string) => {
    if (!url) return '';
    let videoId = '';
    if (url.includes('youtube.com/watch?v=')) {
      videoId = url.split('v=')[1].split('&')[0];
    } else if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1].split('?')[0];
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : url;
  };

  const isDirectVideo = item.video ? item.video.match(/\.(mp4|webm|ogg)$/i) : false;

  return (
    <div className="w-full flex flex-col items-center group/header pb-6 md:pb-12">
      {/* Cover Image Container */}
      <div className="w-full relative">
        <div className={cn(
          "relative w-full overflow-hidden bg-slate-900 transition-all duration-700 z-10", 
          "aspect-[4/3] md:aspect-[3/1]"
        )}>
          {/* Subtle inner shadow for depth */}
          <div className="hidden md:block absolute inset-0 z-30 pointer-events-none shadow-[inset_0_0_40px_rgba(0,0,0,0.2)]"></div>

          <motion.div 
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full h-full relative"
          >
            {isPlaying && item.video ? (
              isDirectVideo ? (
                <video 
                  src={item.video} 
                  className="w-full h-full object-cover" 
                  controls 
                  autoPlay 
                  playsInline 
                />
              ) : (
                <div className="w-full h-full relative z-10 pointer-events-auto bg-black flex items-center justify-center">
                  <iframe
                    src={getYoutubeEmbedUrl(item.video)}
                    className="w-full h-full object-cover border-none"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              )
            ) : (
              <>
                <img 
                  src={coverImage} 
                  alt="Cover Acara" 
                  className="w-full h-full object-cover opacity-90 group-hover/header:opacity-100 transition-opacity duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>
                {item.video && (
                  <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/20 hover:bg-black/40 transition-all duration-300">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setIsPlaying(true); }}
                      className="w-16 h-16 sm:w-24 sm:h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/30 transition-all hover:scale-110 shadow-[0_8px_30px_rgb(0,0,0,0.2)] border border-white/40 group/play"
                    >
                      <svg className="w-8 h-8 sm:w-12 sm:h-12 text-white ml-1.5 drop-shadow-lg group-hover/play:text-slate-900 transition-colors duration-300" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </button>
                  </div>
                )}
                
                {/* Embedded Event Badge on Mobile Cover */}
                <div className="md:hidden absolute top-4 left-4 z-20">
                  <span className="px-3 py-1.5 bg-black/40 backdrop-blur-md text-white text-[11px] font-bold rounded-lg uppercase tracking-widest border border-white/20 shadow-lg">
                    {item.category || item.kategori || 'Acara'}
                  </span>
                </div>
              </>
            )}
          </motion.div>
        </div>

        {/* Floating Content Overlapping Cover on Desktop */}
        <div className="relative md:absolute md:bottom-0 md:left-8 md:right-8 lg:left-12 lg:right-12 z-20 transform md:translate-y-1/2 flex flex-col md:flex-row items-center md:items-end justify-between px-4 md:px-0 mt-[-2rem] md:mt-0">
          
          <div className="flex flex-col md:flex-row items-center md:items-end gap-4 md:gap-6 w-full">
            {/* Organizer Logo */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="relative rounded-[2rem] p-1.5 bg-white/10 backdrop-blur-xl border border-white/30 shadow-[0_8px_30px_rgb(0,0,0,0.1)] group-hover/header:-translate-y-2 transition-transform duration-700 shrink-0"
            >
              <div className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-[1.5rem] overflow-hidden bg-white shadow-inner">
                <img 
                  src={profileImage} 
                  alt="Logo Penyelenggara" 
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </motion.div>

            {/* Title & Info Card - Glassmorphism on Desktop, Clean on Mobile */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex-1 w-full bg-white md:bg-white/80 md:backdrop-blur-xl rounded-[1.5rem] p-5 md:p-6 lg:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-[#5C4C3C]/5 md:border-white/50 flex flex-col md:flex-row md:items-center justify-between gap-5 transition-all duration-300 relative overflow-hidden"
            >
               {/* Decorative glow inside card */}
               <div className="hidden md:absolute -top-12 -right-12 w-32 h-32 bg-[#D4A373]/20 rounded-full blur-[40px] pointer-events-none"></div>

               <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2 md:gap-3 flex-1 relative z-10 w-full min-w-0">
                  <div className="hidden md:flex items-center gap-2 mb-1">
                    <Tag size={14} className="text-[#5C4C3C]/60" />
                    <span className="text-[11px] lg:text-[12px] font-black text-[#5C4C3C]/60 uppercase tracking-[0.2em]">{item.category || item.kategori || 'Event Terpilih'}</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#3B4D3F] leading-[1.1] tracking-tight drop-shadow-sm line-clamp-2 md:line-clamp-none w-full break-words">
                    {item.title || item.judul || item.name}
                  </h1>
                  
                  {/* Desktop Organizer text */}
                  <div className="hidden md:flex items-center gap-2 mt-1 text-[13px] lg:text-[15px] font-medium text-slate-500 w-full min-w-0">
                    <span className="shrink-0 w-max">Organized by</span>
                    <strong className="text-[#3B4D3F] font-bold truncate block">{item.penyelenggara}</strong>
                  </div>
               </div>

               {/* Date Badge */}
               {item.tanggal && (
                 <div className="w-full md:w-auto flex items-center justify-center md:justify-start gap-4 p-4 md:p-4 rounded-[1.25rem] bg-[#5C4C3C]/5 border border-[#5C4C3C]/10 shrink-0 relative z-10">
                   <div className="w-10 h-10 md:w-12 md:h-12 rounded-[1rem] bg-white text-[#D94F3D] flex items-center justify-center shadow-sm shrink-0">
                     <Calendar size={20} className="md:w-6 md:h-6" />
                   </div>
                   <div className="flex flex-col items-start leading-tight">
                     <span className="text-[10px] md:text-[11px] font-black text-[#5C4C3C]/60 uppercase tracking-[0.2em] mb-1">Waktu</span>
                     <span className="text-[#3B4D3F] font-extrabold text-[13px] md:text-[15px] whitespace-nowrap">{item.tanggal}</span>
                   </div>
                 </div>
               )}

            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Spacer for Desktop overlapping element */}
      <div className="hidden md:block h-24 lg:h-32 w-full"></div>
    </div>
  );
}
