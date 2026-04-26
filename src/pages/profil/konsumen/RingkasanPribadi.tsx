import React from 'react';
import { Search, MapPin, Package, Settings, LogOut, ChevronRight, Store, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';

interface RingkasanPribadiProps {
  personalInfo: any;
  toggleBusinessMode: () => void;
}

export function RingkasanPribadi({ personalInfo, toggleBusinessMode }: RingkasanPribadiProps) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purwa-blue to-blue-600 rounded-2xl shadow-sm overflow-hidden p-6 text-white relative animate-in fade-in slide-in-from-bottom-2 duration-300">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>
        <h4 className="font-bold mb-2 flex items-center gap-2 relative z-10"><Store size={20} /> Tingkatkan ke Akun Bisnis</h4>
        <p className="text-blue-100 text-sm mb-6 leading-relaxed relative z-10 max-w-sm">
          Mulai jualan, buka layanan jasa, kelola etalase produk, dan jangkau lebih banyak pelanggan di komunitas Purwakita.
        </p>
        <button 
          onClick={toggleBusinessMode}
          className="relative z-10 bg-white text-purwa-blue px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors shadow-sm cursor-pointer flex items-center gap-2"
        >
          <RefreshCw size={16} /> Beralih ke Merchant Bisnis
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden p-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
        <h4 className="font-bold text-slate-800 mb-4">Profil Singkat</h4>
        <p className="text-slate-600 text-sm mb-4 leading-relaxed">
          {personalInfo.bio || 'Belum ada bio.'}
        </p>
        <div className="grid grid-cols-2 gap-4">
           <div className="p-4 bg-purwa-green/5 rounded-xl border border-purwa-green/10">
             <p className="text-2xl font-bold text-purwa-green mb-1">12</p>
             <p className="text-xs text-slate-600 font-medium">Ulasan Tempat</p>
           </div>
           <div className="p-4 bg-purwa-blue/5 rounded-xl border border-purwa-blue/10">
             <p className="text-2xl font-bold text-purwa-blue mb-1">4</p>
             <p className="text-xs text-slate-600 font-medium">Pesanan Aktif</p>
           </div>
        </div>
      </div>
      
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300 delay-75">
        <button 
          onClick={() => navigate('/settings')}
          className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors border-b border-slate-100 cursor-pointer"
        >
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-slate-100 text-slate-600">
              <Settings size={20} />
            </div>
            <span className="font-medium text-slate-700 text-sm">Pengaturan Aplikasi</span>
          </div>
          <ChevronRight size={18} className="text-slate-400" />
        </button>
        <button 
          onClick={() => {
            logout();
            navigate('/login');
          }}
          className="w-full flex items-center justify-between p-4 hover:bg-red-50 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-red-50 text-red-500">
              <LogOut size={20} />
            </div>
            <span className="font-medium text-red-600 text-sm">Keluar</span>
          </div>
        </button>
      </div>
    </div>
  );
}
