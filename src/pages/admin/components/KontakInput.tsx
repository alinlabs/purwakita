import React, { useState, useEffect } from 'react';

export const KontakInput = ({ value, onChange }: { value: any, onChange: (val: any) => void }) => {
  const [localState, setLocalState] = useState({
    website: '',
    instagram: '',
    facebook: '',
    whatsapp: '',
    email: '',
    phone: ''
  });

  useEffect(() => {
    try {
      if (value && Array.isArray(value) && value.length > 0 && value[0].kontak) {
        const k = value[0].kontak;
        setLocalState({
          website: k.website?.[0] || '',
          instagram: k.social_media?.instagram?.[0] || '',
          facebook: k.social_media?.facebook?.[0] || '',
          whatsapp: k.pesan?.whatsapp?.[0] || '',
          email: k.email?.[0] || '',
          phone: k.phone?.[0] || '',
        });
      }
    } catch (e) {
      console.log(e);
    }
  }, [value]);

  const handleChange = (field: string, val: string) => {
    const newState = { ...localState, [field]: val };
    setLocalState(newState);
    
    onChange([
      {
        "kontak": {
          "website": [newState.website],
          "social_media": {
            "instagram": [newState.instagram],
            "facebook": [newState.facebook]
          },
          "pesan": {
            "whatsapp": [newState.whatsapp]
          },
          "email": [newState.email],
          "phone": [newState.phone]
        }
      }
    ]);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
      <div>
        <label className="block text-sm text-slate-600 mb-1.5 font-medium">Website</label>
        <input type="text" value={localState.website} onChange={(e) => handleChange('website', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder="https://" />
      </div>
      <div>
        <label className="block text-sm text-slate-600 mb-1.5 font-medium">Instagram</label>
        <input type="text" value={localState.instagram} onChange={(e) => handleChange('instagram', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder="https://instagram.com/..." />
      </div>
      <div>
        <label className="block text-sm text-slate-600 mb-1.5 font-medium">Facebook</label>
        <input type="text" value={localState.facebook} onChange={(e) => handleChange('facebook', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder="https://facebook.com/..." />
      </div>
      <div>
        <label className="block text-sm text-slate-600 mb-1.5 font-medium">WhatsApp</label>
        <input type="text" value={localState.whatsapp} onChange={(e) => handleChange('whatsapp', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder="628123456789" />
      </div>
      <div>
        <label className="block text-sm text-slate-600 mb-1.5 font-medium">Email</label>
        <input type="email" value={localState.email} onChange={(e) => handleChange('email', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder="email@example.com" />
      </div>
      <div>
        <label className="block text-sm text-slate-600 mb-1.5 font-medium">Phone</label>
        <input type="text" value={localState.phone} onChange={(e) => handleChange('phone', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder="021-..." />
      </div>
    </div>
  );
};
