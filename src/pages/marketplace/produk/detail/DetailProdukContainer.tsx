import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DetailProdukLayout from './DetailProdukLayout';
import { cn, calculateCustomRating } from '../../../../lib/utils';
import { Info, List, ShieldCheck, Truck, MessageSquare, CreditCard } from 'lucide-react';

import SectionVarianProduk from './SectionVarianProduk';
import SectionProfilPenjual from './SectionProfilPenjual';
import SectionDeskripsiBarang from './SectionDeskripsiBarang';
import SectionSpesifikasiProduk from './SectionSpesifikasiProduk';
import SectionLayananPengiriman from './SectionLayananPengiriman';
import SectionPembayaran from '../../toko/detail/SectionPembayaran';
import SectionVoucherProduk from './SectionVoucherProduk';
import SectionTestimoniProduk from './SectionTestimoniProduk';
import SectionGaransiProduk from './SectionGaransiProduk';

import SectionGaleriProduk from './SectionGaleriProduk';
import BottomActionBar from '../../../../components/DetailPages/shared/BottomActionBar';
import DetailTopNavUpdater from '../../../../components/DetailPages/shared/DetailTopNavUpdater';
import MobileTabNav from '../../../../components/DetailPages/shared/MobileTabNav';
import ReviewModal from '../../../../components/DetailPages/shared/ReviewModal';
import SectionKeranjangInline, { CartItem } from '../../../../components/DetailPages/shared/SectionKeranjangInline';

import { fetchProduk, fetchToko } from '../../../../data/api';

