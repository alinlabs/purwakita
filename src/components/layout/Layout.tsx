import { Outlet, useLocation, Link } from 'react-router-dom';
import { Home, Compass, Store, Users, User, Sparkles, BedDouble, MessageCircle, Settings, Map, Utensils, Coffee, MessageSquare, Briefcase, Calendar, ShoppingBag, Landmark, Info } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NavigasiAtas } from '../navigation/NavigasiAtas';
import { NavigasiBawah } from '../navigation/NavigasiBawah';
import { Sidebar } from '../navigation/Sidebar';
import { SidebarProfil } from '../navigation/SidebarProfil';
import { TombolAiMengapung } from '../ui/TombolAiMengapung';
import { Footer } from './Footer';
import { cn } from '../../lib/utils';
import { useAi } from '../../contexts/AiContext';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileSidebarOpen, setIsProfileSidebarOpen] = useState(false);
  const location = useLocation();
  const pathParts = location.pathname.split('/').filter(Boolean);
  const rootPath = pathParts[0] || '';
  const standardRoutes = [
    'wisata', 'kuliner', 'penginapan', 'acara', 'budaya', 'gayahidup', 
    'purwakarta', 'ai', 'marketplace', 'forum', 'profile', 
    'wishlist', 'notifikasi', 'settings', 'about', 'help', 'privacy', 
    'login', 'register'
  ];

  const isPlaceDetail = 
    (['wisata', 'kuliner', 'penginapan', 'acara', 'budaya', 'gayahidup'].includes(rootPath) && pathParts.length > 1) || 
    (rootPath === 'marketplace' && pathParts.length > 1) ||
    (!standardRoutes.includes(rootPath) && pathParts.length > 0);

  const isExplorePage = location.pathname === '/wisata' || location.pathname === '/kuliner' || location.pathname === '/gayahidup';
  const isProfileSubPage = location.pathname.startsWith('/profile/');
  const isUtilityPage = ['/settings', '/about', '/help', '/privacy', '/purwakarta'].includes(location.pathname);
  const { isLiveMode } = useAi();

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  // Lock body scroll when mobile menus are open
  useEffect(() => {
    if (isMobileMenuOpen || isProfileSidebarOpen) {
      document.documentElement.classList.add('no-scroll');
    } else {
      document.documentElement.classList.remove('no-scroll');
    }
    return () => { 
      document.documentElement.classList.remove('no-scroll');
    };
  }, [isMobileMenuOpen, isProfileSidebarOpen]);

  const navItems = [
    { to: '/', icon: Home, label: 'Beranda' },
    { 
      to: '/wisata', 
      icon: Compass, 
      label: 'Eksplorasi',
      dropdown: [
        { to: '/wisata', label: 'Wisata', icon: Map },
        { to: '/kuliner', label: 'Kuliner', icon: Utensils },
        { to: '/penginapan', label: 'Penginapan', icon: BedDouble },
        { to: '/gayahidup', label: 'Lifestyle', icon: Coffee }
      ]
    },
    { to: '/marketplace', icon: Store, label: 'Pasar Digital' },
    { 
      to: '/forum', 
      icon: Users, 
      label: 'Forum Kita',
      dropdown: [
        { to: '/forum?filter=Diskusi', label: 'Diskusi', icon: MessageSquare },
        { to: '/forum?filter=Lowongan', label: 'Lowongan', icon: Briefcase },
        { to: '/forum?filter=Acara', label: 'Acara', icon: Calendar },
        { to: '/forum?filter=Jual Beli', label: 'Jual Beli', icon: ShoppingBag }
      ]
    },
    { 
      to: '#', 
      icon: Sparkles, 
      label: 'Seputar Purwakarta',
      dropdown: [
        { to: '/acara', label: 'Acara', icon: Calendar },
        { to: '/budaya', label: 'Budaya', icon: Landmark },
        { to: '/purwakarta', label: 'Tentang Purwakarta', icon: Info }
      ]
    }
  ];

  const mobileNavItems = [
    { to: '/', icon: Home, label: 'Beranda' },
    { to: '/wisata', icon: Compass, label: 'Eksplorasi' },
    { to: '/ai', icon: Sparkles, label: 'Tanya Nara' },
    { to: '/forum', icon: Users, label: 'Forum' },
    { to: '/profile', icon: User, label: 'Akun' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col w-full transition-colors duration-500">
      <NavigasiAtas 
        navItems={navItems} 
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)} 
        onOpenProfileSidebar={() => setIsProfileSidebarOpen(true)}
      />

      <Sidebar 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
        navItems={navItems} 
      />

      <SidebarProfil 
        isOpen={isProfileSidebarOpen}
        onClose={() => setIsProfileSidebarOpen(false)}
      />

      {/* Main Content Area with Page Transitions */}
      <AnimatePresence mode="wait">
        <motion.main 
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className={cn(
            "flex-1 flex flex-col w-full", 
            location.pathname !== '/' && "md:pb-8",
            (!isPlaceDetail && location.pathname !== '/' && location.pathname !== '/purwakarta') && "max-w-7xl mx-auto",
            (!isPlaceDetail && !isProfileSubPage && location.pathname !== '/') && "pt-16 md:pt-20",
            isProfileSubPage && "pt-0 md:pt-20",
            (location.pathname !== '/ai' && location.pathname !== '/') ? "pb-20" : "pb-0"
          )}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      {!isPlaceDetail && !isProfileSubPage && location.pathname !== '/ai' && <Footer />}

      <TombolAiMengapung />

      {!isPlaceDetail && !isProfileSubPage && location.pathname !== '/ai' && !isUtilityPage && <NavigasiBawah navItems={mobileNavItems} />}
    </div>
  );
}
