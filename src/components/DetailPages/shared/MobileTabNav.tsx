import React from 'react';
import { cn } from '../../../lib/utils';
import { motion } from 'motion/react';

interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  className?: string;
}

interface MobileTabNavProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
}

export default function MobileTabNav({ tabs, activeTab, onChange }: MobileTabNavProps) {
  return (
    <div className="sticky top-[64px] lg:top-[80px] z-30 w-full bg-transparent lg:shadow-none pt-2">
      <div className="w-full overflow-x-auto hide-scrollbar relative z-10 mx-auto px-4 lg:px-0">
        <div className="flex flex-nowrap lg:py-0 bg-transparent min-w-full lg:w-full w-max mx-auto max-w-7xl justify-between border-b border-slate-200">
          {tabs.map((tab) => {
             const isActive = activeTab === tab.id;
             return (
               <button
                 key={tab.id}
                 onClick={() => onChange(tab.id)}
                 className={cn(
                   "relative flex-shrink-0 flex-1 flex items-center justify-center gap-2 pb-3 px-3 lg:px-2 text-[14px] lg:text-[15px] font-semibold transition-all group outline-none whitespace-nowrap",
                   "border-b-2 -mb-[1px]",
                   !isActive && "text-slate-500 border-transparent hover:text-[#5C4C3C] hover:border-slate-300",
                   isActive && "text-[#5C4C3C] border-[#5C4C3C]",
                   tab.className
                 )}
               >
                 <span className={cn(
                  "relative z-10 flex items-center justify-center transition-colors duration-300",
                  !isActive && "text-slate-500 group-hover:text-[#5C4C3C]",
                  isActive && "text-[#5C4C3C]"
                 )}>
                   {tab.icon}
                 </span>
                 
                 <span className="relative z-10">{tab.label}</span>
               </button>
             );
          })}
        </div>
      </div>
    </div>
  );
}
