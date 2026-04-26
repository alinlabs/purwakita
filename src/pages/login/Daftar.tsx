import { useState, useRef, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowLeft, User, AtSign, Loader2, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';
import { PhoneInput } from '../../components/ui/PhoneInput';
import emailjs from '@emailjs/browser';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [phone, setPhone] = useState('');
  
  // Registration flow state
  const [isLoading, setIsLoading] = useState(false);

  // Validation States
  const [usernameStatus, setUsernameStatus] = useState<'idle' | 'checking' | 'valid' | 'invalid' | 'taken'>('idle');
  const [usernameMessage, setUsernameMessage] = useState('');
  
  const [emailStatus, setEmailStatus] = useState<'idle' | 'checking' | 'valid' | 'invalid' | 'taken'>('idle');
  const [emailMessage, setEmailMessage] = useState('');
  
  const [phoneStatus, setPhoneStatus] = useState<'idle' | 'checking' | 'valid' | 'taken'>('idle');
  const [phoneMessage, setPhoneMessage] = useState('');

  // Email Verification State
  const [isEmailSending, setIsEmailSending] = useState(false);
  const [isOtpVisible, setIsOtpVisible] = useState(false);
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [expectedOtp, setExpectedOtp] = useState('');
  const [otpValues, setOtpValues] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(0);
  const otpInputsLayoutRef = useRef<(HTMLInputElement | null)[]>([]);

  // Form Data
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (e.target.name === 'email') {
      setIsEmailVerified(false);
      setIsOtpVisible(false);
      setEmailStatus('idle');
    }
    if (e.target.name === 'username') {
      setUsernameStatus('idle');
    }
  };

  useEffect(() => {
    if (phone) {
      setPhoneStatus('idle');
    }
  }, [phone]);

  // Mock checking database function
  const checkDatabase = async (type: 'username' | 'email' | 'phone', value: string) => {
    return new Promise<boolean>((resolve) => {
      setTimeout(() => {
        // Mock taken values
        const takenUsernames = ['admin', 'purwakita', 'johndoe'];
        const takenEmails = ['admin@purwakita.com', 'test@test.com'];
        const takenPhones = ['081234567890', '+6281234567890'];
        
        if (type === 'username') resolve(takenUsernames.includes(value.toLowerCase()));
        if (type === 'email') resolve(takenEmails.includes(value.toLowerCase()));
        if (type === 'phone') resolve(takenPhones.includes(value));
      }, 800);
    });
  };

  // Username Validation effect
  useEffect(() => {
    const val = formData.username;
    if (!val) {
      setUsernameStatus('idle');
      return;
    }

    const validateUsername = async () => {
      setUsernameStatus('checking');
      
      // Client-side rule check
      // Allowed if it has _ or . or numbers, OR if length >= 8
      const hasSpecialCharOrNumber = /[_.0-9]/.test(val);
      const isLongEnough = val.length >= 8;
      
      if (!hasSpecialCharOrNumber && !isLongEnough) {
        setUsernameStatus('invalid');
        setUsernameMessage("Username terlalu pendek. Gunakan angka, titik, underscore, atau minimal 8 huruf.");
        return;
      }
      
      if (!/^[a-zA-Z0-9_.]+$/.test(val)) {
         setUsernameStatus('invalid');
         setUsernameMessage("Hanya huruf, angka, titik, dan underscore yang diizinkan.");
         return;
      }

      // Check "database"
      const isTaken = await checkDatabase('username', val);
      if (isTaken) {
        setUsernameStatus('taken');
        setUsernameMessage("Username ini sudah digunakan oleh pengguna lain.");
      } else {
        setUsernameStatus('valid');
        setUsernameMessage("Username tersedia.");
      }
    };

    const timer = setTimeout(validateUsername, 500);
    return () => clearTimeout(timer);
  }, [formData.username]);

  // Email Validation effect
  useEffect(() => {
    const val = formData.email;
    if (!val || isEmailVerified) {
      if (!isEmailVerified) setEmailStatus('idle');
      return;
    }

    const validateEmail = async () => {
      // Basic format check
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        setEmailStatus('invalid');
        setEmailMessage("Format email tidak valid.");
        return;
      }

      setEmailStatus('checking');
      const isTaken = await checkDatabase('email', val);
      if (isTaken) {
        setEmailStatus('taken');
        setEmailMessage("Email ini sudah terdaftar.");
      } else {
        setEmailStatus('valid');
        setEmailMessage("");
      }
    };

    const timer = setTimeout(validateEmail, 500);
    return () => clearTimeout(timer);
  }, [formData.email, isEmailVerified]);

  // Phone Validation effect
  useEffect(() => {
    if (!phone) {
      setPhoneStatus('idle');
      return;
    }

    const validatePhone = async () => {
      if (phone.length < 8) {
        setPhoneStatus('idle');
        return;
      }
      
      setPhoneStatus('checking');
      const isTaken = await checkDatabase('phone', phone);
      if (isTaken) {
        setPhoneStatus('taken');
        setPhoneMessage("Nomor telepon ini sudah terdaftar.");
      } else {
        setPhoneStatus('valid');
        setPhoneMessage("");
      }
    };

    const timer = setTimeout(validatePhone, 500);
    return () => clearTimeout(timer);
  }, [phone]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const sendOtp = async () => {
    if (!formData.email) {
      alert("Silakan masukkan email terlebih dahulu.");
      return;
    }

    setIsEmailSending(true);
    // Generate 4 digit OTP
    const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setExpectedOtp(generatedOtp);
    
    try {
      await emailjs.send(
        'cyber_mail', 
        'verify-template', 
        {
          to_name: formData.name || "Pengguna",
          to_email: formData.email,
          email: formData.email,
          user_email: formData.email,
          reply_to: formData.email,
          otp_code: generatedOtp,
          email_context: "pendaftaran akun baru"
        }, 
        'iASzMLkCosI_uqkJO'
      );
      setIsOtpVisible(true);
      setTimer(180); // 3 minutes
      setOtpValues(['', '', '', '']);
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
    if (value !== '' && index < 3) {
      otpInputsLayoutRef.current[index + 1]?.focus();
    }

    // Auto verify if all filled
    if (newOtp.every(v => v !== '') && newOtp.join('') === expectedOtp) {
      setTimeout(() => {
        setIsEmailVerified(true);
        setIsOtpVisible(false);
      }, 300);
    } else if (newOtp.every(v => v !== '') && newOtp.join('') !== expectedOtp) {
       // Optional: error handling could go here or we can let user click verify
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && otpValues[index] === '' && index > 0) {
      otpInputsLayoutRef.current[index - 1]?.focus();
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEmailVerified) {
      alert("Silakan verifikasi email Anda terlebih dahulu.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      alert("Kata sandi tidak cocok!");
      return;
    }
    
    setIsLoading(true);
    // Simulate real register saving process
    setTimeout(() => {
      setIsLoading(false);
      navigate('/login', { state: { successMsg: "Registrasi berhasil! Silakan masuk." } });
    }, 1500);
  };

  return (
    <div className="h-screen bg-slate-50 flex flex-col md:flex-row overflow-hidden">
      {/* Left Banner (Desktop) */}
      <div className="hidden md:flex w-1/2 bg-[#5C4C3C] p-12 flex-col justify-between relative overflow-hidden shrink-0">
        <img src="https://picsum.photos/seed/purwakarta/1080/1920" alt="Background" className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />
        
        <div className="z-10 cursor-pointer w-fit" onClick={() => navigate('/')}>
          <div className="flex items-center gap-2">
            <img src="/images/purwakita-logo-icon-white.png" alt="Logo" className="w-10 h-10 object-contain drop-shadow-md" />
            <img src="/images/purwakita-logo-text-white.png" alt="Purwakita" className="h-6 object-contain drop-shadow-md" />
          </div>
        </div>

        <div className="z-10 text-white max-w-sm">
          <h1 className="text-4xl font-bold mb-4 drop-shadow-lg">Mulai Petualangan Barumu</h1>
          <p className="text-white/90 leading-relaxed drop-shadow-md">
            Bergabunglah dengan ribuan penjelajah lainnya. Temukan, simpan, dan bagikan momen terbaik Anda di Purwakarta.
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
            <img src="/images/purwakita-logo-text-white.png" alt="Purwakita" className="h-5 object-contain drop-shadow-md" />
          </div>
          <div className="w-10" /> {/* Spacer */}
        </div>

        <div className="relative z-10 px-6 text-white text-center">
            <h2 className="text-2xl font-bold mb-2 drop-shadow-lg">Buat Akun Baru ✨</h2>
            <p className="text-white/90 text-sm drop-shadow-md px-4">Lengkapi data diri Anda di bawah ini untuk memulai.</p>
        </div>
      </div>

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col justify-center px-6 md:px-12 xl:px-24 bg-white relative z-20 md:z-0 -mt-6 md:mt-0 rounded-t-[2.5rem] md:rounded-none pt-6 overflow-y-auto shadow-[0_-8px_30px_rgba(0,0,0,0.1)] md:shadow-none hide-scrollbar">
        
        {/* Bottom Sheet Indicator for Mobile */}
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6 md:hidden shrink-0" />

        <div className="w-full max-w-md mx-auto flex flex-col shrink-0 pb-6 my-auto">
          
          <AnimatePresence mode="wait">
              <motion.div
                key="register-form"
                className="flex flex-col flex-1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8 shrink-0 hidden md:block">
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">Buat Akun Baru ✨</h2>
                  <p className="text-slate-500 text-sm md:text-base">Lengkapi data diri Anda di bawah ini untuk memulai.</p>
                </div>

                <form onSubmit={handleRegister} className="space-y-4 flex flex-col flex-1">
                  
                  <div className="shrink-0 space-y-4">
                    {/* Nama Lengkap */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Nama Lengkap</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Masukkan nama lengkap"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-purwa-green/20 focus:border-purwa-green transition-all"
                        required
                      />
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    </div>
                  </div>

                  {/* Username */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Username</label>
                    <div className="relative">
                      <input 
                        type="text"
                        name="username" 
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="johndoe_123"
                        className={cn(
                          "w-full bg-slate-50 border rounded-xl py-3 pl-11 pr-10 text-sm focus:outline-none focus:ring-2 transition-all",
                          (usernameStatus === 'invalid' || usernameStatus === 'taken') ? "border-red-400 focus:ring-red-400/20 focus:border-red-400" :
                          (usernameStatus === 'valid') ? "border-purwa-green focus:ring-purwa-green/20 focus:border-purwa-green" :
                          "border-slate-200 focus:ring-purwa-green/20 focus:border-purwa-green"
                        )}
                        required
                      />
                      <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      
                      {/* Validation Icons */}
                      <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        {usernameStatus === 'checking' && <Loader2 size={18} className="animate-spin text-slate-400" />}
                        {usernameStatus === 'valid' && <CheckCircle2 size={18} className="text-purwa-green" />}
                        {(usernameStatus === 'invalid' || usernameStatus === 'taken') && <XCircle size={18} className="text-red-500" />}
                      </div>
                    </div>
                    {/* Validation Message */}
                    {usernameStatus !== 'idle' && usernameStatus !== 'checking' && (
                      <p className={cn(
                        "text-xs mt-1.5 ml-1 flex items-start gap-1 font-medium",
                        usernameStatus === 'valid' ? "text-purwa-green" : "text-red-500"
                      )}>
                        {usernameStatus === 'valid' ? <CheckCircle2 size={14} className="mt-0.5 shrink-0" /> : <AlertCircle size={14} className="mt-0.5 shrink-0" />}
                        {usernameMessage}
                      </p>
                    )}
                  </div>
                  
                  {/* Phone Number */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Nomor Telepon</label>
                    <div className="relative">
                      <PhoneInput value={phone} onChange={setPhone} required />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                        {phoneStatus === 'checking' && <Loader2 size={18} className="animate-spin text-slate-400" />}
                        {phoneStatus === 'valid' && <CheckCircle2 size={18} className="text-purwa-green" />}
                        {phoneStatus === 'taken' && <XCircle size={18} className="text-red-500" />}
                      </div>
                    </div>
                    {phoneStatus === 'taken' && (
                      <p className="text-xs text-red-500 mt-1.5 ml-1 flex items-start gap-1 font-medium">
                        <AlertCircle size={14} className="mt-0.5 shrink-0" /> {phoneMessage}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <div className="relative flex-1">
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Masukkan email Anda"
                          className={cn(
                            "w-full bg-slate-50 border rounded-xl py-3 pl-11 pr-10 text-sm focus:outline-none focus:ring-2 transition-all",
                            (emailStatus === 'invalid' || emailStatus === 'taken') ? "border-red-400 focus:ring-red-400/20 focus:border-red-400" :
                            (isEmailVerified) ? "border-transparent bg-slate-100 text-slate-500" :
                            "border-slate-200 focus:ring-purwa-green/20 focus:border-purwa-green"
                          )}
                          required
                          disabled={isEmailVerified || isOtpVisible || isEmailSending}
                        />
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        
                        <div className="absolute right-4 top-1/2 -translate-y-1/2">
                          {emailStatus === 'checking' && !isEmailVerified && <Loader2 size={18} className="animate-spin text-slate-400" />}
                          {isEmailVerified && <CheckCircle2 size={18} className="text-purwa-green" />}
                          {!isEmailVerified && (emailStatus === 'invalid' || emailStatus === 'taken') && <XCircle size={18} className="text-red-500" />}
                        </div>
                      </div>
                      
                      {!isEmailVerified && (
                        <button
                          type="button"
                          onClick={sendOtp}
                          disabled={isEmailSending || isOtpVisible || emailStatus !== 'valid'}
                          className="px-4 py-3 bg-purwa-green text-white text-sm font-medium rounded-xl hover:bg-purwa-green-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0 flex items-center justify-center min-w-[100px]"
                        >
                          {isEmailSending ? <Loader2 size={18} className="animate-spin" /> : "Verifikasi"}
                        </button>
                      )}
                    </div>
                    
                    {!isEmailVerified && (emailStatus === 'invalid' || emailStatus === 'taken') && (
                      <p className="text-xs text-red-500 mt-1.5 ml-1 flex items-start gap-1 font-medium">
                        <AlertCircle size={14} className="mt-0.5 shrink-0" /> {emailMessage}
                      </p>
                    )}

                    {/* Inline OTP Input Area */}
                    <AnimatePresence>
                      {isOtpVisible && !isEmailVerified && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                            <div className="flex justify-between items-center mb-3">
                              <p className="text-xs font-semibold text-slate-700">Masukkan 4 digit kode OTP</p>
                              <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded text-slate-600 border border-slate-200">
                                {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
                              </span>
                            </div>
                            
                            <div className="flex gap-3 justify-center mb-4">
                              {otpValues.map((digit, index) => (
                                <input
                                  key={`otp-${index}`}
                                  ref={(el) => { otpInputsLayoutRef.current[index] = el; }}
                                  type="text"
                                  maxLength={1}
                                  value={digit}
                                  onChange={(e) => handleOtpChange(index, e.target.value)}
                                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                                  className="w-12 h-14 md:w-14 md:h-16 text-center text-2xl font-bold bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-purwa-green/20 focus:border-purwa-green transition-all"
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
                              <div className="text-center mt-4">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsOtpVisible(false);
                                    setIsEmailVerified(false);
                                    setTimer(0);
                                    setOtpValues(['', '', '', '']);
                                  }}
                                  className="text-xs text-slate-500 hover:text-slate-800 underline transition-colors"
                                >
                                  Salah alamat email? Ganti Email
                                </button>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Kata Sandi</label>
                    <div className="relative">
                      <input 
                        type={showPassword ? "text" : "password"} 
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Buat kata sandi"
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
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Konfirmasi Kata Sandi</label>
                    <div className="relative">
                      <input 
                        type={showConfirmPassword ? "text" : "password"} 
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Ulangi kata sandi"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-purwa-green/20 focus:border-purwa-green transition-all"
                        required
                      />
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <button 
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-purwa-green transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                  </div>

                  <div className="mt-auto sticky bottom-0 left-0 right-0 bg-white pt-2 pb-4 z-10 md:static md:mt-6 md:pb-0">
                    <button 
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-3.5 bg-slate-800 text-white font-bold rounded-xl hover:bg-black transition-colors shadow-lg shadow-black/10 flex items-center justify-center gap-2"
                    >
                      {isLoading ? <Loader2 size={20} className="animate-spin" /> : "Mendaftar"}
                    </button>

                    <div className="mt-4 text-center">
                      <p className="text-sm text-slate-500">
                        Sudah punya akun?{' '}
                        <Link to="/login" className="font-bold text-purwa-green hover:underline">
                          Masuk Sekarang
                        </Link>
                      </p>
                    </div>
                  </div>
                </form>
              </motion.div>
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}
