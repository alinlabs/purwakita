import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { cn } from '../../../../lib/utils';

export default function SectionGaleriProduk({ produk, externalImages = [], externalActiveIdx = -1 }: any) {
  const item = produk || {};
  const [isPlaying, setIsPlaying] = useState(false);
  const [localActiveImageIdx, setLocalActiveImageIdx] = useState(0);

  const baseImage = item.image || item.poster || item.banner || 'https://images.unsplash.com/photo-1505159940484-eb2b9f2588e2?q=80&w=800&auto=format&fit=crop';
  let rawImages = [];
  if (item.gallery && item.gallery.length > 0) {
    rawImages = item.gallery;
  } else if (item.images && item.images.length > 0) {
    rawImages = item.images;
  } else {
    rawImages = [baseImage];
  }
  const productImages = item.video ? [rawImages[0], ...rawImages] : rawImages;
  
  // Combine product images with external (variant) images
  const allImages = [...productImages, ...externalImages.filter((img: string) => img && !productImages.includes(img))];
  
  useEffect(() => {
    if (externalActiveIdx >= 0 && externalActiveIdx < allImages.length) {
      setLocalActiveImageIdx(externalActiveIdx);
    }
  }, [externalActiveIdx, allImages.length]);

  const activeImageIdx = localActiveImageIdx;
  const setActiveImageIdx = setLocalActiveImageIdx;

  const displayImage = allImages[activeImageIdx] || baseImage;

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
    <div className="relative w-full flex flex-col items-center md:items-start md:px-0 group/hero">
      <div 
        tabIndex={0}
        onClick={(e) => e.currentTarget.focus()}
        className={cn(
          "relative w-full aspect-square max-w-full lg:max-w-[550px] rounded-none sm:rounded-[2.5rem] bg-slate-50 shadow-[0_10px_40px_rgb(0,0,0,0.08)] group overflow-hidden focus:outline-none"
        )}
      >
        {/* Inner glass border for premium feel */}
        <div className="hidden sm:block absolute inset-0 z-30 pointer-events-none rounded-[2.5rem] border border-white/20"></div>
        <div className="hidden sm:block absolute inset-0 z-30 pointer-events-none rounded-[2.5rem] shadow-[inset_0_0_20px_rgba(0,0,0,0.05)]"></div>
        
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
                src={displayImage} 
                alt={item.title || item.name || "Hero"} 
                className={cn("w-full h-full object-cover transition-transform duration-700", !isPlaying && "group-hover:scale-105")}
              />
              {item.video && activeImageIdx === 0 && (
                <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/5 group-hover:bg-black/10 transition-all duration-300">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setIsPlaying(true); }}
                    className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/40 transition-all hover:scale-110 shadow-lg border border-white/40 group/play"
                  >
                    <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white ml-1 drop-shadow-md group-hover/play:text-slate-900 transition-colors" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </button>
                </div>
              )}
            </>
          )}
        </motion.div>

        {allImages.length > 1 && <div className="absolute bottom-0 inset-x-0 w-full h-1/2 bg-gradient-to-t from-black/50 to-transparent pointer-events-none mix-blend-multiply sm:rounded-b-[2.5rem] z-20 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100 transition-all duration-500 ease-out"></div>}
        
        {allImages.length > 1 && (
          <div className="absolute bottom-4 left-0 w-full px-4 flex justify-start sm:justify-center gap-2.5 overflow-x-auto hide-scrollbar z-40 pointer-events-auto pb-2 translate-y-16 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100 transition-all duration-500 ease-out">
            {allImages.map((img: string, idx: number) => (
              <div 
                key={idx} 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  setActiveImageIdx(idx); 
                  if(item.video && idx === 0) setIsPlaying(true);
                  else setIsPlaying(false);
                }} 
                className={cn(
                  "relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-[1rem] overflow-hidden cursor-pointer transition-all duration-300 object-cover bg-white",
                  activeImageIdx === idx ? "border-2 border-white ring-2 ring-white/50 scale-105 shadow-md" : "border-2 border-transparent hover:border-white/80 hover:scale-105 opacity-80 hover:opacity-100"
                )}
              >
                <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                {item.video && idx === 0 && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center pointer-events-none">
                    <Play size={16} className="fill-white text-white drop-shadow-md opacity-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
