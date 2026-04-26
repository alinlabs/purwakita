import { Search, Filter, PenSquare, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { useSearchToggle } from '../../hooks/useSearchToggle';

interface FilterOption {
  label: string;
  icon: any;
  color: string;
  active: string;
}

interface FilterBarProps {
  showFilters: boolean;
  setShowFilters: (val: boolean) => void;
  activeFilter: string;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  setIsCreateOpen: (val: boolean) => void;
  filterOptions: FilterOption[];
  handleFilterClick: (label: string) => void;
  theme: string;
}

export function BilahFilter({
  showFilters, setShowFilters, activeFilter, searchQuery, setSearchQuery, 
  setIsCreateOpen, filterOptions, handleFilterClick, theme
}: FilterBarProps) {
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
                  showFilters || activeFilter ? "bg-purwa-blue text-white shadow-md" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                <Filter size={18} />
              </button>
              <div className="relative flex-1">
                <input 
                  type="text" 
                  placeholder="Cari postingan, penulis, atau topik..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-100 border-none rounded-full py-2.5 pl-10 pr-10 text-sm focus:outline-none focus:ring-0 transition-all cursor-text"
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
              <button 
                onClick={() => setIsCreateOpen(true)}
                className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all bg-purwa-blue text-white shadow-sm hover:scale-105 active:scale-95 theme-purwakarta:bg-[#5C4D42] theme-purwakarta:hover:bg-[#4a3e35]"
              >
                <PenSquare size={18} />
              </button>
            </div>
            
            <AnimatePresence>
              {showFilters && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 pb-2 pt-3">
                    {filterOptions.map(option => {
                      const isActive = activeFilter === option.label;
                      const isOtherActive = activeFilter !== '' && !isActive;
                      const isPurwa = theme === 'purwakarta';
                      return (
                      <button 
                        key={option.label}
                        onClick={() => handleFilterClick(option.label)}
                        className={cn(
                          "flex flex-row items-center justify-start p-3 rounded-2xl transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] border shadow-sm gap-3",
                          isActive 
                            ? isPurwa ? "bg-[#5C4D42] text-white border-transparent shadow-md ring-2 ring-offset-1 ring-[#5C4D42]/30" : `${option.active} border-transparent shadow-md ring-2 ring-offset-1 ring-${option.active.split('-')[1]}-500/30` 
                            : "bg-white border-slate-100 hover:bg-slate-50 hover:border-slate-200 text-slate-700",
                          isOtherActive && "opacity-50"
                        )}
                      >
                        <div className={cn(
                          "w-10 h-10 shrink-0 rounded-full flex items-center justify-center transition-colors duration-300",
                          isActive 
                            ? isPurwa ? "bg-white text-[#5C4D42]" : "bg-white/20" 
                            : option.color
                        )}>
                          <option.icon size={20} strokeWidth={2.5} />
                        </div>
                        <span className="text-xs sm:text-sm font-bold leading-tight truncate">{option.label}</span>
                      </button>
                    )})}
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
