import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function KebijakanPrivasi() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-8">
      <div className="max-w-3xl mx-auto p-4 md:p-8 space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
          <div className="prose prose-slate max-w-none text-sm md:text-base leading-relaxed">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Kebijakan Privasi</h2>
            <p className="text-slate-600 mb-4">
              Pembaruan Terakhir: Januari 2026
            </p>
            <p className="text-slate-600 mb-6">
              Platform Purwakita ("kami", "milik kami", atau "kita") menganggap privasi Anda secara serius. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, membagikan, dan melindungi informasi pribadi Anda secara fisik maupun digital melalui aplikasi kami.
            </p>

            <h3 className="font-bold text-slate-800 mb-2 mt-6">1. Informasi yang Kami Kumpulkan</h3>
            <ul className="list-disc pl-5 text-slate-600 mb-6 space-y-2">
              <li><strong>Informasi Pribadi:</strong> Nama, alamat email, nomor telepon, dan data lain yang Anda berikan saat pendaftaran.</li>
              <li><strong>Data Penggunaan:</strong> Informasi tentang bagaimana Anda berinteraksi dengan aplikasi (cth: halaman yang dikunjungi, riwayat transaksi).</li>
              <li><strong>Data Lokasi:</strong> Lokasi geografis (hanya jika Anda telah memberikan izin) untuk memberikan layanan atau penawaran berbasis lokasi terdekat.</li>
            </ul>

            <h3 className="font-bold text-slate-800 mb-2 mt-6">2. Penggunaan Informasi</h3>
            <p className="text-slate-600 mb-6">
              Kami menggunakan data yang terkumpul untuk memfasilitasi transaksi, menyempurnakan rekomendasi, mendeteksi penipuan, dan memberikan pengalaman aplikasi yang lebih personal. Kami tidak akan menjual atau menyewakan informasi pribadi Anda kepada pihak ketiga.
            </p>

            <hr className="my-8 border-slate-200" />

            <h2 className="text-xl font-bold text-slate-800 mb-4">Syarat & Ketentuan</h2>

            <h3 className="font-bold text-slate-800 mb-2 mt-6">1. Penggunaan Platform</h3>
            <p className="text-slate-600 mb-6">
              Dengan mengakses dan menggunakan aplikasi ini, Anda setuju untuk mematuhi semua hukum yang berlaku dan bertanggung jawab penuh atas segala bentuk interaksi dan konten yang Anda publikasikan di dalam fitur Komunitas/Forum.
            </p>

            <h3 className="font-bold text-slate-800 mb-2 mt-6">2. Transaksi & Pasar Digital</h3>
            <p className="text-slate-600 mb-6">
              Purwakita bertindak sebagai perantara yang memfasilitasi transaksi antara penjual lokal dan pembeli. Segala bentuk sengketa terkait produk dan jasa dapat diselesaikan menggunakan mekanisme resolusi konflik yang tersedia di Pusat Bantuan kami.
            </p>

            <h3 className="font-bold text-slate-800 mb-2 mt-6">3. Perubahan Ketentuan</h3>
            <p className="text-slate-600 mb-6">
              Kami berhak untuk mengubah, memodifikasi, atau memperbarui kebijakan dan persyaratan ini dari waktu ke waktu. Penggunaan berkelanjutan dari aplikasi ini akan dianggap sebagai penerimaan Anda terhadap perubahan tersebut.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
