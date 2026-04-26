import { Link } from 'react-router-dom';
import { Star, MapPin, Heart, Tag } from 'lucide-react';
import { cn } from '../../lib/utils';
import { HTMLAttributes } from 'react';
import { useWishlist } from '../../contexts/KonteksDaftarKeinginan';

interface CardProps extends HTMLAttributes<HTMLAnchorElement> {
  key?: string | number;
  id: string;
  name: string;
  image: string;
  category?: string;
  rating?: number;
  reviews?: number;
  location?: string;
  price?: string;
  originalPrice?: string;
  discountPercentage?: number;
  description?: string;
  className?: string;
  orientation?: 'vertical' | 'horizontal' | 'overlay' | 'overlay-right';
  href?: string;
  username?: string;
}

export function Card({
  id, name, image, category, rating, reviews, location, price, originalPrice, description, className, orientation = 'vertical', href, username, ...props
}: CardProps) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(id);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(id);
  };
  
  const generateSlug = (name: string, id?: string) => {
    const safeName = name ? name.toLowerCase().replace(/[^a-z0-9]+/g, '-') : 'place';
    return safeName.replace(/^-+|-+$/g, '');
  };
  
  const idStr = id.toString().toLowerCase();
  let basePath = '/wisata'; // default

  if (idStr.startsWith('kln') || idStr.startsWith('k')) basePath = '/kuliner';
  else if (idStr.startsWith('acr') || idStr.startsWith('e')) basePath = '/acara';
  else if (idStr.startsWith('png') || idStr.startsWith('a')) basePath = '/penginapan';
  else if (idStr.startsWith('prd') || idStr.startsWith('tko') || idStr.startsWith('m') || idStr.startsWith('t') || idStr.startsWith('prod')) basePath = '/marketplace';
  else if (idStr.startsWith('bdy') || idStr.startsWith('c') || idStr.startsWith('b')) basePath = '/budaya';
  else if (idStr.startsWith('lfs') || idStr.startsWith('ls') || idStr.startsWith('ghd')) basePath = '/gayahidup';
  else if (idStr.startsWith('wst') || idStr.startsWith('w') || idStr.startsWith('p')) basePath = '/wisata';

  const isToko = !category && (idStr.startsWith('tko') || idStr.startsWith('t'));
  const isProduct = idStr.startsWith('prd') || idStr.startsWith('m') || idStr.startsWith('prod');
  
  let linkUrl = href || `${basePath}/${generateSlug(name)}`;
  
  if (!href) {
    if (isToko) {
      linkUrl = `/${username || generateSlug(name, id)}`;
    } else if (isProduct) {
      linkUrl = `/${username || generateSlug(name, id)}/${generateSlug(name, id)}`;
    }
  }

  // Create a new object for DOM props to avoid passing non-DOM props like discountPercentage
  const domProps = { ...props };
  delete (domProps as any).discountPercentage;

  if (orientation === 'overlay') {
    return (
      <Link to={linkUrl} className={cn("relative min-w-[160px] md:min-w-0 h-40 md:h-56 rounded-2xl overflow-hidden shadow-sm group cursor-pointer block transition-all duration-300 hover:shadow-md", className)} {...domProps}>
        <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent transition-opacity duration-300" />
        
        {/* Top elements */}
        <div className="absolute top-2 left-2 right-2 flex items-start justify-between pointer-events-none">
          {category ? (
            <div className="flex items-center gap-1 text-[9px] md:text-[10px] font-medium text-white/90 drop-shadow-md bg-black/30 backdrop-blur-sm px-2 py-1 rounded-lg max-w-[calc(100%-36px)]">
              <Tag size={10} className="md:w-3 md:h-3 shrink-0" />
              <span className="truncate">{category}</span>
            </div>
          ) : <div />}
          
          <button 
            onClick={handleWishlistClick}
            className="p-1.5 md:p-2 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 transition-colors z-10 shadow-sm pointer-events-auto ml-auto"
          >
            <Heart size={14} className={cn("md:w-4 md:h-4", isWishlisted ? "fill-red-500 text-red-500" : "text-white")} />
          </button>
        </div>

        {/* Bottom elements */}
        <div className="absolute inset-x-0 bottom-0 p-3 md:p-4 pb-3 md:pb-4 flex flex-col justify-end transition-transform duration-300 group-hover:translate-y-[-4px]">
          <h4 className="font-bold text-white text-sm md:text-base lg:text-lg leading-tight pr-2 drop-shadow-md line-clamp-2">{name}</h4>
          
          {(price || originalPrice || (!category && rating)) && (
            <div className="flex items-end justify-between gap-1 mt-1.5 w-full">
              <div className="flex flex-col min-w-0 flex-1 overflow-hidden">
                {originalPrice && (
                  <div className="flex items-center text-[9px] md:text-[11px] text-white/80 font-light whitespace-nowrap overflow-hidden drop-shadow-sm">
                    <span className="relative inline-flex items-center font-medium truncate">
                      {originalPrice}
                      <span className="absolute top-1/2 left-0 w-full h-[1.5px] bg-red-500 -rotate-12 transform origin-center rounded-full -translate-y-1/2"></span>
                    </span>
                  </div>
                )}
                {price && (
                  <span className="font-bold text-white text-xs md:text-sm truncate w-full leading-tight drop-shadow-md">{price}</span>
                )}
              </div>
              
              {!category && rating && (
                <div className="flex items-center gap-1 text-[10px] md:text-xs font-bold text-white bg-[#5C4C3C] px-1.5 py-0.5 md:py-1 rounded-md md:rounded-lg shadow flex-shrink-0 ml-auto border border-white/10">
                  <Star size={10} className="fill-amber-400 text-amber-400 md:w-3 md:h-3" />
                  {rating}
                </div>
              )}
            </div>
          )}
        </div>
      </Link>
    );
  }

  if (orientation === 'overlay-right') {
    return (
      <Link to={linkUrl} className={cn("relative h-28 md:h-40 rounded-2xl overflow-hidden shadow-sm group cursor-pointer block transition-all duration-300 hover:shadow-md", className)} {...domProps}>
        <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-l from-black/90 via-black/40 to-transparent transition-opacity duration-300" />

        
        {/* Content Box aligned to right */}
        <div className="absolute inset-y-0 right-0 w-3/4 md:w-3/5 p-2.5 md:p-4 flex flex-col justify-end items-end text-right transition-transform duration-300 group-hover:-translate-x-1">
          
          <div className="flex items-center gap-1.5 md:gap-2 mb-auto justify-end w-full">
            {category ? (
              <div className="flex items-center gap-1 text-[8px] md:text-[10px] font-medium text-white/90 drop-shadow-md bg-black/30 backdrop-blur-sm px-1.5 py-0.5 md:px-2 md:py-1 rounded-lg max-w-[calc(100%-32px)]">
                <Tag size={10} className="md:w-3 md:h-3 shrink-0" />
                <span className="truncate">{category}</span>
              </div>
            ) : <div />}
            
            <button 
              onClick={handleWishlistClick}
              className="p-1 md:p-2 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 transition-colors z-10 shadow-sm pointer-events-auto"
            >
              <Heart size={12} className={cn("md:w-4 md:h-4", isWishlisted ? "fill-red-500 text-red-500" : "text-white")} />
            </button>
          </div>

          <h4 className="font-bold text-white text-xs md:text-sm lg:text-base leading-tight mt-1 mb-0.5 md:mb-1 drop-shadow-md pr-0.5 line-clamp-2">{name}</h4>
          
          {location && (
            <div className="flex items-center justify-end text-white/90 text-[9px] md:text-xs mb-1.5 md:mb-2 w-full pr-0.5">
              <span className="truncate">{location}</span>
              <MapPin size={8} className="ml-1 shrink-0 md:w-3 md:h-3" />
            </div>
          )}

          {(price || originalPrice || (!category && rating)) && (
            <div className="flex items-end justify-end gap-1 mt-1 w-full flex-wrap pr-0.5">
              <div className="flex flex-col items-end">
                {originalPrice && (
                  <div className="flex items-center text-[8px] md:text-[11px] text-white/80 font-light drop-shadow-sm">
                    <span className="relative inline-flex items-center font-medium">
                      {originalPrice}
                      <span className="absolute top-1/2 left-0 w-full h-[1px] md:h-[1.5px] bg-red-500 -rotate-12 transform origin-center rounded-full -translate-y-1/2"></span>
                    </span>
                  </div>
                )}
                {price && (
                  <span className="font-bold text-white text-[10px] md:text-sm drop-shadow-md">{price}</span>
                )}
              </div>
              
              {!category && rating && (
                <div className="flex items-center gap-1 text-[9px] md:text-xs font-bold text-white bg-[#5C4C3C] px-1 py-0.5 md:px-1.5 md:py-1 rounded-md md:rounded-lg shadow flex-shrink-0 border border-white/10 ml-1">
                  {rating}
                  <Star size={8} className="fill-amber-400 text-amber-400 md:w-3 md:h-3" />
                </div>
              )}
            </div>
          )}
        </div>
      </Link>
    );
  }

  if (orientation === 'horizontal') {
    const isDarkBg = className?.includes('bg-[#5C4C3C]') || className?.includes('bg-red-600') || className?.includes('bg-red-500');

    return (
      <Link to={linkUrl} className={cn("bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex items-stretch transition-all duration-300 hover:shadow-md cursor-pointer group", className)} {...domProps}>
        <div className="relative w-[120px] md:w-[140px] aspect-square flex-shrink-0 overflow-hidden">
          <img src={image} alt={name} className="w-full h-full object-cover absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
          
          <button 
            onClick={handleWishlistClick}
            className="wishlist-btn absolute top-2 right-2 p-1.5 md:p-2 rounded-full bg-white/40 backdrop-blur-md hover:bg-white/60 transition-colors z-20 shadow-sm"
          >
            <Heart size={14} className={cn("md:w-4 md:h-4", isWishlisted ? "fill-red-500 text-red-500" : "text-white")} />
          </button>
        </div>
        <div className="p-3 md:p-4 flex flex-col flex-1 min-w-0 justify-center relative items-start">
          {category && (
            <div className={cn("flex items-center gap-1 text-[10px] md:text-xs font-medium mb-1 drop-shadow-sm", isDarkBg ? "text-white/90" : "text-purwa-green")}>
              <Tag size={12} className="w-3 h-3 md:w-3.5 md:h-3.5 shrink-0" />
              <span className="truncate">{category}</span>
            </div>
          )}
          
          <h4 className={cn("font-bold text-sm md:text-base lg:text-lg line-clamp-2 pr-2 mb-1 leading-tight", isDarkBg ? "text-white" : "text-slate-800")} title={name}>{name}</h4>
          
          {description && (
            <p className={cn("text-[10px] md:text-xs line-clamp-2 mb-1.5 md:mb-2 flex-1", isDarkBg ? "text-white/70" : "text-slate-500")}>
              {description}
            </p>
          )}
          <div className="mt-auto flex items-end justify-between gap-1 pt-2 w-full">
            <div className="flex flex-col min-w-0 flex-1 overflow-hidden">
              {price && (
                <div className="flex items-center gap-1 mb-0.5">
                  <span className={cn("text-[10px] md:text-xs font-medium", isDarkBg ? "text-white/80" : "text-slate-400")}>Mulai Dari</span>
                  {originalPrice && (
                    <div className={cn("flex items-center text-[10px] md:text-xs font-light", isDarkBg ? "text-white/70" : "text-slate-400")}>
                      <span className={cn("relative inline-flex items-center font-medium truncate", isDarkBg ? "text-white/70" : "text-slate-400")}>
                        {originalPrice}
                        <span className="absolute top-1/2 left-0 w-full h-[1.5px] bg-red-400/80 -rotate-6 transform origin-center rounded-full -translate-y-1/2"></span>
                      </span>
                    </div>
                  )}
                </div>
              )}
              {price && <span className={cn("font-bold text-sm md:text-xl truncate w-full leading-tight", isDarkBg ? "text-white" : "text-purwa-green")}>{price}</span>}
            </div>
            {props.discountPercentage && props.discountPercentage > 0 ? (
              <div className={cn("flex items-center gap-1 font-bold rounded-lg px-2 py-1 shadow-sm border flex-shrink-0", isDarkBg ? "bg-[#FFF0B3] border-amber-300 text-amber-700" : "bg-amber-100 border-amber-200 text-amber-600")}>
                <span className="hidden md:inline text-xs">Lebih Hemat</span>
                <span className="text-xs md:text-sm">{props.discountPercentage}%</span>
              </div>
            ) : rating ? (
              <div className={cn("rating-badge flex items-center gap-0.5 md:gap-1 text-[10px] md:text-xs font-bold px-1.5 py-0.5 md:py-1 rounded-md flex-shrink-0 self-end whitespace-nowrap", isDarkBg ? "text-amber-300 bg-black/20" : "text-amber-600 bg-amber-50")}>
                <Star size={10} className={cn("md:w-3 md:h-3", isDarkBg ? "fill-amber-300 text-amber-300" : "fill-amber-400 md:w-3 md:h-3")} />
                {rating}
              </div>
            ) : <div />}
          </div>
        </div>
      </Link>
    );
  }

  const isDarkBg = className?.includes('bg-[#5C4C3C]') || className?.includes('bg-red-600');

  return (
    <Link to={linkUrl} className={cn("min-w-[160px] md:min-w-0 bg-white rounded-2xl overflow-hidden shadow-sm flex flex-col transition-all duration-300 hover:shadow-md cursor-pointer group border border-slate-100", 
      className
    )} {...domProps}>
      <div className={cn("relative overflow-hidden flex-shrink-0", className?.includes('marketplace-card') ? "aspect-square" : "h-28 md:h-36")}>
        <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        
        {/* Only show top gradient shadow logic if there is a category to be readable */}
        {category && (
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/60 via-black/20 to-transparent z-10 pointer-events-none" />
        )}

        {category && (
          <div className="absolute top-2 left-2 text-white text-[9px] md:text-[10px] font-medium z-20 flex items-center gap-1 drop-shadow-md max-w-[calc(100%-40px)]">
            <Tag size={10} className="md:w-3 md:h-3 shrink-0" />
            <span className="truncate">{category}</span>
          </div>
        )}

        <button 
          onClick={handleWishlistClick}
          className="wishlist-btn absolute top-2 right-2 p-1.5 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors z-20 shadow-sm"
        >
          <Heart size={14} className={cn("md:w-3.5 md:h-3.5", isWishlisted ? "fill-red-500 text-red-500" : "text-slate-400")} />
        </button>
      </div>
      <div className="p-2.5 md:p-3 flex flex-col flex-1">
        <h4 className={cn("font-bold text-xs md:text-sm line-clamp-2 md:min-h-[40px] mb-1", isDarkBg ? "text-white" : "text-slate-800")}>{name}</h4>
        
        {description && (
          <p className={cn("text-[10px] md:text-xs line-clamp-2 mt-0.5 mb-1.5 md:mb-2 flex-1", isDarkBg ? "text-white/80" : "text-slate-500")}>
            {description}
          </p>
        )}
        
        {!description && <div className="flex-1"></div>}

        <div className="mt-auto flex items-end justify-between gap-1 pt-1">
          <div className="flex flex-col min-w-0 flex-1 overflow-hidden">
            {price && (
              <div className="flex items-center gap-1 mb-0.5">
                <span className={cn("text-[8px] md:text-[9px] font-medium", isDarkBg ? "text-white/70" : "text-slate-400")}>Mulai Dari</span>
                {originalPrice && (
                  <div className={cn("flex items-center text-[8px] md:text-[9px] font-light", isDarkBg ? "text-white/70" : "text-slate-400")}>
                    <span className={cn("relative inline-flex items-center font-medium truncate", isDarkBg ? "text-white/70" : "text-slate-400")}>
                      {originalPrice}
                      <span className="absolute top-1/2 left-0 w-full h-[1px] bg-red-400/80 -rotate-6 transform origin-center rounded-full -translate-y-1/2"></span>
                    </span>
                  </div>
                )}
              </div>
            )}
            {price && <span className={cn("font-bold text-xs md:text-sm truncate w-full leading-tight", isDarkBg ? "text-white" : "text-purwa-green")}>{price}</span>}
          </div>
          {rating ? (
            <div className="flex items-center gap-1 flex-shrink-0 self-end">
              <div className={cn("rating-badge flex items-center gap-0.5 md:gap-1 text-[10px] md:text-xs font-bold px-1 py-0.5 rounded", isDarkBg ? "text-amber-300 bg-black/20" : "text-amber-600 bg-amber-50")}>
                <Star size={10} className={cn("md:w-3 md:h-3", isDarkBg ? "fill-amber-300 text-amber-300" : "fill-amber-400 text-amber-400")} />
                {rating}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
