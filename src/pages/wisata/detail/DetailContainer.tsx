import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchWisata } from '../../../data/api';
import DetailLayout from './DetailLayout';
import { cn, calculateCustomRating } from '../../../lib/utils';
import { Info, Sparkles, MapPin, MessageSquare } from 'lucide-react';

import SectionHeroBento from './SectionHeroBento';
import BottomActionBar from '../../../components/DetailPages/shared/BottomActionBar';
import DetailTopNavUpdater from '../../../components/DetailPages/shared/DetailTopNavUpdater';
import MobileTabNav from '../../../components/DetailPages/shared/MobileTabNav';

import SectionDeskripsi from './SectionDeskripsi';
import SectionInfoPenting from './SectionInfoPenting';
import SectionFasilitas from './SectionFasilitas';
import SectionLokasi from './SectionLokasi';
import SectionTestimoni from './SectionTestimoni';
import SectionDayaTarik from './SectionDayaTarik';
import SectionKontak from './SectionKontak';
import SectionVoucherWisata from './SectionVoucherWisata';
import ReviewModal from '../../../components/DetailPages/shared/ReviewModal';

export default function DetailContainer() {
  const { slug } = useParams<{ slug: string }>();
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [wisataData, setWisataData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 1024 ? 'informasi' : 'tentang');

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && activeTab === 'tentang') {
        setActiveTab('informasi');
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeTab]);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    setLoading(true);
    fetchWisata().then((dataList) => {
      const found = dataList.find((item: any) => {
        if (!item.name && !item.title && !item.id) return false;
        let itemSlug = '';
        if (item.name || item.title) {
          itemSlug = (item.name || item.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
        }
        return itemSlug === slug || String(item.id) === String(slug);
      });
      setWisataData(found || null);
      setLoading(false);
    });
  }, [slug]);

  // If user is on desktop and tab is 'tentang', it might be hidden visually but active. We can leave it as is or handle it. It's fine if it's the active state since we just won't render its content on Desktop or we render it but the desktop layout won't show it? Wait, BottomContent is rendered on Desktop too.

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin w-8 h-8 border-4 border-purwa-green border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!wisataData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-500 font-medium">Destinasi wisata tidak ditemukan.</p>
      </div>
    );
  }

  // Compile required properties
  const displayImage = wisataData.image || wisataData.gallery?.[0] || '';
  const priceInfo = wisataData.price ? {
     label: 'Mulai',
     originalPrice: undefined,
     currentPrice: typeof wisataData.price === 'number' ? `Rp ${wisataData.price.toLocaleString('id-ID')}` : wisataData.price
  } : null;

  const Content = (
    <div className="w-full h-full bg-transparent flex flex-col gap-6 md:gap-8">
       <SectionHeroBento wisata={wisataData} />
    </div>
  );

  const Sidebar = (
    <div className="w-full flex flex-col gap-6 md:gap-8">
       <SectionVoucherWisata wisata={wisataData} />
       <SectionDeskripsi wisata={wisataData} hideTitle={true} />
    </div>
  );

  const TabsNav = (
    <div className="w-full lg:mb-4 px-0 mt-0 md:mt-8">
       <MobileTabNav 
         tabs={[
           {id: 'tentang', label: 'Tentang', icon: <Info className="w-4 h-4 md:w-5 md:h-5"/>, className: 'lg:hidden'}, 
           {id: 'informasi', label: 'Informasi', icon: <Info className="w-4 h-4 md:w-5 md:h-5"/>}, 
           {id: 'fasilitas', label: 'Fasilitas', icon: <Sparkles className="w-4 h-4 md:w-5 md:h-5"/>}, 
           {id: 'kontak-lokasi', label: 'Kontak & Lokasi', icon: <MapPin className="w-4 h-4 md:w-5 md:h-5"/>}, 
           {id: 'testimoni', label: 'Testimoni', icon: <MessageSquare className="w-4 h-4 md:w-5 md:h-5"/>}
         ]}
         activeTab={activeTab}
         onChange={setActiveTab}
       />
    </div>
  );

  const BottomContent = (
    <div className="w-full relative">
      <div className={cn("w-full transition-opacity duration-300 md:px-0 lg:hidden", (activeTab === 'tentang' || activeTab === 'semua' || activeTab === 'deskripsi') ? "block" : "hidden")}>
         <div className="pt-6 flex flex-col gap-8">
           <SectionVoucherWisata wisata={wisataData} />
           <SectionDeskripsi wisata={wisataData} hideTitle={true} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", (activeTab === 'informasi') ? "block" : "hidden")}>
         <div className="pt-6 flex flex-col gap-8">
           <SectionDayaTarik wisata={wisataData} />
           <SectionInfoPenting wisata={wisataData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'fasilitas' ? "block" : "hidden")}>
         <div className="pt-6">
           <SectionFasilitas wisata={wisataData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'kontak-lokasi' ? "block" : "hidden")}>
         <div className="pt-6 flex flex-col gap-8">
           <SectionLokasi wisata={wisataData} />
           <SectionKontak wisata={wisataData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'testimoni' ? "block" : "hidden")}>
         <div className="pt-6">
           <SectionTestimoni wisata={wisataData}  onWriteReview={() => setIsReviewOpen(true)} />
         </div>
      </div>
    </div>
  );

  return (
    <>
      <DetailTopNavUpdater 
        title={wisataData.title || wisataData.name}
        category={wisataData.category || 'Wisata Alam'}
        rating={calculateCustomRating(wisataData)}
        mapUrl={wisataData.location || wisataData.mapUrl || wisataData.mapEmbedUrl}
        
        onShare={() => window.alert('Share click')}
        onReview={() => setIsReviewOpen(true)}
      />
      <DetailLayout 
        content={Content}
        sidebar={Sidebar}
        tabs={TabsNav}
        bottomContent={BottomContent}
      />
      <BottomActionBar 
        itemId={wisataData.id}
        image={displayImage}
        category={wisataData.category || 'Wisata'}
        title={wisataData.title || wisataData.name}
        priceInfo={priceInfo}
        actionText="Pesan Tiket"
      />
          <ReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        itemName={wisataData?.title || wisataData?.name}
        itemImage={wisataData?.images?.[0] || wisataData?.image}
      />
    </>
  );
}
