import React from 'react';
import { Truck } from 'lucide-react';

interface Layanan {
  pihak: string;
  layanan: string;
  estimasi_pengiriman: string;
  estimasi_harga: number | string;
}

interface SectionLayananPengirimanProps {
  hideTitle?: boolean;
  produk: any;
}

export default function SectionLayananPengiriman({ produk, hideTitle = true }: SectionLayananPengirimanProps) {
  let layananList: Layanan[] = [];
  
  if (produk.layanan_pengiriman) {
    try {
       let parsed = [];
       if (typeof produk.layanan_pengiriman === 'string') {
          parsed = JSON.parse(produk.layanan_pengiriman);
       } else if (Array.isArray(produk.layanan_pengiriman)) {
          parsed = produk.layanan_pengiriman;
       }
       
       if (Array.isArray(parsed)) {
          layananList = parsed.map((item: any) => {
             const cleanItem: any = {};
             for (const key in item) {
                if (Object.prototype.hasOwnProperty.call(item, key)) {
                   cleanItem[key.trim()] = item[key];
                }
             }
             
             // Trim string values as well because of COD formatting
             if (typeof cleanItem.layanan === 'string') {
                cleanItem.layanan = cleanItem.layanan.trim().replace(/\s*\(\s*/g, ' (').replace(/\s*\)\s*/g, ')');
             }
             if (typeof cleanItem.estimasi_pengiriman === 'string') {
                cleanItem.estimasi_pengiriman = cleanItem.estimasi_pengiriman.trim();
             }
             
             return cleanItem as Layanan;
          });
       }
    } catch (e) {
       console.error("Failed to parse layanan pengiriman", e);
    }
  }

  if (layananList.length === 0) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <Truck size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Layanan Pengiriman</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Dukungan Pengiriman</h4>
        </div>
      )}
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {layananList.map((layanan, index) => {
          const lowerPihak = (layanan.pihak || '').toLowerCase();
          
          let logo = null;
          let isExternal = true;
          if (lowerPihak.includes('jne')) logo = '/images/dummy/pengiriman/jne.png';
          else if (lowerPihak.includes('j&t') || lowerPihak.includes('jnt')) logo = '/images/dummy/pengiriman/j&t.png';
          else if (lowerPihak.includes('sicepat')) logo = '/images/dummy/pengiriman/sicepat.png';
          else if (lowerPihak.includes('pos')) logo = '/images/dummy/pengiriman/pos.png';
          else if (lowerPihak.includes('anteraja')) logo = '/images/dummy/pengiriman/anteraja.png';
          else if (lowerPihak.includes('gosend') || lowerPihak.includes('gojek')) logo = '/images/dummy/pengiriman/gosend.png';
          else if (lowerPihak.includes('toko') || lowerPihak.includes('penjual')) { logo = produk?.toko?.logo || produk?.toko?.image || '/images/purwakita-logo-icon-brown.png'; isExternal = false; }
          else if (lowerPihak.includes('user') || lowerPihak.includes('ambil sendiri') || lowerPihak.includes('pickup') || lowerPihak.includes('pembeli')) { logo = '/images/purwakita-logo-icon-brown.png'; isExternal = false; }

          return (
           <div key={index} className="bg-white/80 backdrop-blur-sm border border-[#5C4C3C]/5 rounded-[1.5rem] p-5 md:p-6 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] hover:border-[#5C4C3C]/20 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group/ship">
              <div className="mb-5">
                 <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      {logo && (
                        <div className={isExternal ? "w-[80px] md:w-[90px] aspect-[25/11] flex items-center shrink-0" : "w-10 h-10 flex items-center justify-center p-1 rounded-[0.75rem] border border-[#5C4C3C]/10 bg-white shadow-sm shrink-0"}>
                          <img src={logo} alt={layanan.pihak} className="max-w-full max-h-full object-contain grayscale group-hover/ship:grayscale-0 transition-all duration-500 opacity-80 group-hover/ship:opacity-100 mix-blend-multiply" onError={(e) => (e.currentTarget.style.display = 'none')} />
                        </div>
                      )}
                      {(!logo || !isExternal) && <span className="font-extrabold text-[#3B4D3F] text-[15px] md:text-lg leading-tight tracking-tight drop-shadow-sm">{layanan.pihak}</span>}
                    </div>
                 </div>
                 <div className="inline-block px-3 py-1.5 bg-[#D4A373]/10 text-[#D94F3D] text-[10px] sm:text-[11px] font-black rounded-lg tracking-[0.2em] uppercase leading-none mb-3">
                    {layanan.layanan}
                 </div>
                 <p className="text-xs text-slate-500 font-medium">Estimasi: <span className="text-slate-700 font-bold">{layanan.estimasi_pengiriman}</span></p>
              </div>
              <div className="flex items-center justify-between border-t border-[#5C4C3C]/5 pt-4">
                 <span className="text-[13px] text-[#5C4C3C]/60 font-black uppercase tracking-wider">Tarif</span>
                 <span className="font-extrabold text-[#3B4D3F] text-[15px] tracking-tight">
                    {typeof layanan.estimasi_harga === 'number' 
                      ? `Rp ${layanan.estimasi_harga.toLocaleString('id-ID')}` 
                      : layanan.estimasi_harga}
                 </span>
              </div>
           </div>
          );
        })}
      </div>
    </div>
  );
}
