import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchEvent } from '../../../data/api';
import DetailLayout from './DetailLayout';
import { Ticket, Calendar, Info, MapPin, MessageSquare, Image as ImageIcon } from 'lucide-react';

import BottomActionBar from '../../../components/DetailPages/shared/BottomActionBar';
import DetailTopNavUpdater from '../../../components/DetailPages/shared/DetailTopNavUpdater';
import MobileTabNav from '../../../components/DetailPages/shared/MobileTabNav';
import BoxGaleri from '../../../components/DetailPages/shared/BoxGaleri';

import SectionHeaderAcara from './SectionHeaderAcara';
import SectionDeskripsiAcara from './SectionDeskripsiAcara';
import SectionJadwalAgenda from './SectionJadwalAgenda';
import SectionTiketHarga from './SectionTiketHarga';
import SectionSyaratKetentuan from './SectionSyaratKetentuan';

// Existing local components that we might need to update or replace, keeping for now if not explicitly overwritten
import SectionLokasi from './SectionLokasi';
import SectionPengisi from './SectionPengisi';
import SectionFasilitas from './SectionFasilitas';
import BoxTestimoni from '../../../components/DetailPages/shared/BoxTestimoni';
import SectionVoucherAcara from './SectionVoucherAcara';
import { cn, calculateCustomRating } from '../../../lib/utils';
import ReviewModal from '../../../components/DetailPages/shared/ReviewModal';

