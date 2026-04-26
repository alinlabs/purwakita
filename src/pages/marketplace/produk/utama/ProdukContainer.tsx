import React, { useState, useEffect, useMemo } from 'react';
import { fetchProduk, fetchToko } from '../../../../data/api';
import ProdukLayout from './ProdukLayout';
import SectionFilterProduk from './SectionFilterProduk';
import SectionCardListProduk from './SectionCardListProduk';
import { Link } from 'react-router-dom';
import { Tag } from 'lucide-react';
import { Card } from '../../../../components/ui/Card';

export default function ProdukContainer() {
  const [produkList, setProdukList] = useState<any[]>([]);
  const [tokoList, setTokoList] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Semua');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    try {
      Promise.all([
        typeof fetchProduk === 'function' ? fetchProduk() : Promise.resolve([]),
        typeof fetchToko === 'function' ? fetchToko() : Promise.resolve([])
      ]).then(([produkData, tokoData]) => {
        const prodData = produkData || [];
        const tkoData = tokoData || [];
        setTokoList(tkoData);

        const enrichedProdData = prodData.map((prod: any) => {
          const tId = prod.toko_id || prod.id_toko || prod.tokoId || prod.authorId;
          const matchingToko = tkoData.find((t: any) => String(t.id) === String(tId));
          if (matchingToko) {
            return {
              ...prod,
              tokoUsername: matchingToko.username,
              tokoSlug: matchingToko.slug,
              tokoName: matchingToko.name,
            };
          }
          return prod;
        });
        setProdukList(enrichedProdData);
      });
    } catch(err) {
      console.error(err);
    }
  }, []);

  const tabs = useMemo(() => {
    const categories = new Set(produkList.map(e => e.category || 'Terbaru'));
    return ['Semua', ...Array.from(categories)];
  }, [produkList]);

  const filteredProduk = useMemo(() => {
    return produkList.filter(item => {
      const name = item.title || item.name || '';
      const searchMatch = name.toLowerCase().includes(searchQuery.toLowerCase());
      
      const category = item.category || 'Terbaru';
      const tabMatch = activeTab === 'Semua' || category === activeTab;
      
      return searchMatch && tabMatch;
    });
  }, [produkList, searchQuery, activeTab]);

  const promoProducts = useMemo(() => {
    return produkList.filter((a) => a.statusPromosi === 'aktif' || a.status_promosi === 'aktif');
  }, [produkList]);

  return (
    <ProdukLayout 
      filterPanel={
        <SectionFilterProduk 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          tabs={tabs}
          showFilters={showFilters}
          setShowFilters={setShowFilters}
        />
      }
      cardList={
        <div className="flex flex-col gap-8 pb-12">
          {promoProducts.length > 0 && (
            <section className="mt-6">
              <div className="px-4 md:px-8 flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg md:text-xl text-slate-800">
                  Produk Promo Highlight
                </h3>
              </div>
              <div className="flex overflow-x-auto hide-scrollbar mx-4 md:mx-8 gap-4 md:gap-5 pb-4 snap-x snap-mandatory">
                {promoProducts.map(product => {
                  let lowestPromo = Infinity;
                  let correspondingNormal: number | undefined = undefined;
                  const variants = product.variants || product.varian;
                  
                  if (variants && Array.isArray(variants) && variants.length > 0) {
                    for (const variant of variants) {
                      let hp = variant.harga_promo !== undefined ? Number(variant.harga_promo) : undefined;
                      let hn = variant.harga_normal !== undefined ? Number(variant.harga_normal) : undefined;

                      if (hp === undefined || isNaN(hp)) hp = hn;

                      if (hp !== undefined && !isNaN(hp) && hp < lowestPromo) {
                        lowestPromo = hp;
                        correspondingNormal = hn;
                      }
                    }
                  }

                  let priceStr = product.price;
                  let originalPriceStr = product.originalPrice;
                  let discountPercent = undefined;

                  if (lowestPromo !== Infinity) {
                    priceStr = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(lowestPromo);
                    if (correspondingNormal !== undefined && !isNaN(correspondingNormal) && correspondingNormal > lowestPromo) {
                       originalPriceStr = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(correspondingNormal);
                       discountPercent = Math.round(((correspondingNormal - lowestPromo) / correspondingNormal) * 100);
                    }
                  }

                  return (
                    <div key={product.id} className="w-full md:w-[calc((100%-1.25rem)/2)] shrink-0 snap-always snap-start">
                      <Card
                        id={product.id}
                        name={product.name || product.title}
                        image={product.image || product.gallery?.[0]}
                        price={priceStr}
                        originalPrice={originalPriceStr}
                        discountPercentage={discountPercent}
                        rating={undefined} 
                        category={product.category || product.tokoName || 'Toko'}
                        location={undefined}
                        orientation="horizontal"
                        className="marketplace-card bg-red-600 text-white border-none shadow-md shadow-slate-200"
                        href={`/${product.tokoUsername || product.tokoSlug || product.toko_id || product.id_toko || (product.tokoName ? product.tokoName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') : product.tokoId)}/${(product.name || product.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}`}
                      />
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {tokoList.length > 0 && (
            <section className="mt-6 md:mt-8">
              <div className="px-4 md:px-8 flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg md:text-xl text-slate-800">
                  Toko Lokal
                </h3>
                <Link to="/marketplace/toko" className="text-sm text-purwa-green font-medium flex items-center hover:underline shrink-0">
                  Semua Toko
                </Link>
              </div>
              <div className="flex overflow-x-auto hide-scrollbar mx-4 md:mx-8 gap-4 md:gap-5 pb-4 snap-x snap-mandatory">
                {tokoList.map((toko) => (
                  <Link 
                    key={toko.id} 
                    to={`/${toko.username || toko.slug || (toko.name ? toko.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') : toko.id)}`}
                    className="flex flex-col items-center gap-2 group shrink-0 snap-always snap-start w-[calc((100%-3rem)/4)] md:w-[calc((100%-7.5rem)/7)]"
                  >
                    <div className="w-14 h-14 md:w-20 md:h-20 shrink-0 rounded-full overflow-hidden border-2 border-white shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:border-purwa-green group-hover:shadow-md bg-slate-100 flex items-center justify-center">
                      <img src={toko.logo || toko.image} alt={toko.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="text-center w-full">
                      <h4 className="text-[10px] md:text-xs font-bold text-slate-800 truncate group-hover:text-purwa-green transition-colors">{toko.name}</h4>
                      <div className="flex items-center justify-center text-[8px] md:text-[10px] text-slate-500 mt-0.5 truncate gap-0.5">
                        <Tag size={8} className="md:w-3 md:h-3 shrink-0" />
                        <span className="truncate">{toko.kategori || toko.category || 'Toko'}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section>
            <div className="px-4 md:px-8 mt-4 md:mt-2">
              <h3 className="font-bold text-lg md:text-xl text-slate-800">
                Semua Produk
              </h3>
            </div>
            <SectionCardListProduk 
              produkList={filteredProduk}
              activeTab={activeTab}
              searchQuery={searchQuery}
            />
          </section>
        </div>
      }
    />
  );
}
