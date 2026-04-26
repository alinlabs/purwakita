import React from 'react';
import { Menu } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useAdminHeaderStore } from '../../../hooks/useAdminHeader';

interface AdminHeaderProps {
  onMenuClick: () => void;
}

export default function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  const location = useLocation();
  const pathParts = location.pathname.split('/');
  const category = pathParts[pathParts.length - 1];
  const isDataRoute = location.pathname.includes('/admin/data/');
  const { title: customTitle, subtitle: customSubtitle } = useAdminHeaderStore();

  let subtitle = '';
  let title = 'Admin Panel';

  if (isDataRoute && category) {
     const titleMap: Record<string, string> = {
      wisata: 'Wisata',
      kuliner: 'Kuliner',
      penginapan: 'Penginapan',
      acara: 'Acara',
      gayahidup: 'Gaya Hidup',
      produk: 'Produk',
      toko: 'Online Toko',
      budaya: 'Budaya',
      akun: 'Akun',
      banner: 'Banner Promosi'
     };
     subtitle = `Data Tabel ${titleMap[category] || category.charAt(0).toUpperCase() + category.slice(1)}`;
  }
  
  if (customTitle) title = customTitle;
  if (customSubtitle) subtitle = customSubtitle;

  return (
    <div className="h-16 bg-white border-b border-slate-200 flex flex-row items-center justify-between px-4 md:hidden shrink-0">
      <div className="flex items-center">
        <button 
          onClick={onMenuClick} 
          className="text-slate-600 hover:text-slate-900 p-2 -ml-2 mr-2"
          aria-label="Toggle menu"
        >
          <Menu size={24} />
        </button>
        <div className="flex flex-col">
          <div className="font-bold text-lg text-slate-800 line-clamp-1 leading-tight">{title}</div>
          {subtitle && <div className="text-[10px] text-slate-500 font-medium leading-tight line-clamp-1 mt-0.5">{subtitle}</div>}
        </div>
      </div>
      <div id="mobile-header-actions" className="flex items-center gap-2"></div>
    </div>
  );
}

