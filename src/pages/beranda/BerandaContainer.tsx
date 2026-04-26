import React, { useState, useEffect } from 'react';
import { fetchCategories, fetchWisata, fetchEvent, fetchProduk, fetchKuliner, fetchPenginapan, fetchToko, fetchBudaya, fetchLifestyle } from '../../data/api';
import { BannerUtama } from './BannerUtama';
import { MenuCepat } from './MenuCepat';
import SliderBanner from './SliderBanner';
import { motion } from 'motion/react';
import SectionWisataPopuler from './SectionWisataPopuler';
import SectionKulinerTerbaik from './SectionKulinerTerbaik';
import SectionPenginapanRekomendasi from './SectionPenginapanRekomendasi';
import SectionPasarDigital from './SectionPasarDigital';
import SectionEventMendatang from './SectionEventMendatang';
import SectionBudayaBeranda from './SectionBudayaBeranda';
import SectionGayaHidupBeranda from './SectionGayaHidupBeranda';
import BerandaLayout from './BerandaLayout';

export default function BerandaContainer() {
  const [greeting, setGreeting] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false); 
  const userName = "Ahmad";

  const [categories, setCategories] = useState<any[]>([]);
  const [popularPlaces, setPopularPlaces] = useState<any[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);
  const [marketplaceProducts, setMarketplaceProducts] = useState<any[]>([]);
  const [bestKuliner, setBestKuliner] = useState<any[]>([]);
  const [accommodations, setAccommodations] = useState<any[]>([]);
  const [tokoLokal, setTokoLokal] = useState<any[]>([]);
  const [budayaTerkini, setBudayaTerkini] = useState<any[]>([]);
  const [lifestyleItems, setLifestyleItems] = useState<any[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const [cats, places, events, products, kuliner, accomm, toko, budaya, lifestyle] = await Promise.all([
        fetchCategories(),
        fetchWisata(),
        fetchEvent(),
        fetchProduk(),
        fetchKuliner(),
        fetchPenginapan(),
        fetchToko(),
        fetchBudaya(),
        fetchLifestyle()
      ]);
      
      const enrichedProducts = products.map(p => {
        const tokoId = p.toko_id || p.id_toko || p.tokoId || p.authorId;
        if (tokoId) {
          const t = toko.find((tokoItem: any) => String(tokoItem.id) === String(tokoId));
          if (t) {
            return { 
              ...p, 
              shopName: t.name,
              tokoName: t.name,
              tokoUsername: t.username,
              tokoSlug: t.slug
            };
          }
        }
        return p;
      });

      setCategories(cats);
      setPopularPlaces(places);
      setUpcomingEvents(events);
      setMarketplaceProducts(enrichedProducts);
      setBestKuliner(kuliner);
      setAccommodations(accomm);
      setTokoLokal(toko);
      setBudayaTerkini(budaya);
      setLifestyleItems(lifestyle);
    };
    loadData();
  }, []);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 4 && hour < 11) setGreeting('Pagi');
    else if (hour >= 11 && hour < 15) setGreeting('Siang');
    else if (hour >= 15 && hour < 18) setGreeting('Sore');
    else setGreeting('Malam');
  }, []);

  return (
    <BerandaLayout 
      banner={<BannerUtama greeting={greeting} isLoggedIn={isLoggedIn} userName={userName} />}
      menuCepat={<MenuCepat categories={categories} />}
      sliderMobile={
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="px-4 h-[160px]"
        >
          <SliderBanner />
        </motion.section>
      }
      wisataPopuler={<SectionWisataPopuler popularPlaces={popularPlaces} />}
      kulinerTerbaik={<SectionKulinerTerbaik bestKuliner={bestKuliner} />}
      penginapanRekomendasi={<SectionPenginapanRekomendasi accommodations={accommodations} />}
      gayaHidup={<SectionGayaHidupBeranda lifestyleItems={lifestyleItems} />}
      pasarDigital={<SectionPasarDigital tokoLokal={tokoLokal} marketplaceProducts={marketplaceProducts} />}
      eventMendatang={<SectionEventMendatang upcomingEvents={upcomingEvents} />}
      budayaTerkini={<SectionBudayaBeranda budayaTerkini={budayaTerkini} />}
    />
  );
}
