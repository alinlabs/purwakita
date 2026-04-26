import React from 'react';
import { AlignLeft, Sparkles } from 'lucide-react';

interface SectionDeskripsiLifestyleProps {
  hideTitle?: boolean;
  data: any;
  showOnly?: 'description' | 'highlights';
}

export default function SectionDeskripsiLifestyle({ data, hideTitle = false, showOnly }: SectionDeskripsiLifestyleProps) {
  const deskripsi = data.description || data.desc || data.deskripsi;
  let highlights = data.highlights || data.sorotan || [];
  if (typeof highlights === 'string') {
    try {
      const parsed = JSON.parse(highlights);
      highlights = Array.isArray(parsed) ? parsed : [highlights];
    } catch {
      highlights = [highlights];
    }
  }

  if (!deskripsi && (!highlights || highlights.length === 0)) return null;

  const renderDescription = () => (
    <div className="w-full relative group transition-all duration-500">
      {!hideTitle && (
        <div className="flex items-center gap-4 mb-6 md:mb-8">
          <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <AlignLeft size={22} className="opacity-90" />
          </div>
          <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Tentang Layanan</h3>
        </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Detail Aktivitas</h4>
        </div>
      )}
      
      <div className="bg-white/80 backdrop-blur-sm border border-[#5C4C3C]/5 p-6 md:p-8 rounded-[1.5rem] shadow-[0_4px_20px_rgb(0,0,0,0.02)] prose prose-slate max-w-none flex-1 hover:shadow-[0_12px_30px_rgb(0,0,0,0.04)] transition-all duration-300">
        <div className="text-[#4A5D4E]/80 font-medium leading-[1.8] whitespace-pre-wrap text-[15px] md:text-[16px] m-0">
          {deskripsi}
        </div>
      </div>
    </div>
  );

  const renderHighlights = () => (
    <div className="w-full relative group transition-all duration-500">
      {!hideTitle && (
        <div className="flex items-center gap-4 mb-6 md:mb-8">
          <div className="w-12 h-12 rounded-[1rem] bg-[#D94F3D]/10 text-[#D94F3D] flex items-center justify-center shadow-sm flex-shrink-0">
            <Sparkles size={22} className="opacity-90"/>
          </div>
          <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Sorotan Utama</h3>
        </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#D94F3D]/60">Highlights</h4>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 md:gap-4">
        {highlights.map((hlt: any, idx: number) => {
          const text = typeof hlt === 'string' ? hlt : (hlt.text || hlt.title || hlt.nama);
          if (!text) return null;
          return (
            <div key={idx} className="flex items-start gap-4 p-5 md:p-6 rounded-[1.5rem] bg-white border border-[#5C4C3C]/5 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] hover:border-[#5C4C3C]/20 transition-all duration-300 group/card">
              <div className="w-8 h-8 rounded-[1rem] bg-[#5C4C3C]/5 text-[#D94F3D] flex items-center justify-center shrink-0 group-hover/card:bg-[#5C4C3C]/10 transition-colors mt-0.5">
                <svg className="w-4 h-4 md:w-5 md:h-5 opacity-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-[14px] md:text-[15px] text-[#4A5D4E] font-semibold leading-relaxed tracking-tight">{text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );

  if (showOnly === 'description') return renderDescription();
  if (showOnly === 'highlights') return renderHighlights();

  return (
    <div className="relative w-full flex flex-col gap-10 md:gap-14">
      {deskripsi && renderDescription()}
      {highlights && highlights.length > 0 && renderHighlights()}
    </div>
  );
}
