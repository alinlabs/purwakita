import React from 'react';
import { ExternalLink, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

export default function TokoOnlineLinks({
  tokoOnlineData,
  activeDetailTab,
  isMobileOnly = false
}: {
  tokoOnlineData: any[];
  activeDetailTab?: string;
  isMobileOnly?: boolean;
}) {
  if (!tokoOnlineData || tokoOnlineData.length === 0) return null;

  if (activeDetailTab && activeDetailTab !== 'Semua' && activeDetailTab !== 'Informasi') {
    return null;
  }

  const title = "Toko Online";

  if (isMobileOnly) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="mb-6 block md:hidden"
      >
        <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
          <ShoppingBag className="text-slate-800" size={20} />
          {title}
        </h3>
        <div className="flex flex-col gap-3">
          {tokoOnlineData.map((item: any, idx: number) => (
            <a 
              key={idx} 
              href={item.link} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center justify-between p-4 rounded-xl bg-white border border-slate-200 shadow-sm hover:border-purwa-green hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg border bg-slate-50 border-slate-200 flex-shrink-0 group-hover:bg-purwa-green/10 group-hover:border-purwa-green/20 transition-colors">
                  <ShoppingBag className="text-slate-700 group-hover:text-purwa-green transition-colors" size={20} />
                </div>
                <h4 className="font-bold text-slate-800 text-sm">{item.label}</h4>
              </div>
              <ExternalLink size={16} className="text-slate-400 group-hover:text-purwa-green transition-colors" />
            </a>
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55 }}
      className="hidden md:flex flex-col w-full h-full"
    >
      <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
        <ShoppingBag className="text-slate-800" size={24} />
        {title}
      </h3>
      <div className="flex flex-wrap gap-3">
        {tokoOnlineData.map((item: any, idx: number) => (
          <a 
            key={idx} 
            href={item.link} 
            target="_blank" 
            rel="noreferrer"
            className="flex-1 min-w-[140px] max-w-full flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-purwa-green hover:shadow-md transition-all group"
          >
            <div className="flex items-center gap-3 truncate">
              <div className="p-2 rounded-xl border bg-slate-50 border-slate-200 flex-shrink-0 group-hover:bg-purwa-green/10 group-hover:border-purwa-green/20 transition-colors">
                <ShoppingBag className="text-slate-700 group-hover:text-purwa-green transition-colors" size={20} />
              </div>
              <h4 className="font-bold text-slate-800 text-sm truncate">{item.label}</h4>
            </div>
            <ExternalLink size={18} className="text-slate-400 group-hover:text-purwa-green transition-colors flex-shrink-0 ml-2" />
          </a>
        ))}
      </div>
    </motion.div>
  );
}
