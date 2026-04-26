import { Store, User } from 'lucide-react';
import { cn } from '../../../lib/utils';

interface ProfileHeaderProps {
  isBusinessMode: boolean;
  storeInfo: { name: string };
  personalInfo: { name: string };
  tabs: string[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function HeaderProfil({
  isBusinessMode,
  storeInfo,
  personalInfo,
  tabs,
  activeTab,
  setActiveTab
}: ProfileHeaderProps) {
  return (
    <div className={cn(
      "pt-6 pb-2 px-4 md:px-8 shadow-sm md:shadow-none md:border-b transition-colors duration-500 md:max-w-3xl md:mx-auto w-full md:rounded-b-2xl relative",
      isBusinessMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-100"
    )}>
      {isBusinessMode && (
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      )}
      <div className="flex items-center gap-4 mb-6 relative z-10">
        <div className="relative shrink-0">
          <img src={isBusinessMode ? "https://images.unsplash.com/photo-1556740714-a8395b3bf30f?q=80&w=150&auto=format&fit=crop" : "https://i.pravatar.cc/150?u=user"} alt="User" className="w-20 h-20 rounded-full object-cover border-2 border-white shadow-md relative z-10 transition-all duration-300" />
          <div className={cn("absolute inset-0 rounded-full scale-[1.12] z-0 transition-colors duration-300", isBusinessMode ? "bg-amber-400" : "bg-purwa-green")}></div>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={cn("font-bold text-xl truncate", isBusinessMode ? "text-white" : "text-slate-800")}>{isBusinessMode ? storeInfo.name : personalInfo.name}</h3>
          <span className={cn(
            "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold mt-1.5 uppercase tracking-wider",
            isBusinessMode ? "bg-amber-500/20 text-amber-400 border border-amber-500/20" : "bg-purwa-green/10 text-purwa-green border border-purwa-green/10"
          )}>
            {isBusinessMode ? <Store size={10} /> : <User size={10} />}
            {isBusinessMode ? "Merchant Bisnis" : "Akun Personal"}
          </span>
        </div>
      </div>

      {/* Scrollable Tabs */}
      <div className="flex overflow-x-auto hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0 relative z-10">
        <div className="flex gap-2 pb-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors cursor-pointer",
                activeTab === tab 
                  ? (isBusinessMode ? "bg-amber-500 text-slate-900 shadow-sm" : "bg-purwa-green text-white shadow-sm") 
                  : (isBusinessMode ? "bg-slate-700/50 text-slate-300 hover:bg-slate-700" : "bg-slate-100 text-slate-600 hover:bg-slate-200")
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
