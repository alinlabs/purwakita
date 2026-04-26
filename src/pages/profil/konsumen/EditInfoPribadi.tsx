import React, { useState } from 'react';
import { User, Calendar, MapPin, Edit2, Check, X } from 'lucide-react';

interface EditInfoPribadiProps {
  personalInfo: any;
  setPersonalInfo: (data: any) => void;
}

export function EditInfoPribadi({ personalInfo, setPersonalInfo }: EditInfoPribadiProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempData, setTempData] = useState(personalInfo);

  const handleSave = () => {
    setPersonalInfo(tempData);
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden p-6 relative animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex items-center justify-between mb-6">
        <h4 className="font-bold text-slate-800 text-lg">Informasi Pribadi</h4>
        {!isEditing ? (
          <button 
            onClick={() => { setIsEditing(true); setTempData(personalInfo); }}
            className="text-sm font-bold text-purwa-green flex items-center gap-1 hover:underline cursor-pointer"
          >
            <Edit2 size={16} /> Edit Data
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={() => setIsEditing(false)} className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 cursor-pointer"><X size={16} /></button>
            <button onClick={handleSave} className="w-8 h-8 rounded-full bg-purwa-green flex items-center justify-center text-white hover:bg-purwa-green-dark cursor-pointer"><Check size={16} /></button>
          </div>
        )}
      </div>

      <div className="space-y-6">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0 text-slate-500">
             <User size={20} />
          </div>
          <div className="flex-1">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Nama Lengkap</p>
             {isEditing ? (
               <input type="text" value={tempData.name} onChange={e => setTempData({...tempData, name: e.target.value})} className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg p-2 outline-none focus:border-purwa-green" />
             ) : (
               <p className="text-sm text-slate-800 font-medium">{personalInfo.name}</p>
             )}
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0 text-slate-500">
             <Calendar size={20} />
          </div>
          <div className="flex-1">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Tempat & Tanggal Lahir</p>
             {isEditing ? (
               <input type="text" value={tempData.dob} onChange={e => setTempData({...tempData, dob: e.target.value})} className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg p-2 outline-none focus:border-purwa-green" />
             ) : (
               <p className="text-sm text-slate-800 font-medium">{personalInfo.dob}</p>
             )}
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0 text-slate-500">
             <MapPin size={20} />
          </div>
          <div className="flex-1">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Bio Singkat</p>
             {isEditing ? (
               <textarea value={tempData.bio} onChange={e => setTempData({...tempData, bio: e.target.value})} className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg p-2 outline-none focus:border-purwa-green min-h-[80px]" />
             ) : (
               <p className="text-sm text-slate-800 font-medium leading-relaxed">{personalInfo.bio}</p>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}
