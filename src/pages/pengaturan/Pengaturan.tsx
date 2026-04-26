import { ArrowLeft, Palette, Globe, Coins, Check, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { useState } from 'react';

export default function Settings() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  
  const [language, setLanguage] = useState('id');
  const [currency, setCurrency] = useState('idr');

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-8">
      <div className="max-w-2xl mx-auto p-4 md:p-8 space-y-6">
        
        {/* Theme Selection */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
              <Palette size={20} />
            </div>
            <div>
              <h3 className="font-medium text-slate-800">Tampilan Tema</h3>
              <p className="text-xs text-slate-500 mt-0.5">Pilih tema visual aplikasi</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <button 
              onClick={() => setTheme('purwakarta')}
              className={`w-full flex items-center justify-between p-3 rounded-xl border transition-colors ${
                theme === 'purwakarta' ? 'border-purwa-green bg-purwa-green/5' : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-slate-800 to-amber-700"></div>
                <span className="font-medium text-slate-700">Khas Purwakarta (Monochrome)</span>
              </div>
              {theme === 'purwakarta' && <Check size={18} className="text-purwa-green" />}
            </button>
            
            <button 
              onClick={() => setTheme('light')}
              className={`w-full flex items-center justify-between p-3 rounded-xl border transition-colors ${
                theme === 'light' ? 'border-purwa-green bg-purwa-green/5' : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-slate-100 border border-slate-300"></div>
                <span className="font-medium text-slate-700">Terang</span>
              </div>
              {theme === 'light' && <Check size={18} className="text-purwa-green" />}
            </button>
            
            <button 
              onClick={() => setTheme('dark')}
              className={`w-full flex items-center justify-between p-3 rounded-xl border transition-colors ${
                theme === 'dark' ? 'border-purwa-green bg-purwa-green/5' : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-slate-800"></div>
                <span className="font-medium text-slate-700">Gelap</span>
              </div>
              {theme === 'dark' && <Check size={18} className="text-purwa-green" />}
            </button>
          </div>
        </div>

        {/* Language Selection */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
              <Globe size={20} />
            </div>
            <div>
              <h3 className="font-medium text-slate-800">Bahasa</h3>
              <p className="text-xs text-slate-500 mt-0.5">Pilih bahasa aplikasi Anda</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <button 
              onClick={() => setLanguage('id')}
              className={`w-full flex items-center justify-between p-3 rounded-xl border transition-colors ${
                language === 'id' ? 'border-purwa-green bg-purwa-green/5' : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-medium text-slate-700">Bahasa Indonesia</span>
              </div>
              {language === 'id' && <Check size={18} className="text-purwa-green" />}
            </button>
            
            <button 
              onClick={() => setLanguage('en')}
              className={`w-full flex items-center justify-between p-3 rounded-xl border transition-colors ${
                language === 'en' ? 'border-purwa-green bg-purwa-green/5' : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-medium text-slate-700">English</span>
              </div>
              {language === 'en' && <Check size={18} className="text-purwa-green" />}
            </button>
          </div>
        </div>

        {/* Currency Selection */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
              <Coins size={20} />
            </div>
            <div>
              <h3 className="font-medium text-slate-800">Mata Uang</h3>
              <p className="text-xs text-slate-500 mt-0.5">Pilih mata uang untuk transaksi</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <button 
              onClick={() => setCurrency('idr')}
              className={`w-full flex items-center justify-between p-3 rounded-xl border transition-colors ${
                currency === 'idr' ? 'border-purwa-green bg-purwa-green/5' : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-medium text-slate-700">Rupiah (IDR)</span>
              </div>
              {currency === 'idr' && <Check size={18} className="text-purwa-green" />}
            </button>
            
            <button 
              onClick={() => setCurrency('usd')}
              className={`w-full flex items-center justify-between p-3 rounded-xl border transition-colors ${
                currency === 'usd' ? 'border-purwa-green bg-purwa-green/5' : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-medium text-slate-700">US Dollar (USD)</span>
              </div>
              {currency === 'usd' && <Check size={18} className="text-purwa-green" />}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
