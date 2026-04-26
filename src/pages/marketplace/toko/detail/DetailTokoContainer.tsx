import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import DetailTokoLayout from './DetailTokoLayout';
import { cn, calculateCustomRating } from '../../../../lib/utils';
import { ShoppingBag, Image as ImageIcon, Globe, CreditCard, MapPin, Info } from 'lucide-react';
import SectionInfoToko from './SectionInfoToko';
import SectionEtalaseProduk from './SectionEtalaseProduk';
import SectionGaleriToko from './SectionGaleriToko';
import SectionUlasanToko from './SectionUlasanToko';
import SectionDeskripsi from './SectionDeskripsi';
import SectionJamBuka from './SectionJamBuka';
import SectionPembayaran from './SectionPembayaran';
import SectionTokoOnline from './SectionTokoOnline';
import SectionPengikut from './SectionPengikut';
import SectionKontak from './SectionKontak';

import SectionHeaderToko from './SectionHeaderToko';
import DetailTopNavUpdater from '../../../../components/DetailPages/shared/DetailTopNavUpdater';
import MobileTabNav from '../../../../components/DetailPages/shared/MobileTabNav';

import { fetchToko, fetchProduk } from '../../../../data/api';
import ReviewModal from '../../../../components/DetailPages/shared/ReviewModal';

