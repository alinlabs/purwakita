import React from 'react';
import { motion } from 'motion/react';
import { Store, Star, ShoppingBag } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { cn } from '../../lib/utils';

export default function TokoProducts({
  isToko,
  activeDetailTab,
  storeInfo
}: {
  isToko: boolean;
  activeDetailTab: string;
  storeInfo: any;
}) {
  if (!isToko || !storeInfo) return null;
  const safeProducts = Array.isArray(storeInfo.products) ? storeInfo.products : [];

  if (safeProducts.length === 0) return null;

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className={cn("mb-6 w-full", activeDetailTab !== 'Semua' && activeDetailTab !== 'Produk' ? "hidden md:block" : "")}
      >
        <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
           <ShoppingBag className="text-slate-800" size={20} />
           Produk Unggulan
        </h3>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-4">
          {safeProducts.map((prod: any, idx: number) => (
            <Card 
              key={idx}
              id={prod.id || `prod-${idx}`}
              name={prod.name}
              image={prod.image}
              price={prod.price}
              originalPrice={prod.originalPrice}
              rating={prod.rating}
              category={prod.category}
              location={storeInfo.name}
              orientation="vertical"
              className="marketplace-card bg-[#5C4C3C] border-none promo-card h-full"
            />
          ))}
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.52 }}
        className={cn("mb-6 space-y-8 w-full", activeDetailTab !== 'Semua' && activeDetailTab !== 'Produk' ? "hidden md:block" : "")}
      >
        {/* Store Products List 2 */}
        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
             <Store className="text-slate-800" size={20} />
             Produk Toko
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-4">
            {safeProducts.map((prod: any, idx: number) => (
              <Card 
                key={idx}
                id={prod.id || `prod-all-${idx}`}
                name={prod.name}
                image={prod.image}
                price={prod.price}
                originalPrice={prod.originalPrice}
                rating={prod.rating}
                category={prod.category}
                location={storeInfo.name}
                orientation="vertical"
                className="marketplace-card bg-[#5C4C3C] border-none"
              />
            ))}
          </div>
        </div>
      </motion.div>
    </>
  );
}
