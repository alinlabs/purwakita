import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchBudaya } from '../../../data/api';
import DetailLayout from './DetailLayout';
import { BookOpen, Lightbulb, Camera, MapPin } from 'lucide-react';

import DetailTopNavUpdater from '../../../components/DetailPages/shared/DetailTopNavUpdater';
import MobileTabNav from '../../../components/DetailPages/shared/MobileTabNav';

import SectionHeroBudaya from './SectionHeroBudaya';
import SectionSejarahDeskripsi from './SectionSejarahDeskripsi';
import SectionUnsurBudaya from './SectionUnsurBudaya';
import SectionInfoAdat from './SectionInfoAdat';
import SectionLokasi from './SectionLokasi';
import SectionTokohTerkait from './SectionTokohTerkait';
import SectionKegiatan from './SectionKegiatan';
import { cn, calculateCustomRating } from '../../../lib/utils';
import BoxTestimoni from '../../../components/DetailPages/shared/BoxTestimoni';

import SectionGaleri from './SectionGaleri';
import ReviewModal from '../../../components/DetailPages/shared/ReviewModal';

export default function DetailContainer() {
  const { slug } = useParams<{ slug: string }>();
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [budayaData, setBudayaData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('tentang');

  useEffect(() => {
    // Scroll to top
    window.scrollTo(0, 0);
    
    setLoading(true);
    fetchBudaya().then((dataList) => {
      const found = dataList.find((item: any) => {
        const titleVal = item.name || item.title || item.judul || item.nama;
        if (!titleVal && !item.id) return false;
        let itemSlug = '';
        if (titleVal) {
          itemSlug = titleVal.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
        }
        return itemSlug === String(slug).toLowerCase() || String(item.id).toLowerCase() === String(slug).toLowerCase();
      });
      setBudayaData(found || null);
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

  if (!budayaData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-500 font-medium">Data budaya tidak ditemukan.</p>
      </div>
    );
  }

  const HeaderPlacement = (
    <>
      <SectionHeroBudaya budaya={budayaData} />
    </>
  );

  const TabsNav = (
    <div className="w-full lg:mb-4 px-0 mt-0 lg:mt-0">
       <MobileTabNav 
         tabs={[
           {id: 'tentang', label: 'Tentang', icon: <BookOpen className="w-4 h-4 md:w-5 md:h-5"/>}, 
           {id: 'galeri', label: 'Galeri', icon: <Camera className="w-4 h-4 md:w-5 md:h-5"/>},
           {id: 'budaya-adat', label: 'Budaya & Adat', icon: <Lightbulb className="w-4 h-4 md:w-5 md:h-5"/>},
           {id: 'kegiatan', label: 'Kegiatan', icon: <BookOpen className="w-4 h-4 md:w-5 md:h-5"/>},
           {id: 'lokasi', label: 'Lokasi Asal', icon: <MapPin className="w-4 h-4 md:w-5 md:h-5"/>}
         ]}
         activeTab={activeTab === 'unsur' ? 'budaya-adat' : (activeTab === 'sejarah' ? 'tentang' : activeTab)}
         onChange={setActiveTab}
       />
    </div>
  );

  const BottomContent = (
    <div className="w-full relative">
      <div className={cn("w-full transition-opacity duration-300 px-0", activeTab === 'tentang' ? "block" : "hidden")}>
         <div className="pt-8 md:pt-6 flex flex-col gap-8">
            <SectionSejarahDeskripsi budaya={budayaData} showDeskripsiOnly={true} />
            <SectionSejarahDeskripsi budaya={budayaData} showSejarahOnly={true} hideTitle={false} />
            <SectionTokohTerkait budaya={budayaData} hideTitle={false} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 px-0", activeTab === 'galeri' ? "block" : "hidden")}>
         <div className="pt-8 md:pt-6 flex flex-col gap-8">
           <SectionGaleri budaya={budayaData} hideTitle={false} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 px-0", (activeTab === 'budaya-adat') ? "block" : "hidden")}>
         <div className="pt-8 md:pt-6 flex flex-col gap-8">
           <SectionUnsurBudaya budaya={budayaData} hideTitle={false} />
           <SectionInfoAdat budaya={budayaData} hideTitle={false} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 px-0", activeTab === 'kegiatan' ? "block" : "hidden")}>
         <div className="pt-8 md:pt-6 flex flex-col gap-8">
           <SectionKegiatan budaya={budayaData} hideTitle={false} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 px-0", activeTab === 'lokasi' ? "block" : "hidden")}>
         <div className="pt-8 md:pt-6 flex flex-col gap-8">
           <SectionLokasi budaya={budayaData} hideTitle={false} />
         </div>
      </div>
    </div>
  );

  const FooterDesktop = (
    <>
      {(budayaData.testimonials || budayaData.reviewsList || budayaData.testimoni) ? (
        <div className="w-full transition-opacity duration-300 px-0 mt-8">
           <BoxTestimoni testimonials={budayaData.testimonials || budayaData.reviewsList || budayaData.testimoni} onWriteReview={() => setIsReviewOpen(true)} />
        </div>
      ) : null}
    </>
  );

  return (
    <>
      <DetailTopNavUpdater 
        title={budayaData.title || budayaData.name}
        category={budayaData.category || 'Budaya'}
        rating={undefined}
        mapUrl={budayaData.location || budayaData.mapUrl || budayaData.mapEmbedUrl}
        hideIconsOnMobile={true}
        onShare={() => window.alert('Share click')}
      />
      <DetailLayout 
        header={HeaderPlacement}
        content={null}
        sidebar={null}
        tabs={TabsNav}
        bottomContent={BottomContent}
        footerContent={FooterDesktop}
      />
          <ReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        itemName={budayaData?.title || budayaData?.name}
        itemImage={budayaData?.images?.[0] || budayaData?.image}
      />
    </>
  );
}
