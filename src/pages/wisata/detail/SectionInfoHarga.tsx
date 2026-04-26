import { motion } from 'motion/react';
import React from 'react';
import { Ticket, CalendarDays, Users, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface SectionInfoHargaProps {
  hideTitle?: boolean;
  wisata: any;
}

export default function SectionInfoHarga({ wisata, hideTitle = true }: SectionInfoHargaProps) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const harga = wisata.price || wisata.harga_tiket;
  const hargaPromo = wisata.originalPrice || wisata.harga_promo;
  
  if (!harga && !hargaPromo) return null;

  const isGratis = String(harga).toLowerCase() === 'gratis' || harga === '0' || harga === 0;

  const handleBooking = () => {
    // Demo behavior
    alert('Fungsionalitas pesanan berlanjut...');
  };

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-6 md:p-8 shadow-[0_8px_40px_rgb(0,0,0,0.06)] border border-white/80 relative overflow-hidden group hover:shadow-[0_20px_50px_rgb(0,0,0,0.08)] transition-all duration-500">
      {/* Decorative top flair Premium */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-400 opacity-90"></div>
      
      {/* Background glow */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-100/50 rounded-full blur-[50px] group-hover:bg-emerald-200/50 transition-colors duration-700 pointer-events-none -z-10"></div>
      
      <p className="text-slate-400 font-bold mb-2 uppercase tracking-[0.2em] text-[10px]">Harga Mulai</p>
      
      <div className="flex items-end gap-3 mb-6">
         {isGratis ? (
            <p className="text-4xl lg:text-5xl font-extrabold text-emerald-600 tabular-nums tracking-tight tracking-tighter">Gratis</p>
         ) : (
            <div className="flex flex-col">
               {hargaPromo && (
                  <p className="text-sm font-semibold text-slate-400 line-through decoration-slate-300 decoration-2">{typeof hargaPromo === 'number' ? `Rp ${hargaPromo.toLocaleString('id-ID')}` : hargaPromo}</p>
               )}
               <p className="text-4xl lg:text-5xl font-extrabold text-slate-900 tabular-nums tracking-tight">
                  {typeof harga === 'number' ? `Rp ${harga.toLocaleString('id-ID')}` : harga}
               </p>
            </div>
         )}
         {!isGratis && <span className="text-slate-500 font-semibold mb-2">/ org</span>}
      </div>

      <div className="space-y-3 mb-8">
         {/* Form Mockup */}
         <div className="flex items-center gap-4 p-4 rounded-[1.25rem] border border-slate-200/50 bg-white shadow-sm hover:border-emerald-300 hover:shadow-md cursor-pointer transition-all duration-300 group/input">
            <div className="w-12 h-12 rounded-2xl bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
               <CalendarDays size={18} className="text-slate-500 group-hover/input:text-emerald-600 transition-colors" />
            </div>
            <div className="flex flex-col">
               <span className="text-xs text-slate-500 font-semibold tracking-wide uppercase">Pilih Tanggal</span>
               <span className="text-sm font-bold text-slate-800">Tentukan jadwal</span>
            </div>
         </div>
         <div className="flex items-center gap-4 p-4 rounded-[1.25rem] border border-slate-200/50 bg-white shadow-sm hover:border-emerald-300 hover:shadow-md cursor-pointer transition-all duration-300 group/input">
            <div className="w-12 h-12 rounded-2xl bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
               <Users size={18} className="text-slate-500 group-hover/input:text-emerald-600 transition-colors" />
            </div>
            <div className="flex flex-col">
               <span className="text-xs text-slate-500 font-semibold tracking-wide uppercase">Tamu</span>
               <span className="text-sm font-bold text-slate-800">1 Dewasa</span>
            </div>
         </div>
      </div>

      <button 
         onClick={user ? handleBooking : () => navigate('/akun')}
         className="w-full py-4 rounded-[1.25rem] bg-slate-900 text-white font-bold text-base md:text-lg shadow-xl hover:shadow-2xl hover:shadow-slate-900/20 hover:-translate-y-1 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2"
      >
        <Ticket size={20} />
        {user ? 'Pemesanan Eksklusif' : 'Masuk untuk Memesan'}
      </button>

      <div className="flex justify-center items-center gap-2 mt-5 text-[11px] font-semibold text-slate-500">
         <ShieldCheck size={14} className="text-emerald-500" />
         <span>Transaksi Aman & Terverifikasi</span>
      </div>
    </div>
  );
}
