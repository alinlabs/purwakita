import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { cn } from '../../../lib/utils';

export default function SectionHeroBudaya({ budaya }: any) {
  const item = budaya || {};
  const [isPlaying, setIsPlaying] = useState(false);

  const parsedGambar = typeof item.gambar === 'string' ? (() => { try { return JSON.parse(item.gambar); } catch { return [item.gambar]; } })() : item.gambar;
  const coverImage = item.sampul || item.banner || item.poster || item.image || (Array.isArray(parsedGambar) ? parsedGambar[0] : parsedGambar) || 'https://images.unsplash.com/photo-1505159940484-eb2b9f2588e2?q=80&w=800&auto=format&fit=crop';
  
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
    <div className="w-full flex flex-col items-center group/header pb-0 md:pb-0">
      {/* Cover Image Container */}
      <div className="w-full relative">
        <div className={cn(
          "relative w-full overflow-hidden bg-slate-900 transition-all duration-700 z-10", 
          "aspect-[4/3] md:aspect-[3/1]"
        )}>
          {/* Subtle inner shadow for depth */}
          <div className="hidden md:block absolute inset-0 z-30 pointer-events-none shadow-[inset_0_0_40px_rgba(0,0,0,0.4)] mix-blend-multiply"></div>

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
                  alt="Cover Budaya" 
                  className="w-full h-full object-cover opacity-90 group-hover/header:opacity-100 transition-opacity duration-700"
                />
                {/* Gradient overlay for text contrast and premium feel */}
                <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-[#1A1A1A]/70 via-[#1A1A1A]/20 to-transparent pointer-events-none"></div>
                <div className="absolute inset-0 bg-[#8C6D46]/10 mix-blend-color pointer-events-none"></div>

                {item.video && (
                  <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/20 hover:bg-black/40 transition-all duration-300">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setIsPlaying(true); }}
                      className="w-16 h-16 sm:w-24 sm:h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/20 transition-all hover:scale-110 shadow-[0_8px_30px_rgb(0,0,0,0.3)] border border-white/30 group/play"
                    >
                      <svg className="w-8 h-8 sm:w-12 sm:h-12 text-[#FAF4E8] ml-1.5 drop-shadow-lg group-hover/play:text-white transition-colors duration-300" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </button>
                  </div>
                )}
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
