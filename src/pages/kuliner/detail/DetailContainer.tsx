import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchKuliner } from '../../../data/api';
import DetailLayout from './DetailLayout';
import { cn, calculateCustomRating } from '../../../lib/utils';
import { Utensils, Sparkles, MapPin, MessageSquare, Info } from 'lucide-react';

import SectionHeroBento from './SectionHeroBento';
import BottomActionBar from '../../../components/DetailPages/shared/BottomActionBar';
import DetailTopNavUpdater from '../../../components/DetailPages/shared/DetailTopNavUpdater';
import MobileTabNav from '../../../components/DetailPages/shared/MobileTabNav';
import ReviewModal from '../../../components/DetailPages/shared/ReviewModal';
import CartViewModal, { CartItem } from '../../../components/DetailPages/shared/SectionKeranjangInline';

import SectionDeskripsi from './SectionDeskripsi';
import SectionDaftarMenu from './SectionDaftarMenu';
import SectionFasilitas from './SectionFasilitas';
import SectionLokasi from './SectionLokasi';
import SectionTestimoni from './SectionTestimoni';
import SectionInformasiPenting from './SectionInformasiPenting';
import SectionKontak from './SectionKontak';
import SectionVoucherKuliner from './SectionVoucherKuliner';

export default function DetailContainer() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [kulinerData, setKulinerData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 1024 ? 'menu' : 'tentang');
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && activeTab === 'tentang') {
        setActiveTab('menu');
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeTab]);

  useEffect(() => {
    // Scroll to top
    window.scrollTo(0, 0);
    
    setLoading(true);
    fetchKuliner().then((dataList) => {
      const found = dataList.find((item: any) => {
        if (!item.name && !item.title && !item.id) return false;
        let itemSlug = '';
        if (item.name || item.title) {
          itemSlug = (item.name || item.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
        }
        return itemSlug === slug || String(item.id) === String(slug);
      });
      setKulinerData(found || null);
      setLoading(false);
      // Wait for next tick to scroll to top to prevent jumping
      setTimeout(() => window.scrollTo(0, 0), 0);
    });
  }, [slug]);

  const handleAddToCart = (item: { id: string, name: string, price: number, originalPrice?: number, image?: string }) => {
    setCartItems(prev => {
      const existing = prev.find(p => p.id === item.id);
      if (existing) {
        return prev.map(p => p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: string, qty: number) => {
    setCartItems(prev => prev.map(p => p.id === id ? { ...p, quantity: qty } : p));
  };

  const handleRemove = (id: string) => {
    setCartItems(prev => prev.filter(p => p.id !== id));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin w-8 h-8 border-4 border-purwa-green border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!kulinerData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-500 font-medium">Tempat makan tidak ditemukan.</p>
      </div>
    );
  }

  const displayImage = kulinerData.image || kulinerData.gallery?.[0] || '';
  const priceInfo = kulinerData.price ? {
     label: 'Mulai',
     originalPrice: undefined,
     currentPrice: typeof kulinerData.price === 'number' ? `Rp ${kulinerData.price.toLocaleString('id-ID')}` : kulinerData.price
  } : null;

  const Content = (
    <div className="w-full h-full bg-transparent flex flex-col gap-6 md:gap-8">
       <SectionHeroBento kuliner={kulinerData} />
    </div>
  );

  const Sidebar = (
    <div className="w-full flex flex-col gap-6 md:gap-8">
       <SectionVoucherKuliner kuliner={kulinerData} />
       <SectionDeskripsi kuliner={kulinerData} hideTitle={true} />
    </div>
  );

  const TabsNav = (
    <div className="w-full lg:mb-4 px-0 mt-0 md:mt-8">
       <MobileTabNav 
         tabs={[
           {id: 'tentang', label: 'Tentang', icon: <Info className="w-4 h-4 md:w-5 md:h-5"/>, className: 'lg:hidden'},
           {id: 'menu', label: 'Menu', icon: <Utensils className="w-4 h-4 md:w-5 md:h-5"/>},
           {id: 'informasi', label: 'Informasi', icon: <Info className="w-4 h-4 md:w-5 md:h-5"/>},
           {id: 'fasilitas', label: 'Fasilitas', icon: <Sparkles className="w-4 h-4 md:w-5 md:h-5"/>}, 
           {id: 'kontak_lokasi', label: 'Kontak & Lokasi', icon: <MapPin className="w-4 h-4 md:w-5 md:h-5"/>}, 
           {id: 'testimoni', label: 'Testimoni', icon: <MessageSquare className="w-4 h-4 md:w-5 md:h-5"/>}
         ]}
         activeTab={activeTab}
         onChange={setActiveTab}
       />
    </div>
  );

  const BottomContent = (
    <div className="w-full relative">
      <div className={cn("w-full transition-opacity duration-300 md:px-0 lg:hidden", (activeTab === 'tentang') ? "block" : "hidden")}>
         <div className="pt-6 flex flex-col gap-8">
           <SectionVoucherKuliner kuliner={kulinerData} />
           <SectionDeskripsi kuliner={kulinerData} hideTitle={true} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", (activeTab === 'menu') ? "block" : "hidden")}>
         <div className="pt-6">
           <SectionDaftarMenu kuliner={kulinerData} onAddToCart={handleAddToCart} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'informasi' ? "block" : "hidden")}>
         <div className="pt-6">
           <SectionInformasiPenting kuliner={kulinerData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'fasilitas' ? "block" : "hidden")}>
         <div className="pt-6">
           <SectionFasilitas kuliner={kulinerData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'kontak_lokasi' ? "block" : "hidden")}>
         <div className="pt-6 flex flex-col gap-8">
           <SectionKontak kuliner={kulinerData} />
           <SectionLokasi kuliner={kulinerData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'testimoni' ? "block" : "hidden")}>
         <div className="pt-6">
           <SectionTestimoni kuliner={kulinerData}  onWriteReview={() => setIsReviewOpen(true)} />
         </div>
      </div>
    </div>
  );

  // Use the total from cart if items exist, otherwise show starting price
  const cartItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const currentPriceInfo = cartItemCount > 0 ? {
    label: 'Total Keranjang',
    originalPrice: undefined,
    currentPrice: `Rp ${cartTotal.toLocaleString('id-ID')}`
  } : priceInfo;

  const resolvedRating = calculateCustomRating(kulinerData);

  return (
    <>
      <DetailTopNavUpdater 
        title={kulinerData.title || kulinerData.name}
        category={kulinerData.category || 'Kuliner'}
        rating={resolvedRating}
        mapUrl={kulinerData.location || kulinerData.mapUrl || kulinerData.mapEmbedUrl}
        onReview={() => setIsReviewOpen(true)}
showCart={true}
        onCartClick={() => setIsCartOpen(true)}
        cartItemCount={cartItemCount}
        onShare={() => window.alert('Share click')}
      />
      <DetailLayout 
        header={null}
        content={Content}
        sidebar={Sidebar}
        tabs={TabsNav}
        bottomContent={BottomContent}
      />
      <BottomActionBar 
        itemId={kulinerData.id}
        image={displayImage}
        category={kulinerData.category || 'Kuliner'}
        title={kulinerData.title || kulinerData.name}
        priceInfo={currentPriceInfo}
        actionText={cartItemCount > 0 ? "Proses Pembayaran" : "Lihat Menu"}
        onActionClick={() => {
           if (cartItemCount > 0) {
             setIsCartOpen(true);
           } else {
             setActiveTab('menu');
             setTimeout(() => {
               const section = document.getElementById('section-daftarmenu');
               if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
             }, 100);
           }
        }}
        badgeCount={cartItemCount > 0 ? cartItemCount.toString() : undefined}
      />
      <ReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        itemName={kulinerData.title || kulinerData.name}
        itemImage={kulinerData.images?.[0] || kulinerData.image}
      />
      <CartViewModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemove}
        onCheckout={() => navigate('/profile/payments')}
      />
    </>
  );
}