export default function DetailProdukContainer() {
  const { produkSlug, slug } = useParams<{ produkSlug?: string, slug?: string }>();
  const activeSlug = produkSlug || slug;
  const navigate = useNavigate();
  const [produkData, setProdukData] = useState<any>(null);
  const [tokoData, setTokoData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('deskripsi');
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedVariantImageIdx, setSelectedVariantImageIdx] = useState<number>(-1);
  const [variantImages, setVariantImages] = useState<string[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);

    const loadData = async () => {
      try {
        let matchedProduk = null;
        if (typeof fetchProduk === 'function') {
           const produkList = await fetchProduk();
           matchedProduk = produkList?.find((p: any) => {
             if (!p.name && !p.title && !p.id) return false;
             let itemSlug = p.slug;
             if (!itemSlug && (p.name || p.title)) {
               itemSlug = (p.name || p.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
             }
             return itemSlug === activeSlug || String(p.id) === String(activeSlug);
           });
        }
        
        if (matchedProduk) {
           let parsedVariants = [];
           const v = matchedProduk.varian || matchedProduk.variants;
           if (typeof v === 'string') {
              try { parsedVariants = JSON.parse(v); } catch(e) {}
           } else if (Array.isArray(v)) {
              parsedVariants = v;
           }
           
           if (Array.isArray(parsedVariants)) {
               const vImages = parsedVariants.map(v => v.image || v.gambar).filter(Boolean);
               setVariantImages(vImages);
           }
        }
        
        setProdukData(matchedProduk || null);

        if (matchedProduk && typeof fetchToko === 'function') {
           const tokoId = matchedProduk.toko_id || matchedProduk.id_toko || matchedProduk.tokoId || matchedProduk.authorId;
           if (tokoId) {
             const tokoList = await fetchToko();
             const matchedToko = tokoList?.find((t: any) => String(t.id) === String(tokoId));
             setTokoData(matchedToko || null);
           }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [activeSlug]);

  const handleAddToCart = (item: { id: string, name: string, price: number, variant: string, quantity: number }) => {
    setCartItems(prev => {
      const existing = prev.find(p => p.id === item.id);
      if (existing) {
        return prev.map(p => p.id === item.id ? { ...p, quantity: p.quantity + item.quantity } : p);
      }
      return [...prev, item];
    });
    // Scroll to cart section
    setTimeout(() => {
      const section = document.getElementById('section-keranjang');
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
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
        <div className="animate-spin w-8 h-8 border-4 border-amber-800 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!produkData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-500 font-medium">Produk tidak ditemukan.</p>
      </div>
    );
  }

  const displayImage = produkData.image || produkData.gallery?.[0] || '';
  const priceInfo = produkData.price ? {
     originalPrice: produkData.originalPrice ? (typeof produkData.originalPrice === 'number' ? `Rp ${produkData.originalPrice.toLocaleString('id-ID')}` : produkData.originalPrice) : undefined,
     currentPrice: typeof produkData.price === 'number' ? `Rp ${produkData.price.toLocaleString('id-ID')}` : produkData.price
  } : null;

  const handleVariantChange = (idx: number) => {
     let parsedVariants: any[] = [];
     const v = produkData.varian || produkData.variants;
     if (typeof v === 'string') {
        try { parsedVariants = JSON.parse(v); } catch(e) {}
     } else if (Array.isArray(v)) {
        parsedVariants = v;
     }
     
     if (idx >= 0 && idx < parsedVariants.length) {
        const variantImg = parsedVariants[idx].image || parsedVariants[idx].gambar;
        if (variantImg) {
           // We need to find the index of this image in the combined array
           let productImages = [];
           if (produkData.gallery && produkData.gallery.length > 0) {
             productImages = produkData.gallery;
           } else if (produkData.images && produkData.images.length > 0) {
             productImages = produkData.images;
           } else {
             productImages = [produkData.image || produkData.poster || produkData.banner || ''];
           }
           
           const allImages = [...productImages, ...variantImages.filter((img: string) => img && !productImages.includes(img))];
           const foundIdx = allImages.findIndex(img => img === variantImg);
           if (foundIdx !== -1) {
              setSelectedVariantImageIdx(foundIdx);
           }
        }
     }
  };

  const Content = (
    <div className="w-full h-full bg-transparent">
       <SectionGaleriProduk produk={produkData} externalImages={variantImages} externalActiveIdx={selectedVariantImageIdx} />
    </div>
  );

  const BottomContent = (
    <div className="w-full relative">
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'deskripsi' ? "block" : "hidden")}>
         <div className="pt-6 flex flex-col gap-8">
           <div className="block lg:hidden flex flex-col gap-8">
             <SectionVoucherProduk produk={produkData} />
             <SectionVarianProduk produk={produkData} onAddToCart={handleAddToCart} onVariantChange={handleVariantChange} />
           </div>
           <SectionDeskripsiBarang produk={produkData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'spesifikasi' ? "block" : "hidden")}>
         <div className="pt-6">
           <SectionSpesifikasiProduk produk={produkData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'garansi' ? "block" : "hidden")}>
         <div className="pt-6">
           <SectionGaransiProduk produk={produkData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'pengiriman' ? "block" : "hidden")}>
         <div className="pt-6">
           <SectionLayananPengiriman produk={produkData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'pembayaran' ? "block" : "hidden")}>
         <div className="pt-6">
           <SectionPembayaran toko={tokoData || {
             name: produkData.tokoName || 'Toko', 
             location: produkData.location || 'Purwakarta',
             id: produkData.tokoId,
             metode_pembayaran: produkData.toko?.metode_pembayaran
           }} hideTitle={false} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'ulasan' ? "block" : "hidden")}>
         <div className="pt-6">
           <SectionTestimoniProduk produk={produkData}  onWriteReview={() => setIsReviewOpen(true)} />
         </div>
      </div>
      <div className="w-full pt-10 mt-6 border-t border-slate-200">
         <SectionProfilPenjual toko={tokoData || { 
           name: produkData.tokoName || 'Toko', 
           location: produkData.location || 'Purwakarta',
           id: produkData.tokoId
         }} />
      </div>
    </div>
  );

  const TabsNav = (
    <div className="w-full lg:mb-4 px-0">
       <MobileTabNav 
         tabs={[
           {id: 'deskripsi', label: 'Deskripsi', icon: <Info className="w-4 h-4 md:w-5 md:h-5"/>}, 
           {id: 'spesifikasi', label: 'Spesifikasi', icon: <List className="w-4 h-4 md:w-5 md:h-5"/>},
           {id: 'garansi', label: 'Garansi', icon: <ShieldCheck className="w-4 h-4 md:w-5 md:h-5"/>},
           {id: 'pengiriman', label: 'Pengiriman', icon: <Truck className="w-4 h-4 md:w-5 md:h-5"/>},
           {id: 'pembayaran', label: 'Pembayaran', icon: <CreditCard className="w-4 h-4 md:w-5 md:h-5"/>},
           {id: 'ulasan', label: 'Ulasan', icon: <MessageSquare className="w-4 h-4 md:w-5 md:h-5"/>}
         ]}
         activeTab={activeTab === 'varian' ? 'deskripsi' : activeTab}
         onChange={setActiveTab}
       />
    </div>
  );

  const Sidebar = (
    <div className="w-full px-5 md:px-0 flex flex-col gap-6 md:gap-8">
       <SectionVoucherProduk produk={produkData} />
       {/* Always render Varian/Quantity selector card in the sidebar */}
       <SectionVarianProduk produk={produkData} onAddToCart={handleAddToCart} onVariantChange={handleVariantChange} />
    </div>
  );

  const FooterContent = null;

  const HeaderPlacement = null;

  const cartItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const currentPriceInfo = cartItemCount > 0 ? {
    label: 'Total Keranjang',
    originalPrice: undefined,
    currentPrice: `Rp ${cartTotal.toLocaleString('id-ID')}`
  } : priceInfo;

  return (
    <>
      <DetailTopNavUpdater 
        title={produkData.title || produkData.name}
        category={produkData.category || 'Produk'}
        rating={calculateCustomRating(produkData)}
        mapUrl={produkData.location || produkData.mapUrl || produkData.mapEmbedUrl}
        onReview={() => setIsReviewOpen(true)}
showCart={true}
        onCartClick={() => setIsCartOpen(true)}
        cartItemCount={cartItemCount}
        onShare={() => window.alert('Share click')}
      />
      <DetailProdukLayout 
        header={HeaderPlacement}
        content={Content}
        tabs={TabsNav}
        bottomContent={BottomContent}
        sidebar={Sidebar}
        footerContent={FooterContent}
        activeTab={activeTab}
      />
      <BottomActionBar 
        itemId={produkData.id}
        image={displayImage}
        category={produkData.category || 'Produk'}
        title={produkData.title || produkData.name}
        priceInfo={currentPriceInfo}
        actionText={cartItemCount > 0 ? "Proses Pembayaran" : "Beli"}
        onActionClick={() => {
           if (cartItemCount > 0) {
             setIsCartOpen(true);
           } else {
             // Scroll to variant section which is now at the top
             setTimeout(() => {
               window.scrollTo({ top: 300, behavior: 'smooth' });
             }, 100);
           }
        }}
        badgeCount={cartItemCount > 0 ? cartItemCount.toString() : undefined}
      />
      <ReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        itemName={produkData.title || produkData.name}
        itemImage={produkData.images?.[0] || produkData.image}
      />
      <SectionKeranjangInline 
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