export default function DetailTokoContainer() {
  const { slug, username } = useParams<{ slug?: string, username?: string }>();
  const identifier = username || slug;
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [tokoData, setTokoData] = useState<any>(null);
  const [produkMilikToko, setProdukMilikToko] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('etalase');

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);

    const loadData = async () => {
      try {
        let tokoItem = null;
        if (typeof fetchToko === 'function') {
           const list = await fetchToko();
           tokoItem = list?.find((t: any) => {
             if (!t.name && !t.title && !t.id && !t.nama) return false;
             let itemSlug = t.slug || t.username;
             if (!itemSlug && (t.name || t.title || t.nama)) {
               itemSlug = (t.name || t.title || t.nama).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
             }
             return itemSlug === identifier || String(t.id) === String(identifier);
           });
        }
        
        let relatedProducts = [];
        if (typeof fetchProduk === 'function') {
           const allProducts = await fetchProduk();
           relatedProducts = allProducts?.filter((p: any) => 
               (tokoItem && String(p.toko_id) === String(tokoItem.id)) ||
               (tokoItem && String(p.id_toko) === String(tokoItem.id)) ||
               (tokoItem && String(p.tokoId) === String(tokoItem.id)) ||
               p.tokoSlug === identifier || 
               p.tokoUsername === identifier
           ).map((p: any) => ({
               ...p,
               tokoUsername: tokoItem?.username,
               tokoSlug: tokoItem?.slug,
               tokoName: tokoItem?.name
           })) || [];
        }

        if (tokoItem && relatedProducts.length > 0) {
            let totalRating = 0;
            let ratingCount = 0;
            let reviewCount = 0;
            relatedProducts.forEach((p: any) => {
                if (p.rating) {
                    totalRating += parseFloat(p.rating);
                    ratingCount++;
                }
                if (p.reviews || p.jumlah_ulasan) {
                    reviewCount += parseInt(p.reviews || p.jumlah_ulasan, 10);
                }
            });
            if (ratingCount > 0) {
                tokoItem.rating = (totalRating / ratingCount).toFixed(1);
            }
            if (reviewCount > 0) {
                tokoItem.reviews = reviewCount;
                tokoItem.jumlah_ulasan = reviewCount;
            }
        }

        setTokoData(tokoItem || null);
        setProdukMilikToko(relatedProducts);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [identifier]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin w-8 h-8 border-4 border-amber-800 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!tokoData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-500 font-medium">Toko tidak ditemukan.</p>
      </div>
    );
  }

  const Header = (
    <div className="w-full">
       <SectionHeaderToko toko={tokoData} />
    </div>
  );

  const FullWidthContent = (
    <div className="w-full">
      <SectionDeskripsi toko={tokoData} />
    </div>
  );

  const Content = (
    <div className="hidden">
    </div>
  );

  const Sidebar = null;

  const TabsNav = (
    <div className="w-full lg:mb-4 px-0 mt-4 md:mt-10 lg:mt-8">
       <MobileTabNav 
         tabs={[
           {id: 'etalase', label: 'Daftar Produk', icon: <ShoppingBag className="w-4 h-4 md:w-5 md:h-5"/>},
           {id: 'tentang', label: 'Tentang', icon: <Info className="w-4 h-4 md:w-5 md:h-5"/>, className: "md:hidden" },
           {id: 'galeri', label: 'Galeri Toko', icon: <ImageIcon className="w-4 h-4 md:w-5 md:h-5"/>}, 
           {id: 'toko_online', label: 'Toko Online', icon: <Globe className="w-4 h-4 md:w-5 md:h-5"/>}, 
           {id: 'pembayaran', label: 'Pembayaran & Pengiriman', icon: <CreditCard className="w-4 h-4 md:w-5 md:h-5"/>},
           {id: 'kontak_lokasi', label: 'Kontak & Lokasi', icon: <MapPin className="w-4 h-4 md:w-5 md:h-5"/>}
         ]}
         activeTab={activeTab === 'semua' ? 'etalase' : activeTab}
         onChange={setActiveTab}
       />
    </div>
  );

  const BottomContent = (
    <div className="w-full relative mt-4 md:mt-6">
      <div className={cn("w-full transition-opacity duration-300 md:hidden", activeTab === 'tentang' ? "block" : "hidden")}>
         <div className="pt-2 sm:pt-4 flex flex-col gap-6">
           <SectionDeskripsi toko={tokoData} />
           <SectionJamBuka toko={tokoData} hideTitle={false} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'etalase' ? "block" : "hidden")}>
         <div className="pt-2 sm:pt-4 flex flex-col gap-8">
           <SectionEtalaseProduk produkList={produkMilikToko} toko={tokoData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'galeri' ? "block" : "hidden")}>
         <div className="pt-2 sm:pt-4">
           <SectionGaleriToko toko={tokoData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'toko_online' ? "block" : "hidden")}>
         <div className="pt-2 sm:pt-4 flex flex-col gap-8">
           <SectionTokoOnline toko={tokoData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'pembayaran' ? "block" : "hidden")}>
         <div className="pt-2 sm:pt-4">
           <SectionPembayaran toko={tokoData} produkList={produkMilikToko} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'kontak_lokasi' ? "block" : "hidden")}>
         <div className="pt-2 sm:pt-4 flex flex-col gap-8 md:gap-12">
           <SectionKontak toko={tokoData} />
           <SectionInfoToko toko={tokoData} />
           <SectionUlasanToko toko={tokoData}  onWriteReview={() => setIsReviewOpen(true)} />
         </div>
      </div>
    </div>
  );

  const getFollowerCount = (toko: any) => {
    const followers = toko.pengikut || toko.followers;
    if (Array.isArray(followers)) {
      return followers.length;
    }
    if (typeof followers === 'number') {
      return followers;
    }
    if (typeof followers === 'string') {
      try {
        const parsed = JSON.parse(followers);
        if (Array.isArray(parsed)) return parsed.length;
      } catch (e) {}
      const num = parseInt(followers, 10);
      return isNaN(num) ? 0 : num;
    }
    return 0;
  };

  return (
    <>
      <DetailTopNavUpdater 
        title={tokoData.nama || tokoData.title || tokoData.name}
        category={tokoData.kategori || tokoData.category || 'Toko'}
        rating={calculateCustomRating(tokoData)}
        mapUrl={tokoData.lokasi || tokoData.location || tokoData.mapUrl || tokoData.mapEmbedUrl}
        followerCount={getFollowerCount(tokoData)}
        hideIconsOnMobile={true}
        onShare={() => window.alert('Share click')}
        onReview={() => setIsReviewOpen(true)}
      />
      <DetailTokoLayout 
        header={Header}
        fullWidthContent={FullWidthContent}
        content={Content}
        sidebar={Sidebar}
        tabs={TabsNav}
        bottomContent={BottomContent}
        footerContent={null}
      />
          <ReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        itemName={tokoData?.title || tokoData?.name}
        itemImage={tokoData?.images?.[0] || tokoData?.image}
      />
    </>
  );
}

