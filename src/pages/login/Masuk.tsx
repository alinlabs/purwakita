import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowLeft, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { PhoneInput } from '../../components/ui/PhoneInput';
import emailjs from '@emailjs/browser';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../../contexts/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  
  // Login standard fields
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  
  // Combined mode states
  const [isForgotPasswordMode, setIsForgotPasswordMode] = useState(false);
  const [isEmailVerified, setIsEmailVerified] = useState(false);

  // Forgot password flow
  const [isEmailSending, setIsEmailSending] = useState(false);
  const [isOtpVisible, setIsOtpVisible] = useState(false);
  const [expectedOtp, setExpectedOtp] = useState('');
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(0);
  const otpInputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // Reset password fields
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isForgotPasswordMode) return;
    
    try {
      if (loginMethod === 'email') {
          // 1. Cek tabel access (Admin)
        try {
          const resAccess = await fetch('/sql/access.sql');
          if (resAccess.ok) {
            const sqlText = await resAccess.text();
            
            const dataRows = sqlText.split('\n').filter(line => line.includes('VALUES') || line.trim().startsWith('('));
            
            let adminFound = false;
            let adminData = null;

            for (const row of dataRows) {
              // Extract columns assuming format: (id, 'nama', 'email', 'username', 'password', 'hak_akses')
              const valuesMatch = row.match(/\((.*)\)/);
              if (valuesMatch) {
                // Split by comma ignoring commas inside quotes
                const columns = valuesMatch[1].split(/,\s*(?=(?:[^']*'[^']*')*[^']*$)/).map(s => s.trim().replace(/^'|'$/g, ''));
                
                const dbEmail = columns[2];
                const dbUsername = columns[3];
                const dbPassword = columns[4];

                if ((email === dbEmail || email === dbUsername) && password === dbPassword) {
                  adminFound = true;
                  const name = columns[1];
                  adminData = { name, email: dbEmail, role: 'admin' };
                  break;
                }
              } else {
                // Fallback for simple testing
                if (row.includes(`'${email}'`) && row.includes(`'${password}'`)) {
                  adminFound = true;
                  const matchName = row.match(/\(\d+,\s*'([^']+)'/);
                  const name = matchName ? matchName[1] : 'Admin Purwakita';
                  adminData = { name, email, role: 'admin' };
                  break;
                }
              }
            }
            
            if (adminFound && adminData) {
              login(adminData);
              navigate('/admin/dashboard');
              return;
            }
          }
        } catch(err) {
          console.error("Gagal fetch access.sql", err);
        }

        // 2. Cek tabel akun (User biasa)
        try {
          const resAkun = await fetch('/sql/akun.sql');
          if (resAkun.ok) {
            const sqlText = await resAkun.text();
            
            const dataRows = sqlText.split('\n').filter(line => line.includes('VALUES') || line.trim().startsWith('('));
            
            let userFound = false;
            let userData = null;

            for (const row of dataRows) {
              const valuesMatch = row.match(/\((.*)\)/);
              if (valuesMatch) {
                const columns = valuesMatch[1].split(/,\s*(?=(?:[^']*'[^']*')*[^']*$)/).map(s => s.trim().replace(/^'|'$/g, ''));
                
                // akun.sql columns based on definition:
                // 0:id, 1:nama_lengkap, 2:jenis_kelamin, 3:tanggal_lahir, 4:tempat_lahir, 5:foto, 6:username, 7:email, 8:nomor_hp, 9:password
                const dbName = columns[1];
                const dbUsername = columns[6];
                const dbEmail = columns[7];
                const dbPassword = columns[9];
                
                if ((email === dbEmail || email === dbUsername) && password === dbPassword) {
                  userFound = true;
                  userData = { name: dbName, email: dbEmail, role: 'user' };
                  break;
                }
              } else {
                 if (row.includes(`'${email}'`) && row.includes(`'${password}'`)) {
                  userFound = true;
                  const matchName = row.match(/VALUES\s*\('[^']+',\s*'([^']+)'/);
                  const name = matchName ? matchName[1] : 'Pengguna Purwakita';
                  userData = { name, email, role: 'user' };
                  break;
                }
              }
            }

            if (userFound && userData) {
              login(userData);
              navigate('/profile');
              return;
            }
          }
        } catch(err) {
          console.error("Gagal fetch akun.sql", err);
        }

        // Jika tidak ditemukan di kedua tabel (untuk simulasi, jika user belum terdaftar gagal login)
        alert("Email/Username atau kata sandi yang Anda masukkan salah.");
        return;
      } else {
        // Mock phone login
        login({
          name: 'Pengguna Telepon',
          email: phone,
          role: 'user',
        });
        navigate('/profile');
        return;
      }
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const handleToggleForgotPassword = () => {
    setIsForgotPasswordMode(true);
    setLoginMethod('email'); // Force email method for OTP verification
  };
  
  const handleCancelForgotPassword = () => {
    setIsForgotPasswordMode(false);
    setIsOtpVisible(false);
    setIsEmailVerified(false);
    setTimer(0);
    setOtpValues(['', '', '', '', '', '']);
  };

  const sendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!email) {
      alert("Silakan masukkan email Anda.");
      return;
    }

    setIsEmailSending(true);
    // Generate 6 digit OTP
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setExpectedOtp(generatedOtp);
    
    try {
      await emailjs.send(
        'cyber_mail', 
        'verify-template', 
        {
          to_name: "Pengguna",
          to_email: email,
          email: email,
          user_email: email,
          reply_to: email,
          otp_code: generatedOtp,
          email_context: "pemulihan kata sandi akun"
        }, 
        'iASzMLkCosI_uqkJO'
      );
      setIsOtpVisible(true);
      setTimer(120); // 2 minutes
      setOtpValues(['', '', '', '', '', '']);
    } catch (error) {
      console.error("Gagal mengirim email OTP", error);
      alert("Gagal mengirim OTP, periksa pengaturan atau koneksi Anda!");
    } finally {
      setIsEmailSending(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otpValues];
    newOtp[index] = value;
    setOtpValues(newOtp);

    // Auto focus next input
    if (value !== '' && index < 5) {
      otpInputsRef.current[index + 1]?.focus();
    }

    // Auto verify if all filled
    if (newOtp.every(v => v !== '') && newOtp.join('') === expectedOtp) {
      setTimeout(() => {
        setIsEmailVerified(true);
        setIsOtpVisible(false);
      }, 300);
    } else if (newOtp.every(v => v !== '') && newOtp.join('') !== expectedOtp) {
      // Logic if OTP wrong, could add error state
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && otpValues[index] === '' && index > 0) {
      otpInputsRef.current[index - 1]?.focus();
    }
  };

  const handleResetPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      alert("Kata sandi tidak cocok!");
      return;
    }
    setIsResetting(true);
    setTimeout(() => {
      setIsResetting(false);
      alert("Kata sandi berhasil diubah! Silakan masuk dengan kata sandi baru.");
      
      // Cleanup & Back to standard login mode
      setIsForgotPasswordMode(false);
      setIsEmailVerified(false);
      setNewPassword('');
      setConfirmNewPassword('');
    }, 1500);
  };

  return (
    <div className="h-screen bg-slate-50 flex flex-col md:flex-row overflow-hidden">
      {/* Left Banner (Desktop) */}
      <div className="hidden md:flex w-1/2 bg-[#5C4C3C] p-12 flex-col justify-between relative overflow-hidden shrink-0">
        <img src="https://picsum.photos/seed/purwakarta/1080/1920?blur=1" alt="Background" className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />
        
        <div className="z-10 cursor-pointer w-fit" onClick={() => navigate('/')}>
          <div className="flex items-center gap-2">
            <img src="/images/purwakita-logo-icon-white.png" alt="Logo" className="w-10 h-10 object-contain drop-shadow-md" />
            <img src="/images/purwakita-logo-text-white.png" alt="Purwakita" className="h-6 object-contain drop-shadow-md" />
          </div>
        </div>

        <div className="z-10 text-white max-w-sm">
          <h1 className="text-4xl font-bold mb-4 drop-shadow-lg">Kembali Menjelajah Purwakarta</h1>
          <p className="text-white/90 leading-relaxed drop-shadow-md">
            Masuk untuk mengakses perjalanan Anda, menyimpan tempat favorit, dan berbagi cerita seru di komunitas.
          </p>
        </div>
      </div>

      {/* Mobile Hero */}
      <div className="md:hidden relative pt-6 pb-12 bg-[#5C4C3C] shrink-0">
        <img src="https://picsum.photos/seed/purwakarta/800/600" alt="Background" className="absolute inset-0 w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/20" />
        
        <div className="relative z-10 px-6 flex items-center justify-between mb-8">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-white hover:bg-white/20 rounded-full transition-colors">
            <ArrowLeft size={24} />
          </button>
          <div className="flex items-center justify-center gap-1.5">
            <img src="/images/purwakita-logo-icon-white.png" alt="Logo" className="w-8 h-8 object-contain drop-shadow-md" />
            <img src="/images/purwakita-logo-text-white.png" alt="Purwakita" className="h-4 object-contain drop-shadow-md" />
          </div>
          <div className="w-10" /> {/* Spacer */}
        </div>

        <div className="relative z-10 px-6 text-white text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={isForgotPasswordMode ? (isEmailVerified ? "reset-password-title" : "forgot-password-title") : "login-title"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <h2 className="text-2xl font-bold mb-2 drop-shadow-lg">
                {isForgotPasswordMode 
                  ? (isEmailVerified ? "Kata Sandi Baru 🔑" : "Lupa Kata Sandi 🔒") 
                  : "Selamat Datang Kembali! 👋"}
              </h2>
              <p className="text-white/90 text-sm drop-shadow-md px-4">
                {isForgotPasswordMode 
                  ? (isEmailVerified ? "Silakan buat kata sandi baru untuk akun Anda." : "Masukkan email Anda untuk OTP pemulihan sandi.")
                  : "Gunakan email atau nomor telepon untuk masuk kedalam akun."}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col justify-center px-6 md:px-12 xl:px-24 bg-white relative z-20 md:z-0 -mt-6 md:mt-0 rounded-t-[2.5rem] md:rounded-none pt-6 overflow-y-auto shadow-[0_-8px_30px_rgba(0,0,0,0.1)] md:shadow-none hide-scrollbar">
        
        {/* Bottom Sheet Indicator for Mobile */}
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6 md:hidden shrink-0" />

        <div className="w-full max-w-md mx-auto flex flex-col shrink-0 pb-6 my-auto">
          <div className="flex flex-col flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={isForgotPasswordMode ? (isEmailVerified ? "reset-password-title" : "forgot-password-title") : "login-title"}
                className="mb-6 shrink-0 hidden md:block"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
                  {isForgotPasswordMode 
                    ? (isEmailVerified ? "Kata Sandi Baru 🔑" : "Lupa Kata Sandi 🔒") 
                    : "Selamat Datang Kembali! 👋"}
                </h2>
                <p className="text-slate-500 text-sm md:text-base">
                  {isForgotPasswordMode 
                    ? (isEmailVerified ? "Silakan buat kata sandi baru untuk akun Anda." : "Masukkan email Anda untuk menerima kode OTP pemulihan sandi.")
                    : "Gunakan email atau nomor telepon Anda untuk masuk kedalam akun."}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Email/Phone Toggle - Hidden in Forgot Password Mode */}
            <AnimatePresence>
              {!isForgotPasswordMode && (
                <motion.div 
                  className="flex p-1 bg-slate-100 rounded-xl mb-6 overflow-hidden"
                  initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
                  exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                >
                  <button
                    type="button"
                    onClick={() => setLoginMethod('email')}
                    className={cn(
                      "flex-1 py-2 text-sm font-semibold rounded-lg transition-all",
                      loginMethod === 'email' ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
                    )}
                  >
                    Email
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginMethod('phone')}
                    className={cn(
                      "flex-1 py-2 text-sm font-semibold rounded-lg transition-all",
                      loginMethod === 'phone' ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
                    )}
                  >
                    Nomor Telepon
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={isEmailVerified ? handleResetPasswordSubmit : handleLoginSubmit} className="space-y-5 flex flex-col flex-1">
              <div className="shrink-0 space-y-5">
                <AnimatePresence mode="popLayout" initial={false}>
                  {/* Email Input Field */}
                  {(loginMethod === 'email' || isForgotPasswordMode) && (
                    <motion.div
                      key="email-input-container"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-1.5"
                    >
                      <div className="flex justify-between items-center px-1">
                        <label className="block text-sm font-medium text-slate-700">Email atau Username</label>
                        {isForgotPasswordMode && (
                          <button 
                            type="button" 
                            onClick={handleCancelForgotPassword}
                            className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                          >
                            Batal
                          </button>
                        )}
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-2">
                        <div className="relative flex-1">
                          <input 
                            type="text" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email atau Username"
                            className={cn(
                              "w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 text-sm focus:outline-none focus:ring-2 focus:ring-purwa-green/20 focus:border-purwa-green transition-all",
                              isEmailVerified ? "pr-12 bg-slate-100 text-slate-500 border-transparent shadow-none" : "pr-4"
                            )}
                            required
                            disabled={isEmailVerified || isEmailSending || isOtpVisible}
                          />
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                          {isEmailVerified && (
                             <div className="absolute right-4 top-1/2 -translate-y-1/2 text-purwa-green">
                               <CheckCircle2 size={20} />
                             </div>
                          )}
                        </div>

                        {/* Send OTP Button next to Email input when in forgot password mode */}
                        <AnimatePresence>
                          {isForgotPasswordMode && !isEmailVerified && (
                            <motion.button
                              initial={{ opacity: 0, width: 0 }}
                              animate={{ opacity: 1, width: 'auto' }}
                              exit={{ opacity: 0, width: 0 }}
                              type="button"
                              onClick={sendOtp}
                              disabled={isEmailSending || isOtpVisible || !email}
                              className="px-4 py-3 bg-purwa-green text-white text-sm font-medium rounded-xl hover:bg-purwa-green-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0 flex items-center justify-center min-w-[100px]"
                            >
                              {isEmailSending ? <Loader2 size={18} className="animate-spin" /> : "Verifikasi"}
                            </motion.button>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Inline OTP Input Area */}
                      <AnimatePresence>
                        {isForgotPasswordMode && isOtpVisible && !isEmailVerified && (
                          <motion.div
                            initial={{ opacity: 0, height: 0, marginTop: 0 }}
                            animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                            exit={{ opacity: 0, height: 0, marginTop: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                              <div className="flex justify-between items-center mb-3">
                                <p className="text-xs font-semibold text-slate-700">Masukkan 6 digit kode OTP</p>
                                <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded text-slate-600 border border-slate-200">
                                  {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
                                </span>
                              </div>
                              
                              <div className="flex gap-2 justify-center mb-4">
                                {otpValues.map((digit, index) => (
                                  <input
                                    key={`otp-${index}`}
                                    ref={(el) => { otpInputsRef.current[index] = el; }}
                                    type="text"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleOtpChange(index, e.target.value)}
                                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                                    className="w-10 h-12 md:w-12 md:h-14 text-center text-xl font-bold bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-purwa-green/20 focus:border-purwa-green transition-all"
                                    required
                                    disabled={timer === 0}
                                  />
                                ))}
                              </div>

                              {timer === 0 ? (
                                <button 
                                  type="button"
                                  onClick={sendOtp}
                                  className="w-full text-xs text-center text-purwa-green font-semibold hover:underline flex items-center justify-center gap-1 mt-2"
                                >
                                  <AlertCircle size={14} /> Waktu habis, kirim ulang OTP
                                </button>
                              ) : (
                                <div className="text-center mt-3">
                                  <button
                                    type="button"
                                    onClick={handleCancelForgotPassword}
                                    className="text-xs text-slate-500 hover:text-slate-800 underline transition-colors"
                                  >
                                    Salah alamat email? Ganti email
                                  </button>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}

                  {/* Phone Input Field */}
                  {loginMethod === 'phone' && !isForgotPasswordMode && (
                    <motion.div
                      key="phone-input"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                    >
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Nomor Telepon</label>
                      <PhoneInput value={phone} onChange={setPhone} required />
                    </motion.div>
                  )}
                  
                  {/* Password Input (Login Phase) */}
                  {!isForgotPasswordMode && (
                    <motion.div
                      key="regular-password-input"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="flex items-center justify-between mb-1.5 px-1">
                        <label className="block text-sm font-medium text-slate-700">Kata Sandi</label>
                        <button 
                          type="button" 
                          onClick={handleToggleForgotPassword} 
                          className="text-xs font-semibold text-purwa-green hover:underline"
                        >
                          Lupa Sandi?
                        </button>
                      </div>
                      <div className="relative">
                        <input 
                          type={showPassword ? "text" : "password"} 
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Masukkan kata sandi Anda"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-purwa-green/20 focus:border-purwa-green transition-all"
                          required
                        />
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <button 
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-purwa-green transition-colors"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Reset Password Fields */}
                  {isForgotPasswordMode && isEmailVerified && (
                    <motion.div
                      key="new-password-inputs"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-4 overflow-hidden pt-2"
                    >
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5 px-1">Kata Sandi Baru</label>
                        <div className="relative">
                          <input 
                            type={showNewPassword ? "text" : "password"} 
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Masukkan kata sandi baru"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-purwa-green/20 focus:border-purwa-green transition-all"
                            required
                          />
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                          <button 
                            type="button"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-purwa-green transition-colors"
                          >
                            {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5 px-1">Konfirmasi Kata Sandi Baru</label>
                        <div className="relative">
                          <input 
                            type={showConfirmNewPassword ? "text" : "password"} 
                            value={confirmNewPassword}
                            onChange={(e) => setConfirmNewPassword(e.target.value)}
                            placeholder="Ulangi kata sandi baru"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-purwa-green/20 focus:border-purwa-green transition-all"
                            required
                          />
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                          <button 
                            type="button"
                            onClick={() => setShowConfirmNewPassword(!showConfirmNewPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-purwa-green transition-colors"
                          >
                            {showConfirmNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Sticky Submit Button and Footer */}
              <AnimatePresence>
                {(!isForgotPasswordMode || isEmailVerified) && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="mt-auto sticky bottom-0 left-0 right-0 bg-white pt-2 pb-4 z-10 md:static md:mt-6 md:pb-0"
                  >
                    <button 
                      type="submit"
                      disabled={isResetting}
                      className="w-full py-3.5 bg-slate-800 text-white font-bold rounded-xl hover:bg-black transition-colors shadow-lg shadow-black/10 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isResetting && <Loader2 size={20} className="animate-spin" />}
                      {isForgotPasswordMode ? "Simpan Kata Sandi" : "Masuk Sekarang"}
                    </button>

                    {!isForgotPasswordMode && (
                      <div className="mt-4 text-center">
                        <p className="text-sm text-slate-500">
                          Pengguna baru Purwakita?{' '}
                          <Link to="/register" className="font-bold text-purwa-green hover:underline">
                            Buat Akun Baru
                          </Link>
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
