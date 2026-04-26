import React from 'react';
import { Search, Store, X } from 'lucide-react';
import { cn } from '../../../../lib/utils';
import { useSearchToggle } from '../../../../hooks/useSearchToggle';
import { motion, AnimatePresence } from 'motion/react';

interface SectionFilterTokoProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
}

export default function SectionFilterToko({ searchQuery, setSearchQuery }: SectionFilterTokoProps) {
  const { isVisible, setIsVisible } = useSearchToggle();

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="pt-2 pb-2 z-10 sticky top-[64px] md:top-[80px] bg-white/95 backdrop-blur-md border-b border-slate-200/50 shadow-sm overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-purwa-green/10 text-purwa-green flex items-center justify-center flex-shrink-0">
                <Store size={20} />
              </div>
              <div className="relative flex-1">
                <input 
                  type="text" 
                  placeholder="Cari nama toko atau penjual..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-100 border-none rounded-full py-2.5 pl-10 pr-10 text-sm focus:outline-none focus:ring-0 transition-all text-slate-700"
                  autoFocus
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setIsVisible(false);
                  }} 
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
