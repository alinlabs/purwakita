import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchLifestyle } from '../../../data/api';
import DetailLayout from './DetailLayout';
import { Info, Sparkles, Box, Info as InfoIcon, MapPin, Star } from 'lucide-react';

import DetailTopNavUpdater from '../../../components/DetailPages/shared/DetailTopNavUpdater';
import BottomActionBar from '../../../components/DetailPages/shared/BottomActionBar';
import MobileTabNav from '../../../components/DetailPages/shared/MobileTabNav';

import SectionHeroLifestyle from './SectionHeroLifestyle';
import SectionDeskripsiLifestyle from './SectionDeskripsiLifestyle';
import SectionDaftarLayanan from './SectionDaftarLayanan';
import SectionFasilitas from './SectionDaftarFasilitas';
import SectionInfoOperasional from './SectionInfoOperasional';
import SectionLokasiPeta from './SectionLokasiPeta';

import { cn } from '../../../lib/utils';
import BoxGaleri from '../../../components/DetailPages/shared/BoxGaleri';

export default function DetailContainer() {
  const { slug } = useParams<{ slug: string }>();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('gallery');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    setLoading(true);
    try {
      if (typeof fetchLifestyle === 'function') {
        fetchLifestyle().then((dataList) => {
          const found = dataList?.find((item: any) => {
            if (!item.name && !item.title && !item.id) return false;
            let itemSlug = '';
            if (item.name || item.title) {
              itemSlug = (item.name || item.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
            }
            return itemSlug === slug || String(item.id) === String(slug);
          });
          setData(found || null);
          setLoading(false);
        });
      } else {
        setLoading(false);
        setData(null);
      }
    } catch(err) {
      console.error(err);
      setLoading(false);
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin w-8 h-8 border-4 border-amber-800 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-500 font-medium">Layanan gaya hidup tidak ditemukan.</p>
      </div>
    );
  }

  const HeaderPlacement = null;

  let safeImages: string[] = [];
  if (Array.isArray(data.gambar)) { safeImages = data.gambar; }
  else if (Array.isArray(data.images)) { safeImages = data.images; }
  else if (Array.isArray(data.gallery)) { safeImages = data.gallery; }
  else if (typeof data.gambar === 'string') {
     try {
         const p = JSON.parse(data.gambar);
         safeImages = Array.isArray(p) ? p : [data.gambar];
     } catch { safeImages = [data.gambar]; }
  } else if (data.image) { safeImages = [data.image]; }

  const tabsArray = isMobile 
    ? [
        {id: 'tentang', label: 'Tentang', icon: <Info className="w-4 h-4 md:w-5 md:h-5"/>},
        {id: 'gallery', label: 'Galeri', icon: <Box className="w-4 h-4 md:w-5 md:h-5"/>}, 
        {id: 'activities', label: 'Aktifitas', icon: <Star className="w-4 h-4 md:w-5 md:h-5"/>}, 
        {id: 'fasilitas', label: 'Fasilitas', icon: <Sparkles className="w-4 h-4 md:w-5 md:h-5"/>},
        {id: 'informasi', label: 'Informasi', icon: <InfoIcon className="w-4 h-4 md:w-5 md:h-5"/>},
        {id: 'location', label: 'Lokasi', icon: <MapPin className="w-4 h-4 md:w-5 md:h-5"/>}
      ]
    : [
        {id: 'gallery', label: 'Galeri', icon: <Box className="w-4 h-4 md:w-5 md:h-5"/>}, 
        {id: 'activities', label: 'Aktifitas', icon: <Star className="w-4 h-4 md:w-5 md:h-5"/>}, 
        {id: 'fasilitas', label: 'Fasilitas', icon: <Sparkles className="w-4 h-4 md:w-5 md:h-5"/>},
        {id: 'informasi', label: 'Informasi', icon: <InfoIcon className="w-4 h-4 md:w-5 md:h-5"/>},
        {id: 'location', label: 'Lokasi', icon: <MapPin className="w-4 h-4 md:w-5 md:h-5"/>}
      ];

  const TabsComponent = (
    <MobileTabNav 
      tabs={tabsArray}
      activeTab={activeTab === 'tentang' && !isMobile ? 'gallery' : activeTab}
      onChange={setActiveTab}
    />
  );

  const Content = (
    <SectionHeroLifestyle data={data} />
  );

  const Sidebar = (
    <div className="flex flex-col gap-10">
      <SectionDeskripsiLifestyle data={data} showOnly="description" hideTitle={false} />
      <SectionDeskripsiLifestyle data={data} showOnly="highlights" />
    </div>
  );

  const BottomContent = (
    <div className="w-full mt-0 md:mt-2">
       {activeTab === 'tentang' && isMobile && (
         <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pt-8 flex flex-col gap-8 md:pt-6">
           <SectionDeskripsiLifestyle data={data} showOnly="description" hideTitle={false} />
         </div>
       )}

       {activeTab === 'gallery' && (
         <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pt-8 flex flex-col gap-8 md:pt-6">
           <BoxGaleri 
             itemId={data.id} 
             images={safeImages} 
             title={data.title || data.name}
             category={data.category}
           />
         </div>
       )}

       {activeTab === 'activities' && (
         <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col gap-8 pt-8 md:pt-6">
            <SectionDaftarLayanan data={data} hideTitle={false} />
         </div>
       )}

       {activeTab === 'fasilitas' && (
         <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col gap-8 pt-8 md:pt-6">
            <SectionFasilitas data={data} hideTitle={false} />
            {isMobile && <SectionDeskripsiLifestyle data={data} showOnly="highlights" hideTitle={false} />}
         </div>
       )}

       {activeTab === 'informasi' && (
         <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col gap-8 pt-8 md:pt-6">
            <SectionInfoOperasional data={data} hideTitle={false} />
         </div>
       )}

       {activeTab === 'location' && (
         <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col gap-8 pt-8 md:pt-6">
           <SectionLokasiPeta data={data} hideTitle={false} />
         </div>
       )}
    </div>
  );

  const FooterDesktop = (
    null
  );

  const displayImage = data.image || data.gallery?.[0] || '';
  const singlePrice = data.price || data.harga_tiket || data.harga;
  const priceInfo = singlePrice ? {
     label: 'Mulai dari',
     originalPrice: undefined,
     currentPrice: typeof singlePrice === 'number' ? `Rp ${singlePrice.toLocaleString('id-ID')}` : singlePrice
  } : null;

  const actionText = singlePrice ? "Reservasi Sekarang" : "Cek Jadwal";

  return (
    <>
      <DetailTopNavUpdater 
        title={data.title || data.name}
        category={data.category || 'Gaya Hidup'}
        rating={undefined}
        mapUrl={data.location || data.mapUrl || data.mapEmbedUrl}
        onShare={() => console.log('Share clicked')}
      />
      <DetailLayout 
        header={HeaderPlacement}
        content={Content}
        sidebar={Sidebar}
        tabs={TabsComponent}
        bottomContent={BottomContent}
        footerContent={FooterDesktop}
      />
      <BottomActionBar 
        itemId={data.id}
        image={displayImage}
        category={data.category || 'Gaya Hidup'}
        title={data.title || data.name}
        priceInfo={priceInfo}
        actionText={actionText}
      />
    </>
  );
}
