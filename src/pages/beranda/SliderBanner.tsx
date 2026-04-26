import { useState, useEffect, useRef } from 'react';
import { fetchBanners } from '../../data/api';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function SliderBanner() {
  const [banners, setBanners] = useState<any[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // State for mobile bottom sheet
  const [selectedBanner, setSelectedBanner] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBanners().then(setBanners);
  }, []);

  useEffect(() => {
    if (banners.length === 0 || selectedBanner) return;
    const timer = setInterval(() => {
      if (!scrollRef.current) return;
      
      const nextSlide = (currentSlide + 1) % banners.length;
      const scrollWidth = scrollRef.current.clientWidth;
      
      scrollRef.current.scrollTo({
        left: nextSlide * scrollWidth,
        behavior: 'smooth'
      });
      
      setCurrentSlide(nextSlide);
    }, 5000);
    return () => clearInterval(timer);
  }, [currentSlide, banners.length, selectedBanner]);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const scrollPosition = scrollRef.current.scrollLeft;
    const slideWidth = scrollRef.current.clientWidth;
    const newSlide = Math.round(scrollPosition / slideWidth);
    if (newSlide !== currentSlide) {
      setCurrentSlide(newSlide);
    }
  };

  const scrollToSlide = (index: number) => {
    if (!scrollRef.current) return;
    const scrollWidth = scrollRef.current.clientWidth;
    scrollRef.current.scrollTo({
      left: index * scrollWidth,
      behavior: 'smooth'
    });
    setCurrentSlide(index);
  };
  
  const handleBannerClick = (banner: any) => {
    // Check if on mobile viewing
    if (window.innerWidth < 768) {
      setSelectedBanner(banner);
    }
  };

  const handleCloseSheet = () => {
    setSelectedBanner(null);
  };

  const currentBannerInfo = selectedBanner || {};

  return (
    <>
      <div className="relative w-full h-full md:rounded-none rounded-2xl overflow-hidden bg-slate-100 shadow-sm group">
        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {banners.map((banner, index) => (
            <div 
              key={index} 
              className="w-full h-full flex-shrink-0 snap-center relative cursor-pointer md:cursor-default"
              onClick={() => handleBannerClick(banner)}
            >
              <picture>
                <source media="(min-width: 768px)" srcSet={banner.desktopImage || banner.gambar_desktop} />
                <img 
                  src={banner.mobileImage || banner.gambar_mobile} 
                  alt={banner.title || banner.judul || `Banner ${index + 1}`} 
                  className="w-full h-full object-cover"
                />
              </picture>
            </div>
          ))}
        </div>
        
        {/* Dots Indicator */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToSlide(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'w-6 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Mobile Bottom Sheet for Banner Info */}
      <AnimatePresence>
        {selectedBanner && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseSheet}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] md:hidden"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl z-[101] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] p-6 pb-8 md:hidden"
            >
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6" />
              
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-slate-800 pr-8">
                  {currentBannerInfo.judul || currentBannerInfo.title || "Informasi"}
                </h3>
                <button 
                  onClick={handleCloseSheet}
                  className="text-slate-400 hover:text-slate-600 bg-slate-50 p-2 rounded-full absolute right-5 top-5"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="max-h-[60vh] overflow-y-auto mb-6 scrollbar-hide">
                <img 
                   src={currentBannerInfo.mobileImage || currentBannerInfo.gambar_mobile} 
                   alt="Banner Preview" 
                   className="w-full h-32 object-cover rounded-xl mb-4 shadow-sm"
                />
                <p className="text-slate-600 leading-relaxed">
                  {currentBannerInfo.informasi || currentBannerInfo.description || "Dapatkan penawaran dan informasi terbaru menarik dari kami mengenai destinasi, acara, kuliner dan produk UMKM di Purwakarta."}
                </p>
              </div>

              {currentBannerInfo.cta && typeof currentBannerInfo.cta === 'object' && currentBannerInfo.cta.link ? (
                <div className="mt-auto">
                   {currentBannerInfo.cta.link.startsWith('http') ? (
                      <a 
                        href={currentBannerInfo.cta.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 bg-purwa-green text-white py-3.5 rounded-xl font-bold hover:shadow-md hover:bg-emerald-600 transition-all shadow-sm"
                      >
                         {currentBannerInfo.cta.label || "Kunjungi"}
                         <ChevronRight size={18} />
                      </a>
                   ) : (
                      <Link 
                        to={currentBannerInfo.cta.link}
                        onClick={handleCloseSheet}
                        className="w-full flex items-center justify-center gap-2 bg-purwa-green text-white py-3.5 rounded-xl font-bold hover:bg-emerald-600 transition-all"
                      >
                         {currentBannerInfo.cta.label || "Mulai Penjelajahan"}
                         <ChevronRight size={18} />
                      </Link>
                   )}
                </div>
              ) : currentBannerInfo.cta && typeof currentBannerInfo.cta === 'string' && currentBannerInfo.cta !== 'Data cta belum diset' ? (
                 <div className="mt-auto">
                      <a 
                        href="#"
                        onClick={(e) => { e.preventDefault(); handleCloseSheet(); }}
                        className="w-full flex items-center justify-center gap-2 bg-purwa-green text-white py-3.5 rounded-xl font-bold hover:shadow-md hover:bg-emerald-600 transition-all shadow-sm"
                      >
                         {currentBannerInfo.cta}
                         <ChevronRight size={18} />
                      </a>
                 </div>
              ) : null}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
