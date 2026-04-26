import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import GulirKeAtas from './components/GulirKeAtas';
import BerandaContainer from './pages/beranda/BerandaContainer';
import Forum from './pages/forum/Forum';
import ProfilContainer from './pages/profil/ProfilContainer';
import ChatAi from './pages/chat/ChatAi';
import Pengaturan from './pages/pengaturan/Pengaturan';
import Masuk from './pages/login/Masuk';
import Daftar from './pages/login/Daftar';
import DaftarKeinginan from './pages/wishlist/DaftarKeinginan';
import Notifikasi from './pages/notifikasi/Notifikasi';
import AcaraContainer from './pages/acara/utama/AcaraContainer';
import DetailContainer from './pages/acara/detail/DetailContainer';
import BudayaContainer from './pages/budaya/utama/BudayaContainer';
import BudayaDetailContainer from './pages/budaya/detail/DetailContainer';
import WisataContainer from './pages/wisata/utama/WisataContainer';
import WisataDetailContainer from './pages/wisata/detail/DetailContainer';
import KulinerContainer from './pages/kuliner/utama/KulinerContainer';
import KulinerDetailContainer from './pages/kuliner/detail/DetailContainer';
import PenginapanContainer from './pages/penginapan/utama/PenginapanContainer';
import PenginapanDetailContainer from './pages/penginapan/detail/DetailContainer';
import TokoContainer from './pages/marketplace/toko/utama/TokoContainer';
import DetailTokoContainer from './pages/marketplace/toko/detail/DetailTokoContainer';
import ProdukContainer from './pages/marketplace/produk/utama/ProdukContainer';
import DetailProdukContainer from './pages/marketplace/produk/detail/DetailProdukContainer';
import GayaHidupContainer from './pages/gayahidup/utama/GayaHidupContainer';
import GayaHidupDetailContainer from './pages/gayahidup/detail/DetailContainer';
import Pembayaran from './pages/marketplace/Pembayaran';
import Tentang from './pages/tentang/Tentang';
import BantuanFaq from './pages/tentang/BantuanFaq';
import KebijakanPrivasi from './pages/tentang/KebijakanPrivasi';
import TentangPurwakarta from './pages/purwakarta/TentangPurwakarta';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminDataManagement from './pages/admin/AdminDataManagement';
import AdminSettings from './pages/admin/AdminSettings';
import { ThemeProvider } from './contexts/ThemeContext';
import { WishlistProvider } from './contexts/KonteksDaftarKeinginan';
import { AuthProvider } from './contexts/AuthContext';
import { AiProvider } from './contexts/AiContext';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <WishlistProvider>
          <BrowserRouter>
            <AiProvider>
              <GulirKeAtas />
              <Routes>
                {/* Routes with Layout (Header/Footer) */}
                <Route path="/" element={<Layout />}>
                  <Route index element={<BerandaContainer />} />
                  <Route path="wisata" element={<WisataContainer />} />
                  <Route path="wisata/:slug" element={<WisataDetailContainer />} />
                  <Route path="kuliner" element={<KulinerContainer />} />
                  <Route path="kuliner/:slug" element={<KulinerDetailContainer />} />
                  <Route path="penginapan" element={<PenginapanContainer />} />
                  <Route path="penginapan/:slug" element={<PenginapanDetailContainer />} />
                  <Route path="acara" element={<AcaraContainer />} />
                  <Route path="acara/:slug" element={<DetailContainer />} />
                  <Route path="budaya" element={<BudayaContainer />} />
                  <Route path="budaya/:slug" element={<BudayaDetailContainer />} />
                  <Route path="lifestyle" element={<GayaHidupContainer />} />
                  <Route path="lifestyle/:slug" element={<GayaHidupDetailContainer />} />
                  <Route path="gayahidup" element={<GayaHidupContainer />} />
                  <Route path="gayahidup/:slug" element={<GayaHidupDetailContainer />} />
                  <Route path="purwakarta" element={<TentangPurwakarta />} />
                  <Route path="ai" element={<ChatAi />} />
                  <Route path="marketplace" element={<ProdukContainer />} />
                  <Route path="marketplace/toko" element={<TokoContainer />} />
                  <Route path="forum" element={<Forum />} />
                  <Route path="profile" element={<ProfilContainer />} />
                  <Route path="profile/payments" element={<Pembayaran />} />
                  <Route path="wishlist" element={<DaftarKeinginan />} />
                  <Route path="notifikasi" element={<Notifikasi />} />
                  <Route path="settings" element={<Pengaturan />} />
                  <Route path="about" element={<Tentang />} />
                  <Route path="help" element={<BantuanFaq />} />
                  <Route path="privacy" element={<KebijakanPrivasi />} />
                  <Route path=":username" element={<DetailTokoContainer />} />
                  <Route path=":username/:produkSlug" element={<DetailProdukContainer />} />
                </Route>
                
                {/* Routes without Layout */}
                <Route path="/login" element={<Masuk />} />
                <Route path="/register" element={<Daftar />} />
                
                {/* Admin Routes */}
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="data" element={<AdminDataManagement />} />
                  <Route path="data/:category" element={<AdminDataManagement />} />
                  <Route path="settings" element={<AdminSettings />} />
                </Route>
              </Routes>
            </AiProvider>
          </BrowserRouter>
        </WishlistProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
