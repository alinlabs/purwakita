import React from 'react';
import { createPortal } from 'react-dom';
import { Star, Map, Edit3, Share2, ShoppingBag, UserPlus } from 'lucide-react';
import { cn } from '../../../lib/utils';

interface DetailTopNavProps {
  title: string;
  category: string;
  rating?: number | string;
  mapUrl?: string;
  onShare?: () => void;
  onReview?: () => void;
  showCart?: boolean;
  onCartClick?: () => void;
  cartItemCount?: number;
  followerCount?: number;
  hideIconsOnMobile?: boolean;
}

export default function DetailTopNavUpdater({ title, category, rating, mapUrl, onShare, onReview, showCart, onCartClick, cartItemCount = 0, followerCount, hideIconsOnMobile }: DetailTopNavProps) {
  React.useEffect(() => {
    // Portals will sync to actual dom
  }, []);

  const leftPortalNode = document.getElementById('top-nav-portal-left');
  const rightPortalNode = document.getElementById('top-nav-portal-right');

  const ratingNum = typeof rating === 'string' ? parseFloat(rating.replace(',', '.')) : rating;

  const leftContent = (
    <div className="flex flex-col justify-center items-start overflow-hidden flex-1 min-w-0 pr-4 -space-y-0.5">
      <span className="text-[11px] md:text-xs font-medium text-current opacity-80 md:opacity-100 md:text-slate-500 capitalize tracking-wide block w-full truncate leading-tight">{category}</span>
        <div className="w-full relative">
          <span className="text-sm md:text-base font-extrabold text-current md:text-slate-900 leading-tight block truncate w-full">
            {title}
          </span>
        </div>
    </div>
  );

  const rightContent = (
    <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0 ml-auto">
      {ratingNum !== undefined && ratingNum !== null && !isNaN(ratingNum) && (
        <div className="flex flex-col items-end mr-1">
          {/* Desktop Penilaian label */}
          <span className="hidden sm:block text-[9px] sm:text-[10px] text-slate-500 font-bold tracking-wide uppercase mb-0.5 text-right w-full">Penilaian</span>
          <div className="flex items-center justify-end">
            <div className="flex gap-0.5">
              {/* Only 1 star on mobile, 5 on desktop */}
              <div className="sm:hidden flex items-center">
                <Star 
                  size={16} 
                  className="text-amber-500 fill-amber-500"
                />
              </div>
              <div className="hidden sm:flex gap-0.5">
                {[1, 2, 3, 4, 5].map(star => {
                  if (ratingNum >= star) {
                    return <Star key={star} size={12} className="text-amber-500 fill-amber-500" />
                  } else if (ratingNum < star && ratingNum > star - 1) {
                    const percentage = (ratingNum - (star - 1)) * 100;
                    return (
                      <div key={star} className="relative inline-block" style={{ width: '12px', height: '12px' }}>
                        {/* Bintang Dasaran Kosong (Outline) */}
                        <Star size={12} className="text-amber-500 absolute top-0 left-0" />
                        {/* Bintang Isi (Fill) dengan batas Clip/Lebar sesuai persentase desimal */}
                        <div className="absolute top-0 left-0 overflow-hidden h-full" style={{ width: `${percentage}%` }}>
                          <Star size={12} className="text-amber-500 fill-amber-500" />
                        </div>
                      </div>
                    )
                  } else {
                    return <Star key={star} size={12} className="text-amber-500" />
                  }
                })}
              </div>
            </div>
            <span className="text-xs font-bold text-current md:text-slate-800 ml-1.5">{ratingNum.toFixed(1)}</span>
          </div>
        </div>
      )}
      
      <div className="flex items-center md:bg-slate-100/80 md:rounded-full md:p-1 md:border md:border-slate-200/50">
        {followerCount !== undefined ? (
          <div className={cn("items-center gap-1.5 md:gap-2 pl-2 pr-1", hideIconsOnMobile ? "hidden sm:flex" : "flex")} title="Pengikut Toko">
             <span className="text-xs md:text-sm font-extrabold text-current sm:text-slate-800">{followerCount}</span>
             <button className="bg-[#5C4C3C] text-white flex items-center justify-center gap-1 text-[10px] md:text-[11px] font-bold px-2 py-1 md:px-3 md:py-1.5 rounded-full hover:bg-[#4A3C2F] transition-all shadow-sm uppercase tracking-wider">
               <UserPlus size={12} strokeWidth={2.5} />
               <span>Ikuti</span>
             </button>
          </div>
        ) : onReview ? (
          <button 
            onClick={onReview}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-white hover:shadow-xs text-current sm:text-slate-600 hover:text-slate-900 transition-all font-medium"
            title="Tulis Ulasan"
          >
            <Edit3 size={15} />
            <span className="text-xs">Ulasan</span>
          </button>
        ) : null}

        {/* Divider */}
        <div className="w-px h-4 bg-slate-200 mx-1 hidden sm:block"></div>

        {showCart ? (
          <button 
            onClick={onCartClick}
            className="p-1.5 sm:px-3 sm:py-1.5 rounded-full md:hover:bg-white md:hover:shadow-xs text-current md:text-slate-800 md:hover:text-slate-900 transition-all flex items-center justify-center gap-1.5 font-bold group relative"
            title="Keranjang Belanja"
          >
            <div className="relative">
              <ShoppingBag size={15} className="group-hover:scale-110 transition-transform" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white shadow-sm ring-1 ring-white">
                  {cartItemCount}
                </span>
              )}
            </div>
            <span className="text-xs hidden sm:block">Keranjang</span>
          </button>
        ) : mapUrl && (
          <a 
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("p-1.5 sm:px-3 sm:py-1.5 rounded-full md:hover:bg-white md:hover:shadow-xs text-current md:text-slate-800 md:hover:text-slate-900 transition-all items-center justify-center gap-1.5 font-bold group", hideIconsOnMobile ? "hidden sm:flex" : "flex")}
            title="Rute (Peta)"
          >
            <Map size={15} className="group-hover:scale-110 transition-transform" />
            <span className="text-xs hidden sm:block">Rute</span>
          </a>
        )}

        {/* Divider */}
        {(showCart || mapUrl) && <div className="w-px h-4 bg-slate-200 mx-1 hidden sm:block"></div>}

        <button 
          onClick={onShare || (() => alert('Share options'))}
          className="p-1.5 sm:px-3 sm:py-1.5 rounded-full md:hover:bg-white md:hover:shadow-xs text-current md:text-slate-800 md:hover:text-slate-900 transition-all flex items-center justify-center gap-1.5 font-bold group"
          title="Bagikan"
        >
          <Share2 size={15} className="group-hover:scale-110 transition-transform" />
          <span className="text-xs hidden sm:block">Bagikan</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {leftPortalNode && createPortal(leftContent, leftPortalNode)}
      {rightPortalNode && createPortal(rightContent, rightPortalNode)}
    </>
  );
}
