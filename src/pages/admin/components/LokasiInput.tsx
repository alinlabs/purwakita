import React from 'react';
import { Map } from 'lucide-react';

export const LokasiInput = ({ value, onChange }: { value: any, onChange: (val: any) => void }) => {
  const url = typeof value === 'string' ? value : '';

  // Extract src if it's an iframe embed code
  let iframeSrc = url;
  if (url.includes('<iframe') && url.includes('src="')) {
    const match = url.match(/src="([^"]+)"/);
    if (match) iframeSrc = match[1];
  }

  return (
    <div className="space-y-3 w-full mt-2">
      <div className="flex gap-2">
        <div className="w-10 h-10 shrink-0 bg-blue-50 text-blue-500 rounded-lg border border-blue-100 flex items-center justify-center">
          <Map size={20} />
        </div>
        <div className="flex-1">
          <input 
            type="text" 
            value={url} 
            onChange={(e) => onChange(e.target.value)} 
            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" 
            placeholder="URL Google Maps atau tag <iframe> embed..." 
          />
        </div>
      </div>
      
      {iframeSrc && (iframeSrc.includes('http') || iframeSrc.includes('www')) && (
        <div className="mt-3 w-full h-64 bg-slate-200 rounded-lg overflow-hidden border border-slate-300 shadow-inner relative">
          <iframe 
            src={iframeSrc} 
            className="w-full h-full border-0 absolute inset-0" 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade" 
          />
        </div>
      )}
    </div>
  );
};
