const fs = require('fs');
const content = `import React, { useState, useEffect } from 'react';
import ResponsiveModal from './ResponsiveModal';
import { Star } from 'lucide-react';
import { cn } from '../../../lib/utils';
import { motion } from 'motion/react';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemName?: string;
  itemImage?: string;
  onSubmit?: (rating: number, review: string) => void;
}

export default function ReviewModal({ isOpen, onClose, itemName, itemImage, onSubmit }: ReviewModalProps) {
  const [rating, setRating] = useState<number>(0);
  const [reviewText, setReviewText] = useState('');

  const handleClose = () => {
    setRating(0);
    setReviewText('');
    onClose();
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      alert("Pilih rating bintang terlebih dahulu.");
      return;
    }
    if (onSubmit) {
      onSubmit(rating, reviewText);
    } else {
      alert(\`Review disubmit! Rating: \${rating}, Keterangan: \${reviewText}\`);
    }
    handleClose();
  }

  const getRatingText = (val: number) => {
    if (val === 0) return "Geser untuk menilai";
    if (val <= 1.5) return "Sangat Buruk";
    if (val <= 2.5) return "Buruk";
    if (val <= 3.5) return "Cukup";
    if (val <= 4.5) return "Baik";
    return "Sangat Baik";
  }

  const getRatingColor = (val: number) => {
    if (val <= 1.5) return "text-red-500";
    if (val <= 2.5) return "text-orange-500";
    if (val <= 3.5) return "text-amber-500";
    if (val <= 4.5) return "text-green-500";
    return "text-emerald-500";
  }

  return (
    <ResponsiveModal isOpen={isOpen} onClose={handleClose} title="Tulis Ulasan">
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 -mt-2">
        {/* Visual Item Info */}
        {(itemName || itemImage) && (
           <div className="flex items-center gap-4 bg-slate-50 border border-slate-100 p-3 rounded-2xl">
             {itemImage ? (
               <img src={itemImage} alt={itemName || "Item"} className="w-16 h-16 rounded-xl object-cover shadow-sm bg-white" />
             ) : (
               <div className="w-16 h-16 rounded-xl bg-slate-200 animate-pulse flex-shrink-0" />
             )}
             <div className="flex-1 min-w-0">
               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Mengulas</p>
               <p className="text-sm md:text-base font-bold text-slate-800 line-clamp-2 leading-tight">{itemName}</p>
             </div>
           </div>
        )}
        
        {/* Rating Interaction */}
        <div className="flex flex-col items-center gap-4 bg-white border border-slate-100 shadow-sm p-6 rounded-3xl relative overflow-hidden">
          {/* Subtle background glow based on rating */}
          <div className={cn("absolute inset-0 opacity-5 blur-2xl transition-colors duration-500", rating > 0 ? getRatingColor(rating).replace('text-', 'bg-') : 'bg-transparent')} />

          <div className="text-sm font-extrabold text-slate-800 uppercase tracking-widest relative z-10">Penilaian Anda</div>
          
          <div className="flex items-center gap-2 relative z-10">
            {[1, 2, 3, 4, 5].map((star) => {
              const fullVal = Math.max(0, Math.min(1, rating - (star - 1)));
              return (
                 <div
                   key={star}
                   className="relative w-10 h-10 md:w-12 md:h-12 cursor-pointer transition-transform hover:scale-110 active:scale-95"
                   onClick={() => setRating(star)}
                 >
                   <Star 
                     size={48} 
                     className="w-full h-full text-slate-200 absolute top-0 left-0" 
                     strokeWidth={1.5}
                   />
                   <div 
                     className="absolute top-0 left-0 overflow-hidden h-full transition-all duration-300 pointer-events-none" 
                     style={{ width: \`\${fullVal * 100}%\` }}
                   >
                     <Star 
                       size={48} 
                       className={cn("w-full h-full fill-amber-400 text-amber-400 transition-colors duration-300", getRatingColor(rating))} 
                       strokeWidth={1.5}
                     />
                   </div>
                 </div>
              );
            })}
          </div>

          <motion.div 
            key={rating}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn("text-lg font-black tracking-wide transition-colors duration-300 relative z-10", rating > 0 ? getRatingColor(rating) : "text-slate-400")}
          >
            {getRatingText(rating)} {rating > 0 && <span className="ml-1 opacity-70">({rating.toFixed(1)})</span>}
          </motion.div>

          {/* Slider */}
          <div className="w-full px-4 mt-2 relative z-10">
             <input 
               type="range"
               min="0"
               max="5"
               step="0.1"
               value={rating}
               onChange={(e) => setRating(parseFloat(e.target.value))}
               className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
             />
             <div className="flex justify-between mt-2 px-1">
                <span className="text-xs font-bold text-slate-400">0.0</span>
                <span className="text-xs font-bold text-slate-400">5.0</span>
             </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
           <label htmlFor="review" className="text-sm font-bold text-slate-800 ml-1">Bagikan Pengalaman Anda (Opsional)</label>
           <textarea 
             id="review"
             rows={4}
             placeholder="Tulis ulasan, komentar, atau umpan balik Anda di sini dengan detail..."
             value={reviewText}
             onChange={(e) => setReviewText(e.target.value)}
             className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500/50 bg-slate-50 hover:bg-slate-50/50 text-slate-700 placeholder:text-slate-400 resize-none transition-all shadow-sm"
           />
        </div>

        <button 
          type="submit"
          className="w-full py-4 bg-slate-900 text-white font-black tracking-wide rounded-2xl shadow-[0_8px_20px_rgb(15,23,42,0.15)] hover:-translate-y-0.5 hover:shadow-[0_12px_25px_rgb(15,23,42,0.25)] active:translate-y-0 transition-all mt-4 mb-2 md:mb-0"
        >
          Kirim Ulasan Anda
        </button>
      </form>
    </ResponsiveModal>
  );
}
`;
fs.writeFileSync('src/components/DetailPages/shared/ReviewModal.tsx', content);
