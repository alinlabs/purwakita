import React from 'react';
import { CalendarDays, Clock, MapPin } from 'lucide-react';

interface SectionJadwalAgendaProps {
  hideTitle?: boolean;
  event: any;
}

export default function SectionJadwalAgenda({ event, hideTitle = true }: SectionJadwalAgendaProps) {
  // Try to parse schedule if available
  const schedule = event.eventSchedule || event.jadwal_acara || [];
  
  if (!schedule || schedule.length === 0) {
    return (
      <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
        <div className="flex items-center gap-4 mb-6 md:mb-8">
           <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
              <CalendarDays size={22} className="opacity-90"/>
           </div>
           <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Waktu Pelaksanaan</h3>
        </div>
      )}
      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Jadwal Acara</h4>
        </div>
      )}
        
        <div className="bg-white/80 backdrop-blur-sm rounded-[1.5rem] p-6 lg:p-8 flex items-center gap-5 border border-[#5C4C3C]/5 shadow-[0_4px_20px_rgb(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_12px_30px_rgb(0,0,0,0.04)]">
          <div className="w-14 h-14 rounded-full bg-[#5C4C3C]/10 flex flex-col justify-center items-center shrink-0 border border-[#5C4C3C]/20 text-[#D94F3D]">
             <CalendarDays size={24} />
          </div>
          <div className="flex flex-col">
            <p className="font-black text-[#3B4D3F] text-lg md:text-xl md:tracking-tight">{event.date || 'Tanggal belum diumumkan'}</p>
            <p className="text-[14px] md:text-[15px] text-[#4A5D4E]/80 font-medium">{event.time || 'Waktu belum diumumkan'}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 md:mb-10 lg:mb-16">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-[1rem] bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <CalendarDays size={22} className="opacity-90"/>
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-[#3B4D3F] tracking-tight">Rangkaian Acara</h3>
      </div>
      )}

      {hideTitle && (
        <div className="mb-4">
           <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#5C4C3C]/60">Agenda & Waktu</h4>
        </div>
      )}
      
      <div className="relative border-l-2 border-[#5C4C3C]/10 mx-2 ml-4 pl-6 md:ml-6 md:pl-10 space-y-8 md:space-y-10">
        {schedule.map((item: any, idx: number) => {
          const titleText = typeof item === 'string' ? item : (item?.title || item?.kegiatan || 'Sesi Acara');
          const timeText = typeof item === 'object' ? (item?.time || item?.waktu || 'TBA') : 'TBA';
          const locText = typeof item === 'object' ? (item?.location || item?.lokasi) : null;
          const descText = typeof item === 'object' ? (item?.description || item?.deskripsi) : null;
          
          return (
            <div key={idx} className="relative group/item transition-all duration-300">
              {/* Timeline dot */}
              <div className="absolute -left-[30px] md:-left-[46px] top-4 w-[16px] h-[16px] rounded-full bg-[#D94F3D] ring-[6px] ring-[#FAFAFA] transition-all duration-500 group-hover/item:scale-125 z-10 shadow-[0_4px_10px_rgb(217,79,61,0.5)]"></div>
              
              <div className="bg-white/60 backdrop-blur-md border border-[#5C4C3C]/10 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] shadow-[0_4px_25px_rgb(0,0,0,0.02)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgb(0,0,0,0.06)] hover:bg-white relative overflow-hidden group/card">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#5C4C3C]/[0.01] to-transparent -translate-x-full group-hover/card:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none"></div>

                <div className="flex flex-col xl:flex-row xl:items-center gap-4 mb-3 md:mb-4">
                   <div className="bg-[#D4A373]/10 text-[#D94F3D] border border-[#D4A373]/20 px-4 py-2 rounded-[1rem] font-black text-[14px] w-fit flex items-center gap-2.5 tracking-wide shadow-sm">
                     <Clock size={16} /> {typeof timeText === 'string' ? timeText : JSON.stringify(timeText)}
                   </div>
                   <h4 className="font-black text-[#3B4D3F] text-lg md:text-xl md:tracking-tight">{typeof titleText === 'string' ? titleText : JSON.stringify(titleText)}</h4>
                </div>
                
                {locText && (
                  <span className="flex items-center gap-2 text-[#4A5D4E]/80 font-bold text-[14px] md:text-[15px] mb-3 md:mb-4 w-fit px-1">
                    <MapPin size={16} className="text-[#4A5D4E]/60"/> {typeof locText === 'string' ? locText : JSON.stringify(locText)}
                  </span>
                )}
                {descText && (
                  <p className="text-[15px] md:text-[16px] font-medium text-[#4A5D4E]/80 leading-[1.8] md:leading-[1.9] border-t border-[#5C4C3C]/5 pt-4 md:pt-5 mt-2">
                    {typeof descText === 'string' ? descText : JSON.stringify(descText)}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
