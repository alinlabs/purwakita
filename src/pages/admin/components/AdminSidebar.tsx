import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Database, LayoutDashboard, LogOut, ArrowLeft, Settings, Image as ImageIcon, MapPin, Coffee, Bed, ShoppingBag, Music, Users, Camera, Activity, Calendar } from 'lucide-react';
import { cn } from '../../../lib/utils';
import { useAuth } from '../../../contexts/AuthContext';

interface AdminSidebarProps {
  isMobileMenuOpen?: boolean;
}

export default function AdminSidebar({ isMobileMenuOpen = false }: AdminSidebarProps) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const menuItems = [
    { path: 'wisata', label: 'Wisata', icon: MapPin },
    { path: 'kuliner', label: 'Kuliner', icon: Coffee },
    { path: 'penginapan', label: 'Penginapan', icon: Bed },
    { path: 'acara', label: 'Acara', icon: Calendar },
    { path: 'budaya', label: 'Budaya', icon: Camera },
    { path: 'gayahidup', label: 'Gaya Hidup', icon: Activity },
    { path: 'komunitas', label: 'Komunitas', icon: Users },
    { path: 'produk', label: 'Produk', icon: ShoppingBag },
    { path: 'toko', label: 'Toko', icon: ShoppingBag },
  ];

  const systemItems = [
    { path: 'akun', label: 'Akun Pengguna', icon: Users },
    { path: 'access', label: 'Hak Akses', icon: Settings },
    { path: 'banner', label: 'Banner Promosi', icon: ImageIcon },
  ];

  return (
    <div className={cn(
      "fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:z-auto",
      isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
    )}>
      <div className="h-16 flex items-center px-6 border-b border-white/10 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-purwa-green flex items-center justify-center text-white font-bold text-xl">
            P
          </div>
          <span className="font-bold text-xl text-white tracking-tight">Admin<span className="text-purwa-green font-normal">Panel</span></span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 custom-scrollbar text-white">
        <nav className="space-y-1.5 px-4">
          <NavLink 
            to="/admin/dashboard" 
            className={({isActive}) => cn("flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 outline-none", isActive ? "bg-purwa-green text-white shadow-md shadow-purwa-green/20" : "text-slate-400 hover:bg-slate-800 hover:text-white")}
          >
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>
          
          <div className="pt-6 pb-2 px-3">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Kelola Entitas</p>
          </div>
          
          {menuItems.map(item => {
            const Icon = item.icon;
            return (
              <NavLink 
                key={item.path}
                to={`/admin/data/${item.path}`} 
                className={({isActive}) => cn("flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 outline-none", isActive ? "bg-purwa-green text-white shadow-md shadow-purwa-green/20" : "text-slate-400 hover:bg-slate-800 hover:text-white")}
              >
                <Icon size={18} /> {item.label}
              </NavLink>
            );
          })}

          <div className="pt-6 pb-2 px-3">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Sistem</p>
          </div>
          
          {systemItems.map(item => {
            const Icon = item.icon;
            return (
              <NavLink 
                key={item.path}
                to={`/admin/data/${item.path}`} 
                className={({isActive}) => cn("flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 outline-none", isActive ? "bg-purwa-green text-white shadow-md shadow-purwa-green/20" : "text-slate-400 hover:bg-slate-800 hover:text-white")}
              >
                <Icon size={18} /> {item.label}
              </NavLink>
            );
          })}
          
          <NavLink 
            to="/admin/settings" 
            className={({isActive}) => cn("flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 outline-none", isActive ? "bg-purwa-green text-white shadow-md shadow-purwa-green/20" : "text-slate-400 hover:bg-slate-800 hover:text-white")}
          >
            <Settings size={18} /> Pengaturan Global
          </NavLink>
        </nav>
      </div>

      <div className="p-4 border-t border-white/10 space-y-2 shrink-0 bg-slate-900/50 backdrop-blur-md">
        <button onClick={() => navigate('/')} className="flex w-full items-center justify-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-all border border-slate-800">
          <ArrowLeft size={18} /> Balik ke Web
        </button>
        <button 
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="flex w-full justify-center items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-all"
        >
          <LogOut size={18} /> Keluar Sistem
        </button>
      </div>
    </div>
  );
}
