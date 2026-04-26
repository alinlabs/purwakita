import React, { useState } from 'react';
import { BedDouble, Users, CheckSquare } from 'lucide-react';
import ResponsiveModal from '../../../components/DetailPages/shared/ResponsiveModal';
import { formatRupiah } from '../../../lib/utils';

// Help parse JSON strings if data array is incorrectly formatted
const parseKamar = (data: any) => {
  if (Array.isArray(data)) return data;
  if (typeof data === 'string') {
    try {
      const cleaned = data.replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t");
      return JSON.parse(cleaned);
    } catch(e) {
      return [];
    }
  }
  return [];
};

const extractPriceNumber = (priceVal: any) => {
  if (typeof priceVal === 'number') return priceVal;
  if (!priceVal) return 0;
  const match = String(priceVal).replace(/\D/g, '');
  return match ? parseInt(match, 10) : 0;
};

interface SectionDaftarKamarProps {
  hideTitle?: boolean;
  penginapan: any;
}

export default function SectionDaftarKamar({ penginapan, hideTitle = true }: SectionDaftarKamarProps) {
  const [selectedKamar, setSelectedKamar] = useState<any>(null);
  const daftarKamar = parseKamar(penginapan.kamar || []);
  
  if (daftarKamar.length === 0) return null;

  return (
    <>
      <div className="relative group transition-all duration-500 w-full mb-6 lg:mb-12">
      {!hideTitle && (
        <div className="flex items-center gap-4 mb-6 md:mb-8">
           <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
              <BedDouble size={22} className="opacity-90"/>
           </div>
           <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Koleksi Kamar</h3>
        </div>
      )}

      {hideTitle && (
        <div className="mb-4 mt-8 lg:mt-0">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Pilih Kamar</h4>
        </div>
      )}
        
        <div className="flex flex-col gap-5 md:gap-6">
          {daftarKamar.map((kamar: any, idx: number) => {
            const hp = Number(kamar.harga_promo) || 0;
            const hn = Number(kamar.harga_normal) || 0;
            const ketersediaan = kamar.ketersediaan || [];
            const photoUrl = kamar.gambar?.[0] || kamar.foto || kamar.image;
            
            return (
              <div 
                key={idx} 
                onClick={() => setSelectedKamar(kamar)}
                className="bg-white border border-[#5C4C3C]/5 hover:border-[#5C4C3C]/30 text-left rounded-[1.5rem] overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_15px_40px_rgb(0,0,0,0.08)] flex flex-col md:flex-row group transition-all duration-300 cursor-pointer"
              >
                 
                {/* Foto Kamar */}
                {photoUrl ? (
                  <div className="w-full md:w-[30%] lg:w-[35%] h-56 md:h-auto shrink-0 relative overflow-hidden bg-slate-100 p-2 md:p-3">
                    <img 
                      src={photoUrl} 
                      alt={kamar.nama || kamar.name} 
                      className="w-full h-full object-cover rounded-[1rem] transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                ) : (
                   <div className="w-full md:w-[30%] lg:w-[35%] h-56 md:h-auto shrink-0 bg-slate-50 flex items-center justify-center border-r border-[#5C4C3C]/5">
                     <BedDouble className="text-slate-300" size={48} />
                   </div>
                )}

                {/* Info Kamar */}
                <div className="p-5 md:p-6 lg:p-7 flex-1 flex flex-col justify-between w-full">
                  <div>
                     <h4 className="text-[18px] md:text-xl font-bold text-slate-800 tracking-tight mb-3 group-hover:text-[#D94F3D] transition-colors">{kamar.nama || kamar.name}</h4>
                     
                     <div className="flex flex-wrap items-center gap-2 mb-4">
                       {/* Ketersediaan Mapped here */}
                     </div>
                     
                     {kamar.deskripsi && (
                         <p className="text-[14px] md:text-[15px] font-medium text-slate-500 mb-4 line-clamp-2 md:line-clamp-3 leading-relaxed">{kamar.deskripsi}</p>
                     )}

                     {ketersediaan.length > 0 && (
                       <div className="mb-6 flex flex-wrap gap-x-5 gap-y-2.5 text-[14px] text-slate-600">
                         {ketersediaan.slice(0, 4).map((f: string, i: number) => (
                             <span key={i} className="flex items-center gap-2 text-sm font-medium">
                               <CheckSquare size={16} className="text-[#5C4C3C] opacity-80" /> 
                               <span className="text-[13px] md:text-[14px] text-slate-600 capitalize">{f}</span>
                             </span>
                         ))}
                       </div>
                     )}
                  </div>

                  {/* Harga Container di ujung bawah */}
                  <div className="mt-auto pt-5 border-t border-[#5C4C3C]/5 flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
                    <div className="flex flex-col">
                       <span className="text-[11px] md:text-xs text-slate-400 font-bold tracking-wider uppercase mb-1">Harga per malam</span>
                       <div className="flex items-baseline gap-2.5">
                         <span className="text-xl md:text-2xl font-black text-[#5C4C3C] tracking-tight">{formatRupiah(hp)}</span>
                         {hn > hp && (
                           <span className="text-[13px] md:text-[14px] font-medium text-slate-400 line-through decoration-red-400/50">{formatRupiah(hn)}</span>
                         )}
                       </div>
                    </div>
                    
                    <button className="hidden md:flex bg-slate-50 hover:bg-[#5C4C3C] text-[#5C4C3C] hover:text-white border border-[#5C4C3C]/20 transition-all font-bold px-5 py-2.5 rounded-[1rem] text-sm items-center gap-2 group-hover:bg-[#5C4C3C] group-hover:text-white">
                      Pesan
                    </button>
                  </div>

                </div>
              </div>
          )})}
        </div>
      </div>

      <ResponsiveModal 
        isOpen={!!selectedKamar} 
        onClose={() => setSelectedKamar(null)}
        title={selectedKamar?.nama || selectedKamar?.name || "Detail Kamar"}
        maxWidth="max-w-2xl"
      >
        {selectedKamar && (() => {
           const hp = Number(selectedKamar.harga_promo) || 0;
           const hn = Number(selectedKamar.harga_normal) || 0;
           const ketersediaan = selectedKamar.ketersediaan || [];
           const photoUrl = selectedKamar.gambar?.[0] || selectedKamar.foto || selectedKamar.image;
           
           return (
          <div className="flex flex-col gap-6">
             {/* Large Image */}
             {photoUrl && (
               <img 
                 src={photoUrl} 
                 alt={selectedKamar.nama || selectedKamar.name} 
                 className="w-full h-48 md:h-64 object-cover rounded-2xl"
               />
             )}
             
             {/* Deskripsi */}
             {selectedKamar.deskripsi && (
               <div className="text-[15px] text-slate-600 leading-relaxed border-b border-slate-100 pb-6">
                 {selectedKamar.deskripsi}
               </div>
             )}
             
             {/* Fasilitas Lengkap */}
             {ketersediaan.length > 0 && (
               <div>
                 <h4 className="font-bold text-slate-900 mb-4">Fasilitas & Ketersediaan Kamar</h4>
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2">
                   {ketersediaan.map((f: string, idx: number) => (
                     <div key={idx} className="flex items-start gap-2">
                        <CheckSquare size={16} className="text-[#5C4C3C] mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-slate-600">{f}</span>
                     </div>
                   ))}
                 </div>
               </div>
             )}

             {/* Booking Info Box */}
             <div className="bg-[#5C4C3C]/5 border border-[#5C4C3C]/10 p-5 rounded-[1.25rem] flex flex-col md:flex-row items-center justify-between gap-4 mt-2">
               <div>
                  <p className="text-[12px] text-slate-500 font-bold uppercase tracking-wider mb-1">Mulai Dari</p>
                  <div className="flex items-center gap-2.5">
                     <span className="text-2xl font-black text-[#5C4C3C] tracking-tight">{formatRupiah(hp)}</span>
                     {hn > hp && (
                        <span className="text-[14px] text-slate-400 font-medium line-through decoration-red-400/50">{formatRupiah(hn)}</span>
                     )}
                     <span className="text-[13px] text-slate-500 font-medium">/ malam</span>
                  </div>
               </div>
               
               <button 
                  onClick={() => alert("Fitur reservasi langsung akan segera hadir")}
                  className="w-full md:w-auto px-8 py-3.5 bg-gradient-to-r from-[#5C4C3C] to-[#4A3D30] hover:to-[#3A2F25] text-white font-bold rounded-[1.25rem] shadow-[0_8px_20px_rgba(92,76,60,0.2)] hover:shadow-[0_12px_25px_rgba(92,76,60,0.3)] transition-all duration-300 whitespace-nowrap hover:-translate-y-0.5 active:translate-y-0"
               >
                 Pesan Kamar Ini
               </button>
             </div>
          </div>
        )})()}
      </ResponsiveModal>
    </>
  );
}
