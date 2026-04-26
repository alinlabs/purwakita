import React from 'react';
import { Search, Filter, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../../lib/utils';
import { useSearchToggle } from '../../../hooks/useSearchToggle';

interface SectionFilterGayaHidupProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  activeTab: string;
  setActiveTab: (val: string) => void;
  tabs: string[];
  showFilters: boolean;
  setShowFilters: (val: boolean) => void;
}

export default function SectionFilterGayaHidup({
  searchQuery,
  setSearchQuery,
  activeTab,
  setActiveTab,
  tabs,
  showFilters,
  setShowFilters
}: SectionFilterGayaHidupProps) {
  const { isVisible, setIsVisible } = useSearchToggle();

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="pt-2 pb-2 z-10 sticky top-[64px] md:top-[80px] bg-white/95 backdrop-blur-md border-b border-slate-200/50 shadow-sm overflow-hidden"
          style={{ width: '100vw', marginLeft: 'calc(50% - 50vw)' }}
        >
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex items-center gap-2 mb-2">
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  "flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95",
                  showFilters ? "bg-purwa-green text-white shadow-md" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                <Filter size={18} />
              </button>
              <div className="relative flex-1">
                <input 
                  type="text" 
                  placeholder="Cari Spa, Gym, Barbershop..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-100 border-none rounded-full py-2.5 pl-10 pr-10 text-sm focus:outline-none focus:ring-0 transition-all"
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

            <AnimatePresence>
              {showFilters && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-2 pt-1">
                    {tabs.map(tab => (
                      <button 
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={cn(
                          "flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all hover:scale-105 active:scale-95",
                          activeTab === tab 
                            ? "bg-purwa-green text-white shadow-sm" 
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        )}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
