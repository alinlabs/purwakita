import React from 'react';
import { CreditCard, Truck } from 'lucide-react';

export default function SectionPembayaran({ toko, produkList, hideTitle = true }: { toko: any, produkList?: any, hideTitle?: boolean }) {
  let methods = toko.metode_pembayaran || [];
  if (typeof methods === 'string') {
    try {
      methods = JSON.parse(methods);
    } catch {
      methods = [];
    }
  }

  // extract shipping
  const getShippingMethods = () => {
     if (!produkList || produkList.length === 0) return [];
     const set = new Set<string>();
     produkList.forEach(p => {
        let layanan = p.layanan_pengiriman || [];
        if (typeof layanan === 'string') {
          try { layanan = JSON.parse(layanan); } catch { layanan = []; }
        }
        if (Array.isArray(layanan)) {
           layanan.forEach((l: any) => {
              if (l && l.pihak) {
                 set.add(l.pihak.trim());
              }
           });
        }
     });
     return Array.from(set);
  };
  
  const shippings = getShippingMethods();

  if ((!Array.isArray(methods) || methods.length === 0) && shippings.length === 0) return null;

  const paymentLogos: Record<string, string> = {
    'BCA': '/images/dummy/bank/bca.png',
    'Mandiri': '/images/dummy/bank/mandiri.png',
    'BRI': '/images/dummy/bank/bri.png',
    'BNI': '/images/dummy/bank/bni.png',
    'BSI': '/images/dummy/bank/bsi.png',
    'BJB': '/images/dummy/bank/bjb.png',
    'CIMB': '/images/dummy/bank/cimb.png',
    'Neo': '/images/dummy/bank/neo.png',
    'Seabank': '/images/dummy/bank/seabank.png',
    'OVO': '/images/dummy/ewallet/ovo.png',
    'Gopay': '/images/dummy/ewallet/gopay.png',
    'Dana': '/images/dummy/ewallet/dana.png',
    'Shopee': '/images/dummy/ewallet/shopeepay.png', 
    'Qris': '/images/dummy/ewallet/qris.png',
    'QRIS': '/images/dummy/ewallet/qris.png',
    'Tunai': 'https://cdn-icons-png.flaticon.com/512/2489/2489756.png'
  };

  const getLogo = (providerStr: string) => {
    if (!providerStr) return null;
    const lower = providerStr.toLowerCase();
    for (const [key, logo] of Object.entries(paymentLogos)) {
      if (lower.includes(key.toLowerCase())) {
        return logo;
      }
    }
    return null;
  };

  const shippingLogos: Record<string, string> = {
    'JNE': '/images/dummy/pengiriman/jne.png',
    'J&T': '/images/dummy/pengiriman/j&t.png',
    'JNT': '/images/dummy/pengiriman/j&t.png',
    'Sicepat': '/images/dummy/pengiriman/sicepat.png',
    'Pos': '/images/dummy/pengiriman/pos.png',
    'Anteraja': '/images/dummy/pengiriman/anteraja.png',
    'Gosend': '/images/dummy/pengiriman/gosend.png',
    'Gojek': '/images/dummy/pengiriman/gosend.png'
  };

  const getShippingLogo = (providerStr: string) => {
    if (!providerStr) return null;
    const lower = providerStr.toLowerCase();
    
    // Check for "Toko" or "Kurir Toko"
    if (lower.includes('toko')) {
      return toko?.logo || toko?.image || toko?.images?.[0] || '/images/purwakita-logo-icon-brown.png';
    }
    // Check for "User" or "Ambil Sendiri" / "Pickup"
    if (lower.includes('user') || lower.includes('ambil sendiri') || lower.includes('pickup') || lower.includes('pembeli')) {
      return '/images/purwakita-logo-icon-brown.png';
    }

    for (const [key, logo] of Object.entries(shippingLogos)) {
      if (lower.includes(key.toLowerCase())) {
        return logo;
      }
    }
    return null;
  };

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16 flex flex-col gap-10">
      
      {Array.isArray(methods) && methods.length > 0 && (
         <div className="w-full">
      {!hideTitle && (
            <div className="flex items-center gap-4 mb-6 md:mb-8">
               <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
                  <CreditCard size={22} className="opacity-90" />
               </div>
               <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Metode Pembayaran</h3>
            </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Metode Pembayaran</h4>
        </div>
      )}
            
            <div className="flex flex-wrap gap-3 md:gap-4">
              {methods.map((pm: any, idx: number) => {
                if (!pm) return null;
                const provider = typeof pm === 'string' ? pm : pm.provider;
                const logo = getLogo(provider);
                
                return (
                  <div key={idx} className="bg-white/80 backdrop-blur-sm border border-[#5C4C3C]/5 w-[110px] h-[48px] md:w-[130px] md:h-[54px] rounded-[1.25rem] shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 hover:border-[#5C4C3C]/20 flex items-center justify-center p-3 relative overflow-hidden group/pay transition-all duration-300">
                     {logo ? (
                       <img src={logo} alt={provider} className="w-full h-full object-contain aspect-[3/1] grayscale group-hover/pay:grayscale-0 transition-all duration-500 opacity-60 group-hover/pay:opacity-100 mix-blend-multiply" />
                     ) : (
                       <span className="font-bold text-slate-500 text-xs text-center uppercase tracking-wider">{provider || 'Tunai'}</span>
                     )}
                  </div>
                );
              })}
            </div>
         </div>
      )}

      {shippings.length > 0 && (
         <div className="w-full">
      {!hideTitle && (
            <div className="flex items-center gap-4 mb-6 md:mb-8">
               <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
                  <Truck size={22} className="opacity-90" />
               </div>
               <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Pengiriman</h3>
            </div>
      )}

      {hideTitle && (
        <div className="mb-4 mt-6">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Layanan Pengiriman</h4>
        </div>
      )}
            
            <div className="flex flex-wrap items-center gap-4 md:gap-5">
              {shippings.map((provider: string, idx: number) => {
                const logo = getShippingLogo(provider);
                const isExternal = logo && logo.includes('/images/dummy/pengiriman');
                
                if (isExternal) {
                   return (
                      <div key={`ship-${idx}`} className="w-[80px] md:w-[100px] aspect-[25/11] flex items-center justify-center shrink-0 relative group/ship hover:-translate-y-1 transition-transform duration-300">
                        <img 
                          src={logo} 
                          alt={provider} 
                          className="max-w-full max-h-full object-contain grayscale group-hover/ship:grayscale-0 transition-all duration-500 opacity-60 group-hover/ship:opacity-100 mix-blend-multiply" 
                          onError={(e) => {
                             (e.target as HTMLImageElement).style.display = 'none';
                             (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                          }}
                        />
                        <span className={`font-bold text-slate-400 text-[10px] md:text-xs text-center uppercase tracking-wider hidden`}>{provider}</span>
                      </div>
                   );
                }

                return (
                  <div key={`ship-${idx}`} className="bg-white/80 backdrop-blur-sm border border-[#5C4C3C]/5 w-24 h-16 md:w-28 md:h-20 rounded-[1.25rem] shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] flex items-center justify-center p-3 relative overflow-hidden group/ship hover:-translate-y-1 hover:border-[#5C4C3C]/20 transition-all duration-300">
                     {logo ? (
                       <img 
                         src={logo} 
                         alt={provider} 
                         className="max-w-full max-h-full object-contain grayscale group-hover/ship:grayscale-0 transition-all duration-500 opacity-60 group-hover/ship:opacity-100 mix-blend-multiply" 
                         onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                            (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                         }}
                       />
                     ) : null}
                     <span className={`font-bold text-slate-500 text-[10px] md:text-xs text-center uppercase tracking-wider ${logo ? 'hidden' : ''}`}>{provider}</span>
                  </div>
                );
              })}
            </div>
         </div>
      )}
      
    </div>
  );
}
