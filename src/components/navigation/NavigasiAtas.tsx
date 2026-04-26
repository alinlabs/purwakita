import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Bell, Menu, Heart, LogIn, User, ChevronDown, ArrowLeft, Share2, ShoppingBag, Search } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuth } from '../../contexts/AuthContext';
import { useState, useEffect } from 'react';

interface DropdownItem {
  to: string;
  label: string;
}

interface NavItem {
  to: string;
  icon: any;
  label: string;
  dropdown?: DropdownItem[];
}

interface TopNavigationProps {
  navItems: NavItem[];
  onOpenMobileMenu: () => void;
  onOpenProfileSidebar: () => void;
}

export function NavigasiAtas({ navItems, onOpenMobileMenu, onOpenProfileSidebar }: TopNavigationProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isLoggedIn } = useAuth();
  
  const pathParts = location.pathname.split('/').filter(Boolean);
  const rootPath = pathParts[0] || '';
  const standardRoutes = [
    'wisata', 'kuliner', 'penginapan', 'acara', 'budaya', 'gayahidup', 
    'purwakarta', 'ai', 'marketplace', 'forum', 'profile', 
    'wishlist', 'notifikasi', 'settings', 'about', 'help', 'privacy', 
    'login', 'register'
  ];

  const isMarketplaceDetail = rootPath === 'marketplace' && pathParts.length > 2; // e.g., /marketplace/toko/:slug or /marketplace/produk/:slug
  const isPlaceDetail = 
    (['wisata', 'kuliner', 'penginapan', 'acara', 'budaya', 'gayahidup'].includes(rootPath) && pathParts.length > 1) || 
    isMarketplaceDetail ||
    (!standardRoutes.includes(rootPath) && pathParts.length > 0);
    
  const isProfileSubPage = location.pathname.startsWith('/profile/');
  const isAiChat = location.pathname === '/ai';
  const isLifestyle = location.pathname === '/gayahidup';
  const isCulture = location.pathname === '/budaya';
  const isToko = location.pathname.startsWith('/toko');
  const isSettingPages = ['/settings', '/about', '/help', '/privacy'].includes(location.pathname);
  const showBackButton = isAiChat || isLifestyle || isCulture || isSettingPages || isPlaceDetail;

  const hasSubtitle = ['/wisata', '/kuliner', '/penginapan', '/marketplace', '/budaya', '/gayahidup', '/acara', '/forum', '/settings', '/about', '/help', '/privacy', '/purwakarta'].includes(location.pathname) || location.pathname.startsWith('/toko') || location.pathname.startsWith('/acara/');
  
  const isKulinerDetail = location.pathname.startsWith('/kuliner/') && pathParts.length > 1;
  const isProdukDetail = pathParts.length === 2 && !standardRoutes.includes(pathParts[0]);
  const showCartInMobileDetail = (isKulinerDetail || isProdukDetail) && isPlaceDetail;

  const getLogoSubtitle = () => {
    if (location.pathname === '/wisata') return "Wisata & Destinasi";
    if (location.pathname === '/kuliner') return "Kuliner Asli Purwakarta";
    if (location.pathname === '/penginapan') return "Akomodasi & Penginapan";
    if (location.pathname === '/marketplace' || location.pathname.startsWith('/toko')) return "Pasar Digital";
    if (location.pathname === '/budaya') return "Budaya Asli Purwakarta";
    if (location.pathname === '/gayahidup') return "Asikin Bareng";
    if (location.pathname === '/acara') return "Festival & Event Purwakarta";
    if (location.pathname === '/purwakarta') return "Mengenal Purwakarta";
    if (location.pathname === '/settings') return "Pengaturan Akun";
    if (location.pathname === '/about') return "Tentang Kami";
    if (location.pathname === '/help') return "Bantuan & FAQ";
    if (location.pathname === '/privacy') return "Syarat & Privasi";
    if (location.pathname === '/forum') {
      const searchParams = new URLSearchParams(location.search);
      const filter = searchParams.get('filter');
      if (filter) {
        return `Forum ${filter}`;
      }
      return "Forum Kita";
    }
    return "";
  };
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartBadgeCount, setCartBadgeCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Listen for cart quantity changes
    const handleCartUpdate = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail && typeof customEvent.detail.quantity === 'number') {
        setCartBadgeCount(customEvent.detail.quantity);
      }
    };
    window.addEventListener('cart-quantity-update', handleCartUpdate);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('cart-quantity-update', handleCartUpdate);
    };
  }, []);
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'Beranda';
    if (path === '/wisata') return 'Eksplorasi';
    if (path === '/kuliner') return 'Kuliner';
    if (path === '/penginapan') return 'Penginapan';
    if (path === '/ai') return 'Tanya AI';
    if (path === '/marketplace') return 'Pasar Digital';
    if (path === '/forum') return 'Forum Warga';
    if (path === '/profile') return 'Profil';
    return 'PURWAKITA';
  };

  const isSearchPage = ['/wisata', '/kuliner', '/penginapan', '/acara', '/budaya', '/gayahidup', '/marketplace', '/forum'].includes(location.pathname);

  return (
    <header className={cn(
      "fixed w-full top-0 z-50 transition-all duration-300", 
      isProfileSubPage ? "hidden md:block" : "block",
      location.pathname === '/' 
        ? (isScrolled 
            ? "bg-white/90 backdrop-blur-md border-b border-slate-200/50 shadow-soft" 
            : "bg-purwa-blue md:bg-transparent md:border-transparent md:shadow-none border-b-0") 
        : (isPlaceDetail
            ? (isScrolled ? "bg-white/95 backdrop-blur-md border-b border-slate-200/50 shadow-soft text-slate-800" : "bg-transparent md:bg-white/95 backdrop-blur-none border-b-0 md:backdrop-blur-md md:border-b border-slate-200/50 md:shadow-soft text-white md:text-slate-800 before:absolute before:inset-0 before:bg-gradient-to-b before:from-black/60 before:to-transparent before:-z-10 md:before:hidden")
            : cn("bg-white/95 backdrop-blur-md", isSearchPage ? "border-transparent shadow-none" : "border-b border-slate-200/50 shadow-soft"))
    )}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-20 flex items-center justify-between pointer-events-auto">
        {/* Logo & Mobile Title */}
        <div className={cn("flex flex-1 items-center justify-start min-w-0 pr-2", isPlaceDetail ? "gap-1" : "gap-3")}>
          {showBackButton && (
            <button onClick={() => navigate(-1)} className={cn("p-1 md:p-2 -ml-1 sm:-ml-0 rounded-full transition-colors relative z-10 flex-shrink-0", 
              (isLifestyle || isCulture) ? "md:hidden" : "",
              // Make back button always visible on mobile
              isPlaceDetail 
                ? cn("flex w-8 h-8 items-center justify-center p-0 mr-1 transition-colors", !isScrolled ? "text-white md:text-slate-700 hover:bg-black/20 md:hover:bg-slate-100" : "text-slate-700 hover:bg-slate-100")
                : "hover:bg-slate-100 text-slate-700"
            )}>
              <ArrowLeft size={18} />
            </button>
          )}

          <NavLink to="/" className="flex items-center gap-1.5 md:gap-2 flex-shrink-0">
            {/* MOBILE LOGO (Forces white on unscrolled homepage) */}
            <div className="flex md:hidden items-center gap-1.5">
              <img src="/images/purwakita-logo-icon-white.png" alt="Purwakita" className={cn("object-contain drop-shadow-md transition-all", isPlaceDetail ? (isScrolled ? "hidden" : "w-7 h-7 mr-1 block") : cn("w-10 h-10", location.pathname === '/' && !isScrolled ? "block" : "hidden dark:block"))} referrerPolicy="no-referrer" />
              <img src="/images/purwakita-logo-icon-brown.png" alt="Purwakita" className={cn("object-contain transition-all", isPlaceDetail ? (isScrolled ? "w-7 h-7 mr-1 block" : "hidden") : cn("w-10 h-10", location.pathname === '/' && !isScrolled ? "hidden" : "block dark:hidden theme-light:hidden"))} referrerPolicy="no-referrer" />
              <img src="/images/purwakita-logo-icon-black.png" alt="Purwakita" className={cn("object-contain transition-all", isPlaceDetail ? "hidden" : cn("w-10 h-10", location.pathname === '/' && !isScrolled ? "hidden" : "hidden theme-light:block dark:hidden"))} referrerPolicy="no-referrer" />
              
              {!isPlaceDetail && (
                <div className="flex flex-col justify-center items-start pt-0.5">
                  <img src="/images/purwakita-logo-text-white.png" alt="Purwakita Text" className={cn("object-contain object-left drop-shadow-md transition-all h-6", hasSubtitle && "h-5", location.pathname === '/' && !isScrolled ? "block" : "hidden dark:block")} referrerPolicy="no-referrer" />
                  <img src="/images/purwakita-logo-text-brown.png" alt="Purwakita Text" className={cn("object-contain object-left transition-all h-6", hasSubtitle && "h-5", location.pathname === '/' && !isScrolled ? "hidden" : "block dark:hidden theme-light:hidden")} referrerPolicy="no-referrer" />
                  <img src="/images/purwakita-logo-text-black.png" alt="Purwakita Text" className={cn("object-contain object-left transition-all h-6", hasSubtitle && "h-5", location.pathname === '/' && !isScrolled ? "hidden" : "hidden theme-light:block dark:hidden")} referrerPolicy="no-referrer" />
                  {hasSubtitle && <span className={cn("text-[10px] leading-none tracking-wide mt-1 pl-0.5 transition-colors", location.pathname === '/' && !isScrolled ? "font-bold text-white" : "font-semibold text-slate-800 theme-purwakarta:text-purwa-brown dark:text-white")}>{getLogoSubtitle()}</span>}
                </div>
              )}
            </div>

            {/* DESKTOP LOGO (Forces white on unscrolled homepage, otherwise uses theme logic) */}
            <div className="hidden md:flex items-center gap-2">
              <img src="/images/purwakita-logo-icon-white.png" alt="Purwakita" className={cn("object-contain drop-shadow-md transition-all", isPlaceDetail ? "hidden" : "w-10 h-10", location.pathname === '/' && !isScrolled ? "block" : "hidden dark:block")} referrerPolicy="no-referrer" />
              <img src="/images/purwakita-logo-icon-brown.png" alt="Purwakita" className={cn("object-contain transition-all", isPlaceDetail ? "w-8 h-8 mr-1 block" : cn("w-10 h-10", location.pathname === '/' && !isScrolled ? "hidden" : "block dark:hidden theme-light:hidden"))} referrerPolicy="no-referrer" />
              <img src="/images/purwakita-logo-icon-black.png" alt="Purwakita" className={cn("object-contain transition-all", isPlaceDetail ? "hidden" : cn("w-10 h-10", location.pathname === '/' && !isScrolled ? "hidden" : "hidden theme-light:block dark:hidden"))} referrerPolicy="no-referrer" />
              
              {!isPlaceDetail && (
                <div className="flex flex-col justify-center items-start pt-0.5">
                  <img src="/images/purwakita-logo-text-white.png" alt="Purwakita Text" className={cn("object-contain object-left drop-shadow-md transition-all h-8", hasSubtitle && "h-6", location.pathname === '/' && !isScrolled ? "block" : "hidden dark:block")} referrerPolicy="no-referrer" />
                  <img src="/images/purwakita-logo-text-brown.png" alt="Purwakita Text" className={cn("object-contain object-left transition-all h-8", hasSubtitle && "h-6", location.pathname === '/' && !isScrolled ? "hidden" : "block dark:hidden theme-light:hidden")} referrerPolicy="no-referrer" />
                  <img src="/images/purwakita-logo-text-black.png" alt="Purwakita Text" className={cn("object-contain object-left transition-all h-8", hasSubtitle && "h-6", location.pathname === '/' && !isScrolled ? "hidden" : "hidden theme-light:block dark:hidden")} referrerPolicy="no-referrer" />
                  {hasSubtitle && <span className={cn("text-[10px] sm:text-[11px] leading-none tracking-wide mt-1 pl-0.5", location.pathname === '/' && !isScrolled ? "font-bold text-white drop-shadow" : "font-bold text-slate-800 theme-purwakarta:text-purwa-brown dark:text-white")}>{getLogoSubtitle()}</span>}
                </div>
              )}
            </div>
          </NavLink>

          <div id="top-nav-portal-left" className={cn("items-center min-w-0 flex-1 overflow-hidden", isPlaceDetail ? "flex ml-0.5 sm:ml-1 py-1" : "hidden")} />
        </div>

        {/* Desktop Navigation */}
        {!isPlaceDetail && (
          <nav className="hidden md:flex items-center justify-center flex-none gap-2 lg:gap-4">
            {navItems.map((item) => (
              <div key={item.label} className="relative group">
              {item.label === 'Seputar Purwakarta' || item.to === '#' ? (
                <button
                  className={cn(
                     "relative px-2 mx-1 py-2 font-medium transition-colors flex items-center gap-1.5 text-sm group",
                     (location.pathname === '/' && !isScrolled) ? "text-white hover:text-white/80 drop-shadow" : "text-slate-600 hover:text-purwa-green",
                     (location.pathname !== '/' && (location.pathname === '/acara' || location.pathname === '/budaya' || location.pathname === '/purwakarta')) && "text-purwa-green"
                  )}
                  onClick={(e) => e.preventDefault()}
                >
                  <span>{item.label}</span>
                  {item.dropdown && <ChevronDown size={14} className="opacity-50 transition-transform group-hover:rotate-180" />}
                  
                  {/* Active Indicator Line */}
                  <span className={cn(
                    "absolute -bottom-1 left-1/2 -translate-x-1/2 h-[3px] rounded-t-full transition-all duration-300",
                    (location.pathname !== '/' && (location.pathname === '/acara' || location.pathname === '/budaya' || location.pathname === '/purwakarta')) 
                      ? "w-[80%] bg-purwa-green" 
                      : "w-0 bg-transparent group-hover:w-[40%] group-hover:bg-slate-300"
                  )} />
                </button>
              ) : (
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      "relative px-2 mx-1 py-2 font-medium transition-colors flex items-center gap-1.5 text-sm group",
                      (location.pathname === '/' && !isScrolled) 
                        ? (isActive ? "text-white drop-shadow" : "text-white hover:text-white/80 drop-shadow") 
                        : (isActive ? "text-purwa-green" : "text-slate-600 hover:text-purwa-green")
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {item.dropdown && <ChevronDown size={14} className="opacity-50 transition-transform group-hover:rotate-180" />}
                      
                      {/* Active Indicator Line */}
                      <span className={cn(
                        "absolute -bottom-1 left-1/2 -translate-x-1/2 h-[3px] rounded-t-full transition-all duration-300",
                        isActive ? "w-[80%]" : "w-0 group-hover:w-[40%]",
                        isActive 
                          ? ((location.pathname === '/' && !isScrolled) ? "bg-white" : "bg-purwa-green")
                          : ((location.pathname === '/' && !isScrolled) ? "bg-white/50" : "bg-slate-300")
                      )} />
                    </>
                  )}
                </NavLink>
              )}

              {item.dropdown && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-xl shadow-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50 overflow-hidden">
                  <div className="py-2">
                    {item.dropdown.map((subItem) => (
                      <NavLink
                        key={subItem.label}
                        to={subItem.to}
                        className={({ isActive }) => cn(
                          "block px-4 py-2.5 text-sm transition-colors",
                          isActive ? "bg-slate-50 text-purwa-green font-medium" : "text-slate-600 hover:bg-slate-50 hover:text-purwa-green"
                        )}
                      >
                        {subItem.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
        )}

        {/* Right Actions */}
        <div className={cn("flex items-center justify-end gap-1 md:gap-4", isPlaceDetail ? "flex-shrink-0" : "flex-1")}>
          <div id="top-nav-portal-right" className={cn("items-center gap-1 sm:gap-2", isPlaceDetail ? "flex" : "hidden")} />
          
          <div className={cn("items-center gap-1 md:gap-2", isPlaceDetail ? "hidden" : "flex")}>
            {isPlaceDetail && showCartInMobileDetail && (
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-mobile-cart'))}
                className={cn("p-2 rounded-full transition-colors relative z-10 md:hidden", 
                 isPlaceDetail 
                  ? cn("flex items-center justify-center object-contain transition-colors", !isScrolled ? "text-white hover:bg-black/20" : "text-slate-600 hover:bg-slate-100")
                  : "text-slate-600 hover:bg-slate-100"
              )} title="Keranjang Belanja">
                <ShoppingBag size={20} />
                {cartBadgeCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white flex items-center justify-center rounded-full text-[10px] font-bold border border-white">
                    {cartBadgeCount > 9 ? '9+' : cartBadgeCount}
                  </span>
                )}
              </button>
            )}
            {isPlaceDetail && (
              <button className={cn("p-2 rounded-full transition-colors relative z-10", 
                 (location.pathname === '/' && !isScrolled) ? "text-white hover:bg-white/20" : 
                 (isPlaceDetail) 
                    ? cn("flex w-10 h-10 items-center justify-center p-0 transition-colors", !isScrolled ? "text-white md:text-slate-700 hover:bg-black/20 md:hover:bg-slate-100" : "text-slate-700 hover:bg-slate-100")
                    : "text-slate-600 hover:bg-slate-100"
              )} title="Bagikan">
                <Share2 size={20} />
              </button>
            )}
            
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('toggle-search'))}
              className={cn("p-2 rounded-full transition-colors relative", 
              (location.pathname === '/' && !isScrolled) ? "hidden" : 
              (location.pathname === '/') ? "hidden" :
              (isPlaceDetail) ? "hidden md:flex text-slate-600 hover:bg-slate-100 items-center justify-center p-0 w-10 h-10" : "text-slate-600 hover:bg-slate-100"
            )} title="Pencari">
              <Search size={20} />
            </button>
            
            <NavLink to="/wishlist" className={cn("p-2 rounded-full transition-colors relative", 
              (location.pathname === '/' && !isScrolled) ? "text-white hover:bg-white/20" : 
              (isPlaceDetail) ? "hidden md:flex text-slate-600 hover:bg-slate-100 items-center justify-center p-0 w-10 h-10" : "text-slate-600 hover:bg-slate-100"
            )} title="DaftarKeinginan">
              <Heart size={20} />
            </NavLink>
            
            <NavLink to="/notifikasi" className={cn("p-2 rounded-full transition-colors relative", 
              (location.pathname === '/' && !isScrolled) ? "hidden md:flex text-white hover:bg-white/20" : 
              (isPlaceDetail) ? "hidden md:flex text-slate-600 hover:bg-slate-100 items-center justify-center p-0 w-10 h-10" : "hidden md:flex text-slate-600 hover:bg-slate-100"
            )} title="Notifikasi">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </NavLink>
          </div>
          
          <div className={cn("items-center pl-4 border-l gap-3", 
            (location.pathname === '/' && !isScrolled) ? "border-white/30" : "border-slate-200",
            isPlaceDetail ? "hidden" : "hidden md:flex"
          )}>
            <button 
              onClick={onOpenMobileMenu} 
              className={cn("p-2 rounded-full transition-colors", location.pathname === '/' && !isScrolled ? "text-white hover:bg-white/20" : "text-slate-600 hover:text-purwa-green hover:bg-slate-100")} 
              title="Menu Navigasi"
            >
              <Menu size={20} />
            </button>
          </div>

          {/* Menu Toggle (Mobile) */}
          <button 
            className={cn(
              "p-2 w-10 h-10 rounded-full transition-colors", 
              isPlaceDetail ? "hidden" : "flex md:hidden items-center justify-center",
              (location.pathname === '/' && !isScrolled) ? "text-white hover:bg-white/20" : "text-slate-600 hover:bg-slate-100"
            )}
            onClick={onOpenMobileMenu}
          >
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}

