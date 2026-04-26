import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Store, ChevronRight, MapPin, Tag } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { cn } from '../../lib/utils';

interface SectionPasarDigitalProps {
  tokoLokal: any[];
  marketplaceProducts: any[];
}

export default function SectionPasarDigital({ tokoLokal, marketplaceProducts }: SectionPasarDigitalProps) {
  const getProductPrices = (product: any) => {
    const variants = product.variants || product.varian;
    if (variants && Array.isArray(variants) && variants.length > 0) {
      let lowestPromo = Infinity;
      let correspondingNormal: number | undefined = undefined;

      for (const variant of variants) {
        let hp = variant.harga_promo !== undefined ? Number(variant.harga_promo) : (variant["Harga Promo"] !== undefined ? Number(variant["Harga Promo"]) : undefined);
        let hn = variant.harga_normal !== undefined ? Number(variant.harga_normal) : (variant["Harga Normal"] !== undefined ? Number(variant["Harga Normal"]) : undefined);

        if (hp === undefined || isNaN(hp)) {
            hp = hn;
        }

        if (hp !== undefined && !isNaN(hp) && hp < lowestPromo) {
          lowestPromo = hp;
          correspondingNormal = hn;
        }
      }

      if (lowestPromo !== Infinity) {
        const price = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(lowestPromo);
        let originalPrice = undefined;
        let discountPercentage = undefined;
        
        if (correspondingNormal !== undefined && !isNaN(correspondingNormal) && correspondingNormal > lowestPromo) {
           originalPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(correspondingNormal);
           discountPercentage = Math.round(((correspondingNormal - lowestPromo) / correspondingNormal) * 100);
        }
        
        return { price, originalPrice, discountPercentage };
      }
    }
    return { price: product.price, originalPrice: product.originalPrice, discountPercentage: undefined };
  };

  const promoProducts = marketplaceProducts.filter((p) => p.statusPromosi === 'aktif' || p.status_promosi === 'aktif');
  const umumProducts = marketplaceProducts.filter((p) => !(p.statusPromosi === 'aktif' || p.status_promosi === 'aktif'));

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between px-4 md:px-8 mb-4 md:mb-6">
        <div className="flex items-start gap-2 md:gap-3">
          <Store size={20} className="text-purwa-green shrink-0 mt-0.5 md:w-6 md:h-6" />
          <div>
            <h3 className="font-bold text-lg md:text-xl text-slate-800 leading-none">
              <span className="hidden md:inline">Pasar Digital Lokal</span>
              <span className="md:hidden">Pasar Digital</span>
            </h3>
            <p className="text-xs md:text-sm text-slate-500 mt-1 md:mt-1.5">Dukung UMKM Purwakarta</p>
          </div>
        </div>
        <Link to="/marketplace" className="text-sm text-purwa-green font-medium flex items-center hover:underline shrink-0 ml-2">
          Selengkapnya <ChevronRight size={16} />
        </Link>
      </div>

      {/* 1. Promo Products */}
      {promoProducts.length > 0 && (
        <div className="mb-8 md:mb-10">
          <div className="px-4 md:px-8 mb-3 flex items-center justify-between">
            <h4 className="font-bold text-base md:text-lg text-slate-800">Promo Menarik</h4>
          </div>
          <div className="flex overflow-x-auto hide-scrollbar mx-4 md:mx-8 gap-4 md:gap-5 pb-4 snap-x snap-mandatory">
            {promoProducts.slice(0, 6).map(product => {
              const pricingInfo = getProductPrices(product);
              return (
                <div key={product.id} className="w-[85vw] md:w-[calc((100%-1.25rem)/2)] shrink-0 snap-always snap-start">
                  <Card 
                    id={product.id}
                    name={product.name || product.title}
                    image={product.image || product.gallery?.[0]}
                    price={pricingInfo.price}
                    originalPrice={pricingInfo.originalPrice}
                    discountPercentage={pricingInfo.discountPercentage}
                    rating={undefined}
                    category={product.category || product.tokoName || 'Toko'}
                    location={undefined}
                    orientation="horizontal"
                    className="marketplace-card bg-red-600 text-white border-none shadow-md shadow-slate-200"
                    href={`/${product.tokoUsername || product.tokoSlug || product.toko_id || product.id_toko || (product.tokoName ? product.tokoName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') : product.tokoId || 'toko')}/${(product.name || product.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. Toko Lokal */}
      {tokoLokal.length > 0 && (
        <div className="mb-8 md:mb-10">
          <div className="px-4 md:px-8 mb-3 flex items-center justify-between">
            <h4 className="font-bold text-base md:text-lg text-slate-800">Toko Lokal</h4>
            <Link to="/marketplace/toko" className="text-sm text-purwa-green font-medium flex items-center hover:underline shrink-0 ml-2">
              Semua Toko
            </Link>
          </div>
          <div className="flex overflow-x-auto hide-scrollbar mx-4 md:mx-8 gap-4 md:gap-5 pb-4 snap-x snap-mandatory">
            {tokoLokal.slice(0, 10).map((toko) => (
              <Link 
                key={toko.id} 
                to={`/${toko.username || toko.slug || toko.id || (toko.name ? toko.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') : 'toko')}`}
                className="flex flex-col items-center gap-2 group shrink-0 snap-always snap-start w-[calc((100%-3rem)/4)] md:w-[calc((100%-7.5rem)/7)]"
              >
                <div className="w-14 h-14 md:w-20 md:h-20 shrink-0 rounded-full overflow-hidden border-2 border-slate-100 shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:border-purwa-green group-hover:shadow-md bg-white flex items-center justify-center">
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
        </div>
      )}

      {/* 3. Produk Umum */}
      {umumProducts.length > 0 && (
        <div className="mb-6 md:mb-2">
          <div className="px-4 md:px-8 mb-3 flex items-center justify-between">
            <h4 className="font-bold text-base md:text-lg text-slate-800">Semua Produk</h4>
          </div>
          <div className="flex overflow-x-auto hide-scrollbar mx-4 md:mx-8 gap-4 md:gap-5 pb-4 snap-x snap-mandatory">
            {umumProducts.slice(0, 10).map((product) => {
              const pricingInfo = getProductPrices(product);
              return (
              <div key={product.id} className="w-[calc((100%-1rem)/2)] md:w-[calc((100%-5rem)/5)] shrink-0 snap-always snap-start">
                  <Card 
                    id={product.id}
                    name={product.name || product.title}
                    image={product.image || product.gallery?.[0]}
                    price={pricingInfo.price}
                    originalPrice={pricingInfo.originalPrice}
                    discountPercentage={undefined}
                    rating={product.rating}
                    category={product.category || product.tokoName || 'Toko'}
                    location={product.shopName || product.shop || product.toko_id}
                    orientation="vertical"
                    className="marketplace-card bg-[#5C4C3C] text-white border-none shadow-md shadow-slate-200"
                    href={`/${product.tokoUsername || product.tokoSlug || product.toko_id || product.id_toko || (product.tokoName ? product.tokoName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') : product.tokoId || 'toko')}/${(product.name || product.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}`}
                  />
              </div>
              )
            })}
          </div>
        </div>
      )}
    </motion.section>
  );
}
