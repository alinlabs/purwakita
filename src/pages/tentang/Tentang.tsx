import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-8">
      <div className="max-w-3xl mx-auto p-4 md:p-8 space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
          <div className="flex justify-center mb-8">
            <img src="/images/purwakita-logo-text-brown.png" alt="Purwakita" className="h-10" />
          </div>
          
          <div className="prose prose-slate max-w-none">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Visi Kami</h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Purwakita adalah platform digital inovatif yang dirancang untuk menjadi pintu gerbang utama bagi masyarakat dan wisatawan. Kami berkomitmen untuk mempromosikan kekayaan budaya, keindahan wisata, dan kelezatan kuliner lokal Purwakarta kepada dunia.
            </p>
            
            <h2 className="text-xl font-bold text-slate-800 mb-4">Misi Kami</h2>
            <ul className="list-disc pl-5 text-slate-600 mb-6 space-y-2">
              <li>Mendukung pertumbuhan ekonomi lokal melalui digitalisasi UMKM.</li>
              <li>Memberikan visibilitas maksimal bagi destinasi wisata tersembunyi.</li>
              <li>Menjadi pusat informasi yang valid dan terpercaya seputar event dan kebudayaan.</li>
              <li>Membangun komunitas digital yang solid antara warga lokal dan pendatang.</li>
            </ul>

            <h2 className="text-xl font-bold text-slate-800 mb-4">Hubungi Kami</h2>
            <p className="text-slate-600 leading-relaxed">
              Punya pertanyaan, saran, atau sekadar ingin menyapa? Jangan ragu untuk menghubungi tim kami melalui:
            </p>
            <div className="mt-4 p-4 bg-slate-50 rounded-xl">
              <p className="text-slate-700 font-medium whitespace-pre-wrap">
                Email: halo@purwakita.com{'\n'}
                Alamat: Jl. Sudirman No. 123, Purwakarta, Jawa Barat, Indonesia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
