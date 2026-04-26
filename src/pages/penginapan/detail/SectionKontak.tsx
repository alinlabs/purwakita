import React from 'react';
import { Phone, Globe, Instagram, Facebook, Twitter, MessageCircle, Mail, MapPin, Link2 } from 'lucide-react';

const parseKontakData = (data: any) => {
  if (typeof data === 'object') return data;
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch(e) {
      return null;
    }
  }
  return null;
};

export default function SectionKontak({ penginapan, hideTitle = true }: { penginapan: any, hideTitle?: boolean }) {
  const rawKontak = penginapan.kontak || null;
  if (!rawKontak) return null;

  const dataKontak = parseKontakData(rawKontak);
  if (!dataKontak) return null;

  // Since the requested JSON format is sometimes an array with one object, handle it:
  let kontakInfo = dataKontak;
  if (Array.isArray(dataKontak) && dataKontak.length > 0 && dataKontak[0].kontak) {
    kontakInfo = dataKontak[0].kontak;
  } else if (dataKontak.kontak) {
    kontakInfo = dataKontak.kontak;
  }

  // Ensure kontakInfo is an object
  if (!kontakInfo || typeof kontakInfo !== 'object') return null;

  const renderCard = (icon: any, title: string, text: string, link: string) => {
    const displayValue = (!text || text.trim() === '') ? '-' : text;
    const finalLink = (!text || text.trim() === '') ? '#' : link;
    return (
      <a href={finalLink} target={finalLink === '#' ? '_self' : '_blank'} rel="noopener noreferrer" className="relative group/card bg-white border border-[#5C4C3C]/5 rounded-[1.5rem] p-4 sm:p-5 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgb(0,0,0,0.06)] transition-all duration-300 flex items-center gap-4 overflow-hidden">
        <div className="w-10 h-10 rounded-[1rem] flex items-center justify-center shrink-0 bg-[#5C4C3C]/5 text-[#5C4C3C] group-hover/card:scale-110 group-hover/card:bg-[#5C4C3C]/10 transition-all duration-300 relative z-10">
          {icon}
        </div>
        <div className="flex flex-col overflow-hidden relative z-10">
          <h4 className="font-bold text-slate-800 mb-0.5 text-[14px] sm:text-[15px] tracking-tight">{title}</h4>
          <p className="text-[13px] sm:text-[14px] font-medium text-slate-500 truncate w-full">{displayValue}</p>
        </div>
      </a>
    );
  };

  const hasPhone = kontakInfo.phone?.length > 0;
  const hasWhatsapp = kontakInfo.pesan?.whatsapp?.length > 0;
  const hasWebsite = kontakInfo.website?.length > 0;
  const hasEmail = kontakInfo.email?.length > 0;
  const hasInstagram = kontakInfo.social_media?.instagram?.length > 0;
  const hasFacebook = kontakInfo.social_media?.facebook?.length > 0;
  const hasTiktok = kontakInfo.social_media?.tiktok?.length > 0;
  const hasTwitter = kontakInfo.social_media?.twitter?.length > 0;
  const hasYoutube = kontakInfo.social_media?.youtube?.length > 0;

  const hasAnySocial = hasInstagram || hasFacebook || hasTiktok || hasTwitter || hasYoutube;

  if (!hasPhone && !hasWhatsapp && !hasWebsite && !hasEmail && !hasAnySocial) return null;

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 lg:mb-12">
      {!hideTitle && (
      <div className="flex items-center gap-4 mb-6 md:mb-8">
         <div className="w-12 h-12 rounded-2xl bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <Phone size={24} />
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-slate-900">Kontak Reservasi & Info</h3>
      </div>
      )}
      
      <div className="flex flex-col gap-8 lg:gap-10 w-full">
        
        {/* Pesan & Telepon section */}
        {(hasPhone || hasWhatsapp) && (
          <div className="w-full relative">
            <h4 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2">
              <MessageCircle className="text-[#5C4C3C]" size={18} /> Telepon & Pesan
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {kontakInfo.phone && kontakInfo.phone.map((ph: string, i: number) => 
                <React.Fragment key={`ph-${i}`}>
                   {renderCard(<Phone size={20} />, "Telepon", ph, `tel:${ph}`)}
                </React.Fragment>
              )}
              {kontakInfo.pesan?.whatsapp && kontakInfo.pesan.whatsapp.map((wa: string, i: number) => 
                <React.Fragment key={`wa-${i}`}>
                   {renderCard(<MessageCircle size={20} />, "WhatsApp", wa, `https://wa.me/${wa.replace(/[^0-9]/g, '')}`)}
                </React.Fragment>
              )}
            </div>
          </div>
        )}

        {/* Website & Email */}
        {(hasWebsite || hasEmail) && (
          <div className="w-full relative">
            <h4 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2">
              <Globe className="text-[#5C4C3C]" size={18} /> Web & Email
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {kontakInfo.website && kontakInfo.website.map((web: string, i: number) => 
                <React.Fragment key={`web-${i}`}>
                   {renderCard(<Globe size={20} />, "Website", web.replace('https://','').replace('http://',''), web)}
                </React.Fragment>
              )}
              {kontakInfo.email && kontakInfo.email.map((em: string, i: number) => 
                <React.Fragment key={`em-${i}`}>
                   {renderCard(<Mail size={20} />, "Email", em, `mailto:${em}`)}
                </React.Fragment>
              )}
            </div>
          </div>
        )}

        {/* Social Media */}
        {hasAnySocial && (
          <div className="w-full relative">
            <h4 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2">
              <Instagram className="text-[#5C4C3C]" size={18} /> Sosial Media
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {kontakInfo.social_media?.instagram && kontakInfo.social_media.instagram.map((url: string, i: number) => 
                 <React.Fragment key={`ig-${i}`}>
                   {renderCard(<Instagram size={20} />, "Instagram", "@" + (url.split('/').pop() || url).replace('?',''), url)}
                 </React.Fragment>
              )}
              {kontakInfo.social_media?.facebook && kontakInfo.social_media.facebook.map((url: string, i: number) => 
                 <React.Fragment key={`fb-${i}`}>
                   {renderCard(<Facebook size={20} />, "Facebook", url.split('/').pop() || "Profile", url)}
                 </React.Fragment>
              )}
              {kontakInfo.social_media?.tiktok && kontakInfo.social_media.tiktok.map((url: string, i: number) => 
                 <React.Fragment key={`tk-${i}`}>
                   {renderCard(<Link2 size={20} />, "TikTok", url.split('/').pop() || "Profile", url)}
                 </React.Fragment>
              )}
              {kontakInfo.social_media?.twitter && kontakInfo.social_media.twitter.map((url: string, i: number) => 
                 <React.Fragment key={`tw-${i}`}>
                   {renderCard(<Twitter size={20} />, "Twitter / X", "@" + (url.split('/').pop() || url), url)}
                 </React.Fragment>
              )}
              {kontakInfo.social_media?.youtube && kontakInfo.social_media.youtube.map((url: string, i: number) => 
                 <React.Fragment key={`yt-${i}`}>
                   {renderCard(<Link2 size={20} />, "YouTube", url.split('/').pop() || "Channel", url)}
                 </React.Fragment>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
