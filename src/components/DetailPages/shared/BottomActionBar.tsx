import React from 'react';
import { ShoppingCart, Heart } from 'lucide-react';
import { useWishlist } from '../../../contexts/KonteksDaftarKeinginan';
import { cn } from '../../../lib/utils';
import { useAuth } from '../../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface BottomActionBarProps {
  itemId: string;
  image: string;
  category: string;
  title: string;
  priceInfo?: {
    label?: string; // e.g. "Mulai"
    originalPrice?: string; // e.g. "Rp 25.000 / Orang"
    currentPrice: string; // e.g. "Rp 20.000 / Orang"
  } | null;
  actionText?: string;
  onActionClick?: () => void;
  actionIcon?: React.ReactNode;
  badgeCount?: string | undefined;
}

export default function BottomActionBar({
  itemId,
  image,
  category,
  title,
  priceInfo,
  actionText = "Pesan Sekarang",
  onActionClick,
  actionIcon = <ShoppingCart size={18} />,
  badgeCount
}: BottomActionBarProps) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isWishlisted = isInWishlist(String(itemId));
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  
  const handleWishlist = () => toggleWishlist(String(itemId));
  
  const handleOrder = () => {
    if (!isLoggedIn) {
       navigate('/login');
       return;
    }
    if (onActionClick) {
       onActionClick();
    } else {
       navigate('/marketplace/keranjang');
    }
  }

  return (
    <>
      <div className="h-20 md:h-28 flex-shrink-0" /> {/* Spacer */}
      
      {/* Unified Action Bar for both Mobile and Desktop (Premium) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-3xl border-t border-white/50 py-4 md:py-5 min-h-[80px] z-[90] shadow-[0_-15px_40px_-15px_rgba(0,0,0,0.1)] w-full">
         <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center gap-4">
            
            {/* Desktop Only Details */}
            <div className="hidden md:flex flex-1 items-center gap-4">
               <img src={image || '/images/placeholder.jpg'} alt={title} className="w-14 h-14 object-cover rounded-2xl shadow-sm border border-slate-200/60" />
               <div className="max-w-sm lg:max-w-md truncate whitespace-nowrap overflow-hidden">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-tight">{category || 'Kategori'}</p>
                  <h4 className="font-extrabold text-slate-900 text-lg leading-tight truncate">{title}</h4>
               </div>
            </div>

             {/* Price section */}
             {priceInfo && (
                <div className="flex flex-col items-start md:items-end justify-center leading-tight md:ml-auto md:mr-6">
                   {(priceInfo.label || priceInfo.originalPrice) && (
                      <div className="flex flex-row items-center gap-1.5 mb-1">
                         {priceInfo.label && (
                            <span className="text-[11px] sm:text-[12px] text-slate-500 font-semibold tracking-wide uppercase">
                               {priceInfo.label.toLowerCase() === 'mulai' ? 'Mulai' : priceInfo.label}
                            </span>
                         )}
                         {priceInfo.originalPrice && (
                            <span className="text-[11px] sm:text-[12px] text-slate-400 font-medium line-through decoration-red-400">
                               {priceInfo.originalPrice}
                            </span>
                         )}
                      </div>
                   )}
                   <span className="text-[18px] sm:text-xl md:text-2xl font-black text-[#D94F3D] tracking-tight leading-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                      {priceInfo.currentPrice}
                   </span>
                </div>
             )}
             
             <div className={cn("flex gap-2 sm:gap-4 items-center ml-auto md:ml-0")}>
                <button 
                   onClick={handleWishlist}
                   className={cn(
                      "flex items-center justify-center rounded-[1.25rem] border flex-shrink-0 transition-all duration-300 w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] lg:w-auto lg:px-6",
                      isWishlisted 
                         ? "border-red-200 bg-red-50 text-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.1)]" 
                         : "border-[#5C4C3C]/10 bg-white text-slate-500 hover:border-[#5C4C3C]/30 hover:bg-slate-50 hover:text-[#5C4C3C] shadow-[0_4px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)]"
                   )}
                >
                   <Heart size={22} strokeWidth={isWishlisted ? 2.5 : 2} className={cn(isWishlisted && "fill-red-500", !isWishlisted && "opacity-90")} /> 
                   <span className="hidden lg:block ml-2.5 font-bold text-[15px]">Simpan</span>
                </button>
                <button 
                   onClick={handleOrder}
                   className="min-h-[52px] sm:min-h-[56px] py-2 px-5 sm:px-8 bg-gradient-to-r from-[#5C4C3C] to-[#4A3D30] text-white hover:from-[#4A3D30] hover:to-[#382E24] rounded-[1.25rem] font-bold flex items-center justify-center gap-2 flex-grow sm:flex-grow-0 shadow-[0_8px_20px_rgba(92,76,60,0.25)] hover:shadow-[0_15px_25px_rgba(92,76,60,0.35)] hover:-translate-y-1 active:translate-y-0 transition-all duration-300 group"
                >
                   <div className="flex-shrink-0 relative">
                     {actionIcon}
                     {badgeCount && (
                       <span className="absolute -top-1.5 -right-2 flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#D94F3D] text-[10px] font-bold text-white shadow-sm ring-2 ring-[#5C4C3C] border-none">
                         {badgeCount}
                       </span>
                     )}
                   </div>
                   <span className="text-[14px] lg:text-[15px] xl:text-[16px] tracking-wide leading-tight text-center line-clamp-2">{actionText}</span>
                </button>
             </div>
          </div>
       </div>
    </>
  );
}