export default function DetailContainer() {
  const { slug } = useParams<{ slug: string }>();
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [eventData, setEventData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('deskripsi');

  useEffect(() => {
    // Scroll to top
    window.scrollTo(0, 0);
    
    // Fetch specifically for this event ID
    setLoading(true);
    fetchEvent().then((events) => {
      const found = events.find((e: any) => {
        if (!e.name && !e.title && !e.id) return false;
        let itemSlug = '';
        if (e.name || e.title) {
          itemSlug = (e.name || e.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
        }
        return itemSlug === slug || String(e.id) === String(slug);
      });
      setEventData(found || null);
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

  if (!eventData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-500 font-medium">Acara tidak ditemukan.</p>
      </div>
    );
  }

  const HeaderPlacement = (
    <div className="w-full">
      <SectionHeaderAcara event={eventData} />
    </div>
  );

  let safeImages: string[] = [];
  if (Array.isArray(eventData.gambar)) { safeImages = eventData.gambar; }
  else if (Array.isArray(eventData.images)) { safeImages = eventData.images; }
  else if (Array.isArray(eventData.gallery)) { safeImages = eventData.gallery; }
  else if (typeof eventData.gambar === 'string') {
     try {
         const p = JSON.parse(eventData.gambar);
         safeImages = Array.isArray(p) ? p : [eventData.gambar];
     } catch { safeImages = [eventData.gambar]; }
  } else if (eventData.image) { safeImages = [eventData.image]; }

  const Content = (
    <div className="w-full h-full bg-transparent hidden md:flex flex-col gap-6 md:gap-8">
       <SectionDeskripsiAcara event={eventData} />
    </div>
  );

  const Sidebar = null;

  const TabsNav = (
    <div className="w-full lg:mb-4 px-0 mt-0 md:mt-8">
       <MobileTabNav 
         tabs={[
           {id: 'tiket', label: 'Tiket', icon: <Ticket className="w-4 h-4 md:w-5 md:h-5"/>},
           {id: 'tentang', label: 'Tentang', icon: <Info className="w-4 h-4 md:w-5 md:h-5"/>, className: "md:hidden" },
           {id: 'jadwal', label: 'Jadwal Agenda', icon: <Calendar className="w-4 h-4 md:w-5 md:h-5"/>}, 
           {id: 'informasi', label: 'Informasi Penting', icon: <Info className="w-4 h-4 md:w-5 md:h-5"/>},
           {id: 'lokasi', label: 'Lokasi & Fasilitas', icon: <MapPin className="w-4 h-4 md:w-5 md:h-5"/>},
           {id: 'galeri', label: 'Galeri', icon: <ImageIcon className="w-4 h-4 md:w-5 md:h-5"/>},
           {id: 'testimoni', label: 'Testimoni', icon: <MessageSquare className="w-4 h-4 md:w-5 md:h-5"/>}
         ]}
         activeTab={activeTab === 'deskripsi' ? 'tiket' : activeTab}
         onChange={setActiveTab}
       />
    </div>
  );

  const BottomContent = (
    <div className="w-full relative">
      <div className={cn("w-full transition-opacity duration-300 md:hidden", activeTab === 'tentang' ? "block" : "hidden")}>
         <div className="pt-6 flex flex-col gap-6">
            <div className="w-full flex flex-col gap-4 border border-slate-100 bg-white p-4 rounded-2xl shadow-sm">
              <div className="flex items-center gap-3">
                <img src={eventData.logo ? eventData.logo : 'https://placehold.co/100x100/e2e8f0/64748b?text=PP'} alt="Logo Penyelenggara" className="w-12 h-12 rounded-full object-cover border border-slate-200 shadow-sm flex-shrink-0 bg-white" />
                <div className="flex flex-col text-left justify-center">
                  <span className="text-[11px] md:text-xs text-slate-500 uppercase tracking-wider font-semibold mb-0.5">Diselenggarakan oleh:</span>
                  <span className="text-sm font-bold text-slate-800 leading-tight">{eventData.penyelenggara || 'Pemerintah Kabupaten Purwakarta'}</span>
                </div>
              </div>
            </div>
           <SectionDeskripsiAcara event={eventData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 px-0", (activeTab === 'tiket' || activeTab === 'deskripsi') ? "block" : "hidden")}>
         <div className="pt-6 flex flex-col gap-8">
           <SectionVoucherAcara event={eventData} />
           <SectionTiketHarga event={eventData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 px-0", activeTab === 'jadwal' ? "block" : "hidden")}>
         <div className="pt-6 flex flex-col gap-8">
           <SectionJadwalAgenda event={eventData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 px-0", activeTab === 'informasi' ? "block" : "hidden")}>
         <div className="pt-6 flex flex-col gap-8">
           <SectionPengisi event={eventData} />
           <SectionSyaratKetentuan event={eventData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 px-0", activeTab === 'lokasi' ? "block" : "hidden")}>
         <div className="pt-6 flex flex-col gap-8">
           <SectionFasilitas event={eventData} />
           <SectionLokasi event={eventData} />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 px-0", activeTab === 'galeri' ? "block" : "hidden")}>
         <div className="pt-6 flex flex-col gap-8">
           <BoxGaleri 
             itemId={eventData.id} 
             images={safeImages} 
             title={eventData.title || eventData.name || 'Galeri'}
           />
         </div>
      </div>
      <div className={cn("w-full transition-opacity duration-300 px-0", activeTab === 'testimoni' ? "block" : "hidden")}>
         <div className="pt-6 flex flex-col gap-8">
           <BoxTestimoni testimonials={eventData.testimonials || eventData.reviewsList || eventData.testimoni || []} onWriteReview={() => setIsReviewOpen(true)} />
         </div>
      </div>
    </div>
  );

  const FooterDesktop = null;

  const displayImage = eventData.image || eventData.gallery?.[0] || '';
  const priceInfo = eventData.price ? {
     label: 'Harga Mulai',
     originalPrice: undefined,
     currentPrice: typeof eventData.price === 'number' ? `Rp ${eventData.price.toLocaleString('id-ID')}` : eventData.price
  } : {
     label: 'Harga Masuk',
     currentPrice: 'Gratis'
  };

  return (
    <>
      <DetailTopNavUpdater 
        title={eventData.title || eventData.name}
        category={eventData.category || 'Acara'}
        rating={calculateCustomRating(eventData)}
        mapUrl={eventData.location || eventData.mapUrl || eventData.mapEmbedUrl}
        hideIconsOnMobile={true}
        onShare={() => window.alert('Share click')}
        onReview={() => setIsReviewOpen(true)}
      />
      <DetailLayout 
        header={HeaderPlacement}
        content={Content}
        sidebar={Sidebar}
        tabs={TabsNav}
        bottomContent={BottomContent}
        footerContent={FooterDesktop}
      />
      <BottomActionBar 
        itemId={eventData.id}
        image={displayImage}
        category={eventData.category || 'Acara'}
        title={eventData.title || eventData.name}
        priceInfo={priceInfo}
        actionText={!eventData.price || eventData.price === 'Gratis' || eventData.price === 0 ? "Daftar Acara" : "Beli Tiket"}
      />
          <ReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        itemName={eventData?.title || eventData?.name}
        itemImage={eventData?.images?.[0] || eventData?.image}
      />
    </>
  );
}
