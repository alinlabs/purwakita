import React from 'react';
import { ShoppingBag, ExternalLink } from 'lucide-react';

export default function SectionTokoOnline({ toko, hideTitle = true }: { toko: any, hideTitle?: boolean }) {
  let onlineStores = toko.toko_online;
  if (typeof onlineStores === 'string') {
    try {
      onlineStores = JSON.parse(onlineStores);
    } catch {
      onlineStores = null;
    }
  }

  // Ensure it's an array for the new format
  if (!Array.isArray(onlineStores)) {
    // legacy fallback
    if (onlineStores && typeof onlineStores === 'object') {
       // if it's the old single object { Shopee: "url" }
       const entries = Object.entries(onlineStores);
       if (entries.length > 0 && typeof entries[0][1] === 'string') {
          onlineStores = entries.map(([p, l]) => ({ platform: p, link: l, nama_toko: 'Official Store' }));
       } else if (onlineStores.length > 0 && onlineStores[0].label) {
          // fallback for label/link format
          onlineStores = onlineStores.map((o: any) => ({ platform: o.label, link: o.link, nama_toko: 'Official Store' }));
       } else {
          onlineStores = [];
       }
    } else {
       onlineStores = [];
    }
  } else if (onlineStores.length > 0 && !onlineStores[0].platform) {
       // it's an array but old format
       if (onlineStores[0].label) {
          onlineStores = onlineStores.map((o: any) => ({ platform: o.label, link: o.link, nama_toko: 'Official Store' }));
       } else {
          // array of {"Shopee": "url"}
          const newArr: any[] = [];
          Object.entries(onlineStores[0]).forEach(([p, l]) => {
             if (typeof l === 'string' && l.trim() !== '') {
                 newArr.push({ platform: p, link: l, nama_toko: 'Official Store' });
             }
          });
          onlineStores = newArr;
       }
  }

  const validStores = onlineStores.filter((s: any) => s && s.platform && s.link && s.link.trim() !== '');

  if (validStores.length === 0) return null;

  const getPlatformLogo = (platform: string) => {
    const p = platform.toLowerCase();
    if (p.includes('shopeefood') || p.includes('shopee food')) return '/images/dummy/ecommerce/shopeefood.png';
    if (p.includes('gofood') || p.includes('go food') || p.includes('gojek')) return '/images/dummy/ecommerce/gofood.png';
    if (p.includes('shopee')) return '/images/dummy/ecommerce/shopee.png';
    if (p.includes('tokopedia')) return '/images/dummy/ecommerce/tokopedia.png';
    if (p.includes('lazada')) return '/images/dummy/ecommerce/lazada.png';
    if (p.includes('zalora')) return '/images/dummy/ecommerce/zalora.png';
    if (p.includes('blibli')) return '/images/dummy/ecommerce/blibli.png';
    if (p.includes('tiktok')) return '/images/dummy/ecommerce/tiktok.png';
    return null;
  };

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <ShoppingBag size={22} className="opacity-90" />
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Toko Online</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Platform Mitra</h4>
        </div>
      )}
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {validStores.map((store: any, idx: number) => {
          const finalUrl = String(store.link).startsWith('http') ? String(store.link) : `https://${store.link}`;
          const logo = getPlatformLogo(store.platform);
          return (
            <a 
              key={idx} 
              href={finalUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white/80 backdrop-blur-sm border border-[#5C4C3C]/5 p-5 md:p-6 rounded-[1.5rem] shadow-[0_4px_20px_rgb(0,0,0,0.02)] flex items-center justify-between hover:-translate-y-1 hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] hover:border-[#5C4C3C]/20 transition-all duration-300 group/link"
            >
               <div className="flex items-center gap-4 overflow-hidden">
                  <div className="w-12 h-12 rounded-[1rem] bg-slate-50 flex items-center justify-center p-2 flex-shrink-0 shadow-sm border border-slate-100">
                     {logo ? (
                       <img 
                         src={logo} 
                         alt={store.platform} 
                         className="w-full h-full object-contain"
                         onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                            (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                         }}
                       />
                     ) : null}
                     <span className={`${logo ? 'hidden' : ''} text-sm font-bold text-slate-400 capitalize`}>{store.platform.substring(0, 3)}</span>
                  </div>
                  <div className="flex flex-col overflow-hidden">
                     <span className="font-bold text-[#3B4D3F] text-[15px] md:text-[16px] truncate tracking-tight">{store.nama_toko || store.platform}</span>
                     <span className="text-[13px] text-slate-500 capitalize truncate mt-0.5">{store.platform}</span>
                  </div>
               </div>
               <div className="w-10 h-10 rounded-[1rem] bg-[#5C4C3C]/5 flex items-center justify-center flex-shrink-0 ml-2 group-hover/link:bg-[#5C4C3C]/10 transition-colors">
                 <ExternalLink size={18} className="text-[#D94F3D]" />
               </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
