import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="hidden md:block bg-white border-t border-slate-100 pt-16 pb-8 mt-auto flex-shrink-0">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-4 gap-8 mb-12">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <img src="/images/purwakita-logo-icon-brown.png" alt="Icon" className="w-8 h-8 object-contain" />
              <img src="/images/purwakita-logo-text-brown.png" alt="Purwakita" className="h-6 object-contain" />
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Platform digital terintegrasi yang menghubungkan komunitas, mempromosikan pariwisata, dan memajukan UMKM lokal di Purwakarta.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-purwa-blue/10 hover:text-purwa-blue transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-purwa-blue/10 hover:text-purwa-blue transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-purwa-blue/10 hover:text-purwa-blue transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 mb-6 uppercase tracking-wider text-sm">Navigasi</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-500 hover:text-purwa-blue transition-colors text-sm font-medium">Beranda</Link></li>
              <li><Link to="/wisata" className="text-slate-500 hover:text-purwa-blue transition-colors text-sm font-medium">Eksplorasi</Link></li>
              <li><Link to="/marketplace" className="text-slate-500 hover:text-purwa-blue transition-colors text-sm font-medium">Pasar Digital</Link></li>
              <li><Link to="/forum" className="text-slate-500 hover:text-purwa-blue transition-colors text-sm font-medium">Forum Kita</Link></li>
              <li><Link to="/events" className="text-slate-500 hover:text-purwa-blue transition-colors text-sm font-medium">Seputar Purwakarta</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 mb-6 uppercase tracking-wider text-sm">Pusat Informasi</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-slate-500 hover:text-purwa-blue transition-colors text-sm font-medium">Tentang Purwakita</Link></li>
              <li><Link to="/help" className="text-slate-500 hover:text-purwa-blue transition-colors text-sm font-medium">Bantuan & FAQ</Link></li>
              <li><Link to="/privacy" className="text-slate-500 hover:text-purwa-blue transition-colors text-sm font-medium">Syarat & Kebijakan</Link></li>
              <li><Link to="/profile" className="text-slate-500 hover:text-purwa-blue transition-colors text-sm font-medium">Akun Saya</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 mb-6 uppercase tracking-wider text-sm">Hubungi Kami</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-500 text-sm">
                <MapPin size={18} className="shrink-0 text-purwa-blue mt-0.5" />
                <span className="leading-relaxed">Jl. Sudirman No. 123, Pusat Kota Purwakarta, Jawa Barat 41113</span>
              </li>
              <li className="flex items-center gap-3 text-slate-500 text-sm">
                <Phone size={18} className="shrink-0 text-purwa-blue" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3 text-slate-500 text-sm">
                <Mail size={18} className="shrink-0 text-purwa-blue" />
                <span>halo@purwakita.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex items-center justify-between">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} Purwakita. Seluruh Hak Cipta Dilindungi.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-slate-400 text-sm">Versi 1.0.0</span>
            <div className="w-2 h-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20."></div>
          </div>
        </div>
      </div>
    </footer>
  );
}
