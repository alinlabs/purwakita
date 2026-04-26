import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Clock } from 'lucide-react';
import { cn } from '../../../../lib/utils';

export default function SectionHeaderToko({ toko }: any) {
  const item = toko || {};
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Extract sampul (cover) and logo (profile)
  // For cover, prioritize sampul, banner, poster, or first gallery image.
  const coverImage = item.sampul || item.banner || item.poster || 
    (item.gallery && item.gallery[0]) || 
    (item.images && item.images[0]) || 
    (item.gambar && Array.isArray(item.gambar) && item.gambar[0]) ||
    item.image ||
    'https://images.unsplash.com/photo-1505159940484-eb2b9f2588e2?q=80&w=800&auto=format&fit=crop';
    
  // For profile, prioritize logo, image, or second gallery image.
  const profileImage = item.logo || item.image || 
    (item.gallery && item.gallery[1]) || 
    coverImage;

  let images = [];
  if (item.gallery && item.gallery.length > 0) {
    images = item.gallery;
  } else if (item.gambar && Array.isArray(item.gambar) && item.gambar.length > 0) {
    images = item.gambar;
  } else if (item.images && item.images.length > 0) {
    images = item.images;
  } else {
    images = [coverImage, profileImage];
  }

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
  const jamBuka = item.jam_buka || item.jambuka;

  return (
    <div className="w-full flex flex-col items-center">
      {/* Cover Image */}
      <div className={cn("relative w-full overflow-hidden bg-slate-200 aspect-[4/3] md:aspect-[3/1]")}>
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
                alt="Cover Toko" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>
              {item.video && (
                <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/10 hover:bg-black/20 transition-all duration-300">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setIsPlaying(true); }}
                    className="w-16 h-16 sm:w-20 sm:h-20 bg-[#5C4C3C]/80 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-[#5C4C3C] transition-all hover:scale-110 shadow-lg border border-white/40 group/play"
                  >
                    <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white ml-1 drop-shadow-md group-hover/play:text-white transition-colors" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </button>
                </div>
              )}
            </>
          )}
        </motion.div>
      </div>

      {/* Floating Logo and Title Block */}
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 relative z-20 flex flex-col justify-center items-center md:items-end md:flex-row md:justify-start gap-4 md:gap-8 pb-4 md:pb-10 pt-0">
        
        {/* Floating Profile Image - Pulled up over the cover image */}
        <div className="relative flex-shrink-0 -mt-16 sm:-mt-20 md:-mt-24">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden border-[6px] md:border-8 border-[#FDFDFB] shadow-[0_10px_40px_rgba(0,0,0,0.1)] bg-white relative z-10"
          >
            <img 
              src={profileImage} 
              alt="Profile Toko" 
              className="w-full h-full object-cover object-center aspect-square"
            />
          </motion.div>
        </div>

        {/* Title Block - Stays naturally below the cover */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-col items-center md:items-start text-center md:text-left z-10 w-full pt-2 md:pt-4"
        >
            <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-6">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#3B4D3F] tracking-tight leading-tight">
                {item.name || item.title || item.nama}
              </h1>
              {jamBuka && (
                <div className="hidden md:flex items-center gap-3 flex-shrink-0 bg-white/60 backdrop-blur-sm border border-[#5C4C3C]/10 px-4 py-2 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.02)]">
                  <div className="flex flex-col items-end pt-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Jam Operasional</span>
                    <span className="text-[#5C4C3C] font-black text-sm tracking-tight">{jamBuka}</span>
                  </div>
                  <div className="w-10 h-10 rounded-[1rem] bg-[#5C4C3C]/5 text-[#5C4C3C] flex items-center justify-center shadow-sm flex-shrink-0">
                    <Clock size={20} className="opacity-90" />
                  </div>
                </div>
              )}
            </div>
          <p className="text-[14px] md:text-base text-slate-500 font-medium tracking-wide items-center justify-center md:justify-start gap-2 mt-2 uppercase flex">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D94F3D]"></span>
            {item.category || item.kategori}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
