import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Lock, Unlock, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../../lib/utils';

interface VoucherModalProps {
  isOpen: boolean;
  onClose: () => void;
  voucher: any; // Allow wide range, will extract common fields
}

export default function VoucherModal({ isOpen, onClose, voucher }: VoucherModalProps) {
  const [revealed, setRevealed] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Scroll lock mechanism
  useEffect(() => {
    if (isOpen) {
      document.documentElement.classList.add('no-scroll');
    } else {
      document.documentElement.classList.remove('no-scroll');
      setRevealed(false);
    }
    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, [isOpen]);

  const handleClaim = () => {
    if (revealed || !voucher) return;
    
    setRevealed(true);
    
    const actualCode = voucher.kode_voucher || voucher.code_voucher || voucher.code || `VCR-${voucher.id_voucher || 'XYZ'}`;
    navigator.clipboard.writeText(actualCode);
    
    setShowToast(true);
    
    setTimeout(() => {
      setShowToast(false);
      onClose();
    }, 2000);
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && voucher && (
        <div className="fixed inset-0 flex items-end md:items-center justify-center z-[9999] pointer-events-none">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm pointer-events-auto"
          />
          
          <motion.div 
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative bg-[#cc0000] text-white w-full md:max-w-md md:rounded-[2rem] rounded-t-[2rem] pointer-events-auto flex flex-col shadow-2xl max-h-[85vh] h-auto overflow-hidden"
          >
            {/* Header */}
            <div className="p-5 md:p-6 flex items-center justify-between sticky top-0 shrink-0 z-10 bg-[#cc0000]">
               <h3 className="text-xl md:text-2xl font-black italic tracking-wider">VOUCHER</h3>
               <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors">
                 <X size={20} className="text-white" />
               </button>
            </div>
            
            <div className="px-6 pb-6 overflow-y-auto flex-1 flex flex-col gap-5 md:gap-6 hide-scrollbar relative">
               <div className="text-center pt-2 pb-2">
                 <span className="inline-block bg-[#ffcc00] text-[#cc0000] px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-3">
                   Satu Langkah Lagi
                 </span>
                 <h4 className="text-2xl md:text-3xl font-black leading-tight mb-2">{voucher.judul || voucher.title || 'Voucher Spesial'}</h4>
                 <p className="text-[#ffcc00] text-3xl md:text-4xl font-extrabold">
                   {typeof (voucher.potongan || voucher.discount) === 'number' ? `Rp ${(voucher.potongan || voucher.discount).toLocaleString('id-ID')}` : (voucher.potongan || voucher.discount) || ''}
                 </p>
               </div>
               
               {voucher.deskripsi && (
                 <div className="bg-white/10 rounded-2xl p-5 border border-white/20">
                   <p className="text-[#ffcc00] text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
                      Deskripsi
                   </p>
                   <p className="text-white/90 font-medium leading-relaxed text-sm">{voucher.deskripsi}</p>
                 </div>
               )}
               
               {voucher.syarat && (
                 <div className="bg-white/10 rounded-2xl p-5 border border-white/20">
                   <p className="text-[#ffcc00] text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
                      Syarat & Ketentuan
                   </p>
                   <p className="text-white/90 font-medium leading-relaxed text-sm">
                     {Array.isArray(voucher.syarat) ? voucher.syarat.join(', ') : voucher.syarat}
                   </p>
                 </div>
               )}
            </div>
            
            {/* Footer Area with Reveal */}
            <div className="p-6 bg-black/20 shrink-0 pb-safe">
               <div className="relative mb-4">
                  <div className="w-full bg-white/10 border-2 border-dashed border-white/40 h-16 rounded-xl flex items-center justify-center overflow-hidden relative">
                     <AnimatePresence mode="wait">
                       {!revealed ? (
                         <motion.div 
                           key="hidden"
                           initial={{ opacity: 0 }}
                           animate={{ opacity: 1 }}
                           exit={{ opacity: 0 }}
                           className="flex items-center gap-2 text-white/50 font-mono text-2xl tracking-[0.5em]"
                         >
                           <Lock size={20} className="mr-2 opacity-70 tracking-normal" />
                           ••••••••
                         </motion.div>
                       ) : (
                         <motion.div 
                           key="revealed"
                           initial={{ opacity: 0, scale: 0.8 }}
                           animate={{ opacity: 1, scale: 1 }}
                           className="flex items-center gap-3 text-[#ffcc00] font-mono text-xl md:text-2xl font-bold tracking-widest"
                         >
                           <Unlock size={24} />
                           {voucher.kode_voucher || voucher.code_voucher || voucher.code || `VCR-${voucher.id_voucher || 'XYZ'}`}
                         </motion.div>
                       )}
                     </AnimatePresence>
                  </div>
               </div>
               <button 
                 disabled={revealed}
                 className={cn(
                   "w-full py-4 rounded-xl font-bold text-lg md:text-xl transition-all shadow-lg flex items-center justify-center gap-2",
                   revealed 
                   ? "bg-emerald-500 text-white shadow-emerald-500/30" 
                   : "bg-[#ffcc00] hover:bg-[#ffdb4d] text-[#cc0000] shadow-[#ffcc00]/20"
                 )}
                 onClick={handleClaim}
               >
                 {revealed ? "Klaim Berhasil!" : "Klaim Voucher"}
               </button>
            </div>
          </motion.div>

          {/* Floating Toast Notification */}
          <AnimatePresence>
            {showToast && (
              <motion.div 
                initial={{ opacity: 0, y: -50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.9 }}
                className="fixed top-1/4 md:top-10 flex items-center gap-3 bg-[#ffcc00] text-[#cc0000] px-8 py-4 rounded-full shadow-[0_20px_50px_rgba(204,0,0,0.4)] z-[10000] font-black tracking-wide border-[3px] border-white/40 text-lg md:text-xl"
              >
                 <CheckCircle size={24} className="shrink-0 drop-shadow-sm" />
                 <span>Kode Berhasil Disalin!</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
