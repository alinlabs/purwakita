import React, { useState } from 'react';
import { Mail, Smartphone, Lock, Check, X } from 'lucide-react';

interface KeamananPribadiProps {
  personalInfo: any;
  setPersonalInfo: (data: any) => void;
}

export function KeamananPribadi({ personalInfo, setPersonalInfo }: KeamananPribadiProps) {
  const [isEditing, setIsEditing] = useState<'email' | 'phone' | 'password' | null>(null);
  const [temp, setTemp] = useState({ value: '', oldPassword: '', newPassword: '' });

  const handleSave = () => {
    if (isEditing === 'email') {
      setPersonalInfo({ ...personalInfo, email: temp.value });
    } else if (isEditing === 'phone') {
      setPersonalInfo({ ...personalInfo, phone: temp.value });
    }
    setIsEditing(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden p-6 relative">
        <h4 className="font-bold text-slate-800 mb-2 text-lg">Informasi Login</h4>
        <p className="text-sm text-slate-500 mb-6">Kelola email dan nomor ponsel yang terhubung dengan akun Anda untuk keperluan login.</p>
        
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-6">
            <div className="flex items-start gap-4 flex-1">
               <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0 text-slate-500">
                  <Mail size={20} />
               </div>
               <div className="flex-1 w-full">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Email Utama</p>
                  {isEditing === 'email' ? (
                    <div className="flex gap-2">
                      <input 
                        type="email" 
                        value={temp.value}
                        onChange={e => setTemp({...temp, value: e.target.value})}
                        className="flex-1 min-w-0 text-sm bg-slate-50 border border-slate-200 rounded-lg p-2 outline-none focus:border-purwa-green"
                      />
                      <button onClick={handleSave} className="p-2 bg-purwa-green text-white rounded-lg cursor-pointer"><Check size={16} /></button>
                      <button onClick={() => setIsEditing(null)} className="p-2 bg-slate-100 text-slate-500 rounded-lg cursor-pointer"><X size={16} /></button>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-800 font-medium break-all">{personalInfo.email}</p>
                  )}
               </div>
            </div>
            {isEditing !== 'email' && (
              <button onClick={() => { setIsEditing('email'); setTemp({ ...temp, value: personalInfo.email }); }} className="text-sm font-bold text-purwa-green hover:underline cursor-pointer ml-4">Ubah</button>
            )}
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-start gap-4 flex-1">
               <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0 text-slate-500">
                  <Smartphone size={20} />
               </div>
               <div className="flex-1 w-full">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Nomor Ponsel</p>
                  {isEditing === 'phone' ? (
                    <div className="flex gap-2">
                      <input 
                        type="tel" 
                        value={temp.value}
                        onChange={e => setTemp({...temp, value: e.target.value})}
                        className="flex-1 min-w-0 text-sm bg-slate-50 border border-slate-200 rounded-lg p-2 outline-none focus:border-purwa-green"
                      />
                      <button onClick={handleSave} className="p-2 bg-purwa-green text-white rounded-lg cursor-pointer"><Check size={16} /></button>
                      <button onClick={() => setIsEditing(null)} className="p-2 bg-slate-100 text-slate-500 rounded-lg cursor-pointer"><X size={16} /></button>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-800 font-medium">{personalInfo.phone}</p>
                  )}
               </div>
            </div>
            {isEditing !== 'phone' && (
              <button onClick={() => { setIsEditing('phone'); setTemp({ ...temp, value: personalInfo.phone }); }} className="text-sm font-bold text-purwa-green hover:underline cursor-pointer ml-4">Ubah</button>
            )}
          </div>
        </div>
      </div>
  
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden p-6 relative">
        <h4 className="font-bold text-slate-800 mb-2 text-lg">Keamanan Akun</h4>
        <p className="text-sm text-slate-500 mb-6">Tingkatkan keamanan akun Anda dengan mengganti kata sandi secara berkala.</p>
        
        {isEditing === 'password' ? (
          <div className="space-y-4 mt-4 bg-slate-50 p-5 rounded-xl border border-slate-100">
            <div>
              <label className="text-xs font-bold text-slate-500 mb-1.5 block">Kata Sandi Saat Ini</label>
              <input type="password" value={temp.oldPassword} onChange={e => setTemp({...temp, oldPassword: e.target.value})} className="w-full text-sm bg-white border border-slate-200 rounded-lg p-3 outline-none" />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 mb-1.5 block">Kata Sandi Baru</label>
              <input type="password" value={temp.newPassword} onChange={e => setTemp({...temp, newPassword: e.target.value})} className="w-full text-sm bg-white border border-slate-200 rounded-lg p-3 outline-none" />
            </div>
            <div className="flex gap-3 justify-end pt-2">
              <button onClick={() => setIsEditing(null)} className="px-4 py-2 text-sm font-bold text-slate-500 bg-slate-200 hover:bg-slate-300 rounded-lg cursor-pointer">Batal</button>
              <button onClick={handleSave} className="px-4 py-2 text-sm font-bold text-white bg-purwa-green hover:bg-purwa-green-dark rounded-lg cursor-pointer">Perbarui Sandi</button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0 text-slate-500">
                  <Lock size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Kata Sandi</p>
                  <p className="text-sm text-slate-800 font-medium">••••••••••••</p>
                </div>
            </div>
            <button onClick={() => { setIsEditing('password'); setTemp({ value: '', oldPassword: '', newPassword: '' }); }} className="text-sm font-bold text-purwa-green hover:underline cursor-pointer">Ubah Sandi</button>
          </div>
        )}
      </div>
    </div>
  );
}
