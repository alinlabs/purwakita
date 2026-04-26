import { ArrowLeft, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { cn } from '../../lib/utils';

export default function BantuanFaq() {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Bagaimana cara memesan penginapan melalui aplikasi ini?",
      a: "Anda dapat menuju halaman 'Eksplorasi' lalu pilih tab 'Penginapan'. Pilih penginapan yang Anda inginkan, lalu tekan tombol 'Pesan Sekarang' dan ikuti instruksi pembayaran di layar."
    },
    {
      q: "Apakah layanan AI berbayar?",
      a: "Asisten AI kami saat ini dapat digunakan secara gratis untuk membantu Anda merencanakan perjalanan, mencari rekomendasi kuliner, dan mendapatkan informasi seputar Purwakarta."
    },
    {
      q: "Bagaimana cara membatalkan pesanan di Pasar Digital?",
      a: "Anda dapat membatalkan pesanan melalui menu Profil -> Pesanan Saya, selama pesanan belum diproses oleh penjual. Pesanan yang sudah dikirim tidak dapat dibatalkan melalui sistem."
    },
    {
      q: "Apakah pembayaran saya aman?",
      a: "Ya, kami menggunakan sistem enkripsi standar industri dan bekerja sama dengan penyedia gerbang pembayaran resmi. Data finansial Anda dijamin kerahasiaannya."
    },
    {
      q: "Bagaimana cara berjualan di Pasar Digital Purwakita?",
      a: "Untuk mendaftar sebagai penjual, silakan buka menu Akun, lalu pilih 'Mulai Berjualan'. Tim kami akan memverifikasi data Anda dalam waktu maksimal 2x24 jam."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-8">
      <div className="max-w-3xl mx-auto p-4 md:p-8 space-y-6">
        <div className="bg-gradient-to-br from-purwa-green/90 to-purwa-blue/90 rounded-2xl p-6 md:p-10 text-white shadow-md">
          <h2 className="text-2xl font-bold mb-2">Halo, ada yang bisa kami bantu?</h2>
          <p className="text-white/80 md:text-lg">Temukan jawaban dari pertanyaan yang sering diajukan di bawah ini.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 shrink-0 mt-6">
          <h3 className="font-bold text-lg text-slate-800 mb-4 px-2">Pertanyaan Populer</h3>
          
          <div className="space-y-2">
            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className={cn(
                  "border rounded-xl transition-all duration-300",
                  openIndex === idx ? "border-purwa-green bg-purwa-green/5 shadow-sm" : "border-slate-100 bg-white hover:border-slate-200"
                )}
              >
                <button 
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-4 text-left focus:outline-none"
                >
                  <span className="font-medium text-slate-800 pr-4">{faq.q}</span>
                  <ChevronDown className={cn("shrink-0 text-slate-400 transition-transform duration-300", openIndex === idx && "rotate-180 text-purwa-green")} size={20} />
                </button>
                <div 
                  className={cn(
                    "overflow-hidden transition-all duration-300 ease-in-out",
                    openIndex === idx ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                  )}
                >
                  <div className="p-4 pt-0 text-slate-600 text-sm leading-relaxed border-t border-purwa-green/10 mt-2">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 text-center">
          <h3 className="font-bold text-slate-800 mb-2">Masih Butuh Bantuan?</h3>
          <p className="text-sm text-slate-600 mb-6">Tim dukungan pelanggan kami siap membantu Anda setiap hari Senin - Jumat, pukul 08.00 - 17.00 WIB.</p>
          <button className="px-6 py-2.5 bg-purwa-green text-white font-bold rounded-full hover:bg-purwa-green-dark transition-colors shadow-sm">
            Hubungi Customer Service
          </button>
        </div>
      </div>
    </div>
  );
}
