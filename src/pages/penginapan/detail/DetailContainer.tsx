import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchPenginapan } from '../../../data/api';
import DetailLayout from './DetailLayout';
import { cn, calculateCustomRating } from '../../../lib/utils';
import { Bed, Info, MapPin, MessageSquare } from 'lucide-react';

import SectionHeaderFoto from './SectionHeaderFoto';
import BottomActionBar from '../../../components/DetailPages/shared/BottomActionBar';
import DetailTopNavUpdater from '../../../components/DetailPages/shared/DetailTopNavUpdater';
import MobileTabNav from '../../../components/DetailPages/shared/MobileTabNav';
import ReviewModal from '../../../components/DetailPages/shared/ReviewModal';

import SectionPromoBanner from './SectionPromoBanner';
import SectionInfoFasilitas from './SectionInfoFasilitas';
import SectionDaftarKamar from './SectionDaftarKamar';
import SectionAturanInap from './SectionAturanInap';
import SectionLokasiPeta from './SectionLokasiPeta';
import SectionUlasanReview from './SectionUlasanReview';
import SectionDeskripsi from './SectionDeskripsi';
import SectionKontak from './SectionKontak';
import SectionVoucherPenginapan from './SectionVoucherPenginapan';

export default function DetailContainer() {
  const { slug } = useParams<{ slug: string }>();
  const [penginapanData, setPenginapanData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 1024 ? 'kamar_pilihan' : 'informasi');
  const [isReviewOpen, setIsReviewOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      // noop
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeTab]);

  useEffect(() => {
    // Scroll to top
    window.scrollTo(0, 0);
    
    setLoading(true);
    fetchPenginapan().then((dataList) => {
      const found = dataList.find((item: any) => {
        if (!item.name && !item.title && !item.id) return false;
        let itemSlug = '';
        if (item.name || item.title) {
          itemSlug = (item.name || item.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
        }
        return itemSlug === slug || String(item.id) === String(slug);
      });
      setPenginapanData(found || null);
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin w-8 h-8 border-4 border-purwa-green border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!penginapanData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-500 font-medium">Data penginapan tidak ditemukan.</p>
      </div>
    );
  }

  const Content = (
    <div className="w-full h-full bg-transparent flex flex-col gap-6 md:gap-8">
       <SectionHeaderFoto penginapan={penginapanData} />
    </div>
  );

  const Sidebar = (
    <div className="w-full flex flex-col gap-6 md:gap-8">
       <SectionVoucherPenginapan penginapan={penginapanData} />
       <SectionDeskripsi penginapan={penginapanData} hideTitle={true} hideCard={true} />
    </div>
  );

  const TabsNav = (
    <div className="w-full lg:mb-4 px-0 mt-0 md:mt-8">
       <MobileTabNav 
         tabs={[
           {id: 'kamar_pilihan', label: 'Kamar Pilihan', icon: <Bed className="w-4 h-4 md:w-5 md:h-5"/>},
           {id: 'informasi', label: 'Informasi', icon: <Info className="w-4 h-4 md:w-5 md:h-5"/>}, 
           {id: 'kontak_lokasi', label: 'Kontak & Lokasi', icon: <MapPin className="w-4 h-4 md:w-5 md:h-5"/>}, 
           {id: 'testimoni', label: 'Testimoni', icon: <MessageSquare className="w-4 h-4 md:w-5 md:h-5"/>}
         ]}
         activeTab={activeTab === 'semua' ? 'kamar_pilihan' : activeTab}
         onChange={setActiveTab}
       />
    </div>
  );

  const BottomContent = (
    <div className="w-full relative">
      <div className={cn("w-full transition-opacity duration-300 md:px-0", (activeTab === 'kamar_pilihan' || activeTab === 'semua') ? "block" : "hidden")}>
         <div className="pt-6 flex flex-col gap-8">
           <div className="lg:hidden">
             <SectionPromoBanner penginapan={penginapanData} />
           </div>
           <SectionDaftarKamar penginapan={penginapanData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'informasi' ? "block" : "hidden")}>
         <div className="pt-6 flex flex-col gap-8">
           <div className="flex lg:hidden flex-col gap-8">
             <SectionVoucherPenginapan penginapan={penginapanData} />
             <SectionDeskripsi penginapan={penginapanData} hideTitle={true} />
           </div>
           <SectionInfoFasilitas penginapan={penginapanData} hideTitle={true} />
           <SectionAturanInap penginapan={penginapanData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'kontak_lokasi' ? "block" : "hidden")}>
         <div className="pt-6 flex flex-col gap-8">
           <SectionKontak penginapan={penginapanData} />
           <SectionLokasiPeta penginapan={penginapanData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 md:px-0", activeTab === 'testimoni' ? "block" : "hidden")}>
         <div className="pt-6">
           <SectionUlasanReview penginapan={penginapanData}  onWriteReview={() => setIsReviewOpen(true)} />
         </div>
      </div>
    </div>
  );

  const displayImage = penginapanData.image || penginapanData.gallery?.[0] || '';
  const priceInfo = penginapanData.price ? {
     label: 'Mulai',
     originalPrice: undefined,
     currentPrice: typeof penginapanData.price === 'number' ? `Rp ${penginapanData.price.toLocaleString('id-ID')} / Malam` : penginapanData.price
  } : null;

  return (
    <>
      <DetailTopNavUpdater 
        title={penginapanData.title || penginapanData.name}
        category={penginapanData.category || 'Penginapan'}
        rating={calculateCustomRating(penginapanData)}
        mapUrl={penginapanData.location || penginapanData.mapUrl || penginapanData.mapEmbedUrl}
        onReview={() => setIsReviewOpen(true)}
onShare={() => console.log('Share clicked')}
      />
      <DetailLayout 
        header={null}
        content={Content}
        sidebar={Sidebar}
        tabs={TabsNav}
        bottomContent={BottomContent}
      />
      <BottomActionBar 
        itemId={penginapanData.id}
        image={displayImage}
        category={penginapanData.category || 'Penginapan'}
        title={penginapanData.title || penginapanData.name}
        priceInfo={priceInfo}
        actionText="Pesan Sekarang"
        onActionClick={() => {
           setActiveTab('kamar_pilihan');
           setTimeout(() => {
             window.scrollTo({ top: 500, behavior: 'smooth' });
           }, 100);
        }}
      />
      <ReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        itemName={penginapanData.title || penginapanData.name}
        itemImage={penginapanData.images?.[0] || penginapanData.image}
      />
    </>
  );
}
