import React, { useState } from 'react';
import { Save, User, Mail, Lock, CheckCircle, Eye, EyeOff, Shield } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function AdminSettings() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'password'>('profile');
  const [successMsg, setSuccessMsg] = useState('');
  
  // Profile state
  const [email, setEmail] = useState(user?.email || 'admin@purwakita.id');
  const [nama, setNama] = useState(user?.name || 'Administrator');
  
  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passError, setPassError] = useState('');
  
  // Visibility toggles
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setSuccessMsg('Profil berhasil diperbarui!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPassError('');
    if (newPassword !== confirmPassword) {
      setPassError('Password baru dan konfirmasi tidak cocok.');
      return;
    }
    if (newPassword.length < 6) {
      setPassError('Password minimal 6 karakter.');
      return;
    }
    // Simulate API call
    setSuccessMsg('Password berhasil diubah!');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
      <div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900">Pengaturan Global</h1>
        <p className="text-slate-500 mt-1 font-medium">Kelola preferensi akun dan keamanan administratif.</p>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-soft">
        <div className="flex border-b border-slate-100 bg-slate-50/50 px-4 pt-4">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-6 py-3.5 text-sm font-semibold transition-all border-b-2 flex items-center gap-2 ${
              activeTab === 'profile' 
                ? 'border-purwa-green text-purwa-green bg-white rounded-t-xl shadow-sm'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-100/50 rounded-t-xl'
            }`}
          >
            <User size={18} />
            Informasi Pribadi
          </button>
          <button
            onClick={() => setActiveTab('password')}
            className={`px-6 py-3.5 text-sm font-semibold transition-all border-b-2 flex items-center gap-2 ${
              activeTab === 'password' 
                ? 'border-purwa-green text-purwa-green bg-white rounded-t-xl shadow-sm'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-100/50 rounded-t-xl'
            }`}
          >
            <Shield size={18} />
            Privasi & Keamanan
          </button>
        </div>

        <div className="p-6 md:p-10">
          {successMsg && (
            <div className="mb-8 p-4 bg-emerald-50 rounded-xl flex items-center gap-3 text-emerald-700 border border-emerald-100 animate-in fade-in zoom-in-95">
              <CheckCircle size={20} className="text-emerald-500" />
              <p className="font-semibold text-sm">{successMsg}</p>
            </div>
          )}

          {activeTab === 'profile' ? (
            <form onSubmit={handleSaveProfile} className="w-full max-w-2xl space-y-6 animate-in fade-in slide-in-from-right-4">
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Nama Representatif</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User size={18} className="text-slate-400" />
                    </div>
                    <input 
                      type="text" 
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-purwa-green focus:ring-4 focus:ring-purwa-green/10 font-medium transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Alamat Surel Resmi</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail size={18} className="text-slate-400" />
                    </div>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-purwa-green focus:ring-4 focus:ring-purwa-green/10 font-medium transition-all"
                      required
                    />
                  </div>
                  <p className="mt-2 text-[13px] text-slate-500 font-medium flex items-center gap-1.5">
                    <Shield size={14} /> Digunakan untuk otentikasi lapis ke-2.
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex justify-end">
                <button 
                  type="submit"
                  className="px-8 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all flex items-center gap-2 shadow-md shadow-slate-900/10"
                >
                  <Save size={18} />
                  Simpan Perubahan
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSavePassword} className="w-full max-w-2xl space-y-6 animate-in fade-in slide-in-from-right-4">
              {passError && (
                <div className="p-4 bg-rose-50 text-rose-600 text-sm font-semibold rounded-xl border border-rose-100 mb-6">
                  {passError}
                </div>
              )}

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Sandi Saat Ini</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock size={18} className="text-slate-400" />
                    </div>
                    <input 
                      type={showCurrent ? "text" : "password"} 
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Identifikasi sesi lama"
                      className="w-full pl-11 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-purwa-green focus:ring-4 focus:ring-purwa-green/10 font-medium transition-all"
                      required
                    />
                    <button 
                      type="button"
                      onClick={() => setShowCurrent(!showCurrent)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-purwa-green transition-colors"
                    >
                      {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <label className="block text-sm font-bold text-slate-700 mb-2">Sandi Baru</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock size={18} className="text-slate-400" />
                    </div>
                    <input 
                      type={showNew ? "text" : "password"} 
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Kombinasi minimal 8 karakter"
                      className="w-full pl-11 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-purwa-green focus:ring-4 focus:ring-purwa-green/10 font-medium transition-all"
                      required
                    />
                    <button 
                      type="button"
                      onClick={() => setShowNew(!showNew)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-purwa-green transition-colors"
                    >
                      {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Verifikasi Sandi Baru</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock size={18} className="text-slate-400" />
                    </div>
                    <input 
                      type={showConfirm ? "text" : "password"} 
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Ulangi kembali sandi di atas"
                      className="w-full pl-11 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-purwa-green focus:ring-4 focus:ring-purwa-green/10 font-medium transition-all"
                      required
                    />
                    <button 
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-purwa-green transition-colors"
                    >
                      {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex justify-end">
                <button 
                  type="submit"
                  className="px-8 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all flex items-center gap-2 shadow-md shadow-slate-900/10"
                >
                  <Save size={18} />
                  Perbarui Keamanan
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
