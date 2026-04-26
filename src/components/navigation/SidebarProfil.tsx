import { motion, AnimatePresence } from 'motion/react';
import { X, User, Settings, LogOut, Package, CreditCard, MapPin, LogIn } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface ProfileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SidebarProfil({ isOpen, onClose }: ProfileSidebarProps) {
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    onClose();
    navigate('/login');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[60] md:block hidden"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-[70] flex flex-col md:block hidden"
          >
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-bold text-lg text-slate-800">Profil Saya</h2>
              <button 
                onClick={onClose}
                className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 border-b border-slate-100 flex flex-col items-center text-center">
              {isLoggedIn ? (
                <>
                  <img 
                    src={user?.avatar || "https://i.pravatar.cc/150?u=user"} 
                    alt="User" 
                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md mb-4" 
                  />
                  <h3 className="font-bold text-xl text-slate-800">{user?.name}</h3>
                  <p className="text-sm text-slate-500">{user?.email}</p>
                  <div className="mt-3 inline-block px-3 py-1 bg-purwa-green/10 text-purwa-green rounded-full text-xs font-bold">
                    {user?.role}
                  </div>
                </>
              ) : (
                <>
                  <div className="w-24 h-24 rounded-full bg-slate-100 border-4 border-white shadow-md mb-4 flex items-center justify-center text-slate-400">
                    <User size={40} />
                  </div>
                  <h3 className="font-bold text-xl text-slate-800">Selamat Datang</h3>
                  <p className="text-sm text-slate-500 mb-4">Masuk untuk menikmati semua fitur</p>
                  <button 
                    onClick={() => { onClose(); navigate('/login'); }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-purwa-green text-white rounded-xl transition-colors font-bold hover:bg-purwa-green-dark"
                  >
                    <LogIn size={18} />
                    Masuk atau Daftar
                  </button>
                </>
              )}
            </div>

            {isLoggedIn && (
              <>
                <div className="p-4 flex-1 overflow-y-auto">
                  <div className="space-y-1">
                    <Link to="/profile" state={{ tab: 'Ringkasan' }} onClick={onClose} className="flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-slate-50 rounded-xl transition-colors font-medium">
                      <User size={18} className="text-slate-400" />
                      Informasi Akun
                    </Link>
                    <Link to="/profile" state={{ tab: 'Pesanan Saya' }} onClick={onClose} className="flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-slate-50 rounded-xl transition-colors font-medium">
                      <Package size={18} className="text-slate-400" />
                      Pesanan Saya
                    </Link>
                    <Link to="/profile" state={{ tab: 'Alamat Tersimpan' }} onClick={onClose} className="flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-slate-50 rounded-xl transition-colors font-medium">
                      <MapPin size={18} className="text-slate-400" />
                      Alamat Tersimpan
                    </Link>
                    <Link to="/profile" state={{ tab: 'Keamanan' }} onClick={onClose} className="flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-slate-50 rounded-xl transition-colors font-medium">
                      <CreditCard size={18} className="text-slate-400" />
                      Keamanan & Info
                    </Link>
                    <Link to="/settings" onClick={onClose} className="flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-slate-50 rounded-xl transition-colors font-medium">
                      <Settings size={18} className="text-slate-400" />
                      Pengaturan Akun
                    </Link>
                  </div>
                </div>

                <div className="p-6 border-t border-slate-100">
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-colors font-bold"
                  >
                    <LogOut size={18} />
                    Keluar
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
