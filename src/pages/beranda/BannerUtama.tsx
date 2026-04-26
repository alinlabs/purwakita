import { Search } from 'lucide-react';
import SliderBanner from './SliderBanner';

interface HeroBannerProps {
  greeting: string;
  isLoggedIn: boolean;
  userName: string;
}

export function BannerUtama({ greeting, isLoggedIn, userName }: HeroBannerProps) {
  return (
    <>
      {/* Desktop Hero Section */}
      <section className="hidden md:block relative w-full mb-10">
        <div className="relative w-full aspect-[3/1] max-h-[450px] overflow-hidden">
          <SliderBanner />
          <div className="absolute inset-0 bg-black/30 pointer-events-none z-0"></div>
          
          {/* Floating Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-8 text-center pb-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-2 drop-shadow-md">
              Selamat {greeting}<br />
              {isLoggedIn ? `Kang/Teh ${userName}` : 'Baraya Purwakarta'}
            </h2>
            <p className="text-lg text-white/90 drop-shadow-md">Mau eksplor apa hari ini?</p>
          </div>
        </div>
        
        {/* Search Bar - Floating below the banner */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-full max-w-3xl px-4 z-20">
          <div className="relative w-full shadow-xl rounded-full bg-white ring-1 ring-slate-100">
            <input 
              type="text" 
              placeholder="Cari wisata, kuliner, atau event..." 
              className="w-full bg-transparent border-0 rounded-full py-4 pl-14 pr-6 text-base focus:outline-none focus:ring-2 focus:ring-purwa-green/30 transition-all text-slate-800"
            />
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={22} />
          </div>
        </div>
      </section>

      {/* Mobile Greeting & Search */}
      <section className="md:hidden bg-purwa-blue pt-20 pb-8 px-4 sm:px-6 rounded-b-[2rem] shadow-md mb-4">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white leading-tight">
              Selamat {greeting}<br />
              {isLoggedIn ? `Kang/Teh ${userName}` : 'Baraya Purwakarta'}
            </h2>
            <p className="text-sm text-white/80 mt-2">Mau eksplor apa hari ini?</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <input 
            type="text" 
            placeholder="Cari wisata, kuliner, atau event..." 
            className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder:text-white/60 rounded-2xl py-3 pl-11 pr-4 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70" size={18} />
        </div>
      </section>
    </>
  );
}
