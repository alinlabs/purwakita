import React, { useState, useEffect } from 'react';
import { useNavigate, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { HeaderProfil } from './komponen/HeaderProfil';
import { TabPesanan } from './komponen/TabPesanan';
import { Package } from 'lucide-react';

import { RingkasanPribadi } from './konsumen/RingkasanPribadi';
import { EditInfoPribadi } from './konsumen/EditInfoPribadi';
import { KeamananPribadi } from './konsumen/KeamananPribadi';
import { AlamatTersimpan } from './konsumen/AlamatTersimpan';

import { DasborToko } from './bisnis/DasborToko';
import { ManajemenToko } from './bisnis/ManajemenToko';
import { ManajemenProduk } from './bisnis/ManajemenProduk';
import { PesananMasuk } from './bisnis/PesananMasuk';
import ProfilLayout from './ProfilLayout';

export default function ProfilContainer() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoggedIn } = useAuth();
  
  const [isBusinessMode, setIsBusinessMode] = useState(false);
  const [activeTab, setActiveTab] = useState('Ringkasan');

  useEffect(() => {
    if (location.state && location.state.tab) {
      if (['Dasbor', 'Informasi Toko', 'Kelola Produk', 'Pesanan Masuk', 'Keamanan'].includes(location.state.tab)) {
        setIsBusinessMode(true);
        setActiveTab(location.state.tab);
      } else {
        setIsBusinessMode(false);
        setActiveTab(location.state.tab);
      }
      // Replace state so refresh doesn't keep overriding
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, navigate, location.pathname]);

  const personalTabs = ['Ringkasan', 'Informasi Pribadi', 'Alamat Tersimpan', 'Pesanan Saya', 'Keamanan'];
  const businessTabs = ['Dasbor', 'Informasi Toko', 'Kelola Produk', 'Pesanan Masuk', 'Keamanan'];
  const tabs = isBusinessMode ? businessTabs : personalTabs;

  const [personalInfo, setPersonalInfo] = useState({
    name: 'Ahmad Fauzi',
    dob: 'Purwakarta, 15 Agustus 1995',
    bio: 'Suka jalan-jalan mengeksplor alam tersembunyi.',
    email: 'ahmad.fauzi@example.com',
    phone: '+62 812-3456-7890'
  });

  const [addresses, setAddresses] = useState([
    { id: 1, label: 'Rumah', address: 'Jl. Ahmad Yani No. 88, Cipaisan, Purwakarta', isPrimary: true },
    { id: 2, label: 'Kantor', address: 'Gedung Plaza, Jl. Veteran, Nagri Kaler, Purwakarta', isPrimary: false },
  ]);

  const [storeInfo, setStoreInfo] = useState({
    name: 'Toko Kriya Purwa',
    description: 'Menjual berbagai kerajinan tangan khas lokal Purwakarta.',
    address: 'Jl. Ahmad Yani No. 88, Cipaisan, Purwakarta'
  });

  const [products] = useState([
    { id: '1', name: 'Anyaman Bambu Khas', price: 'Rp 150.000', stock: 12, sales: 45, image: 'https://images.unsplash.com/photo-1590725140246-20092eb281bc?q=80&w=200&auto=format&fit=crop' },
    { id: '2', name: 'Keramik Plered', price: 'Rp 85.000', stock: 8, sales: 112, image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=200&auto=format&fit=crop' },
  ]);

  const [incomingOrders] = useState([
    { id: 'BID-202604-012', customer: 'Budi Santoso', title: 'Anyaman Bambu Khas (x2)', date: '17 Apr 2026', total: 'Rp 300.000', status: 'Baru' },
    { id: 'BID-202604-010', customer: 'Siti Aminah', title: 'Keramik Plered (x1)', date: '16 Apr 2026', total: 'Rp 85.000', status: 'Dikirim' },
  ]);

  const [orders] = useState([
    { id: 'ORD-202604-001', status: 'Process', title: 'Produk Anyaman Bambu', date: '16 Apr 2026', total: 'Rp 150.000', icon: Package },
    { id: 'ORD-202604-002', status: 'Payment', title: 'Tiket Masuk Waduk Jatiluhur', date: '17 Apr 2026', total: 'Rp 50.000', icon: Package },
  ]);

  const toggleBusinessMode = () => {
    setIsBusinessMode(!isBusinessMode);
    setActiveTab(!isBusinessMode ? 'Dasbor' : 'Ringkasan');
  };

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  const renderActiveTabContent = () => {
    // Personal Tabs
    if (activeTab === 'Ringkasan') return <RingkasanPribadi personalInfo={personalInfo} toggleBusinessMode={toggleBusinessMode} />;
    if (activeTab === 'Informasi Pribadi') return <EditInfoPribadi personalInfo={personalInfo} setPersonalInfo={setPersonalInfo} />;
    if (activeTab === 'Alamat Tersimpan') return <AlamatTersimpan addresses={addresses} setAddresses={setAddresses} />;
    if (activeTab === 'Pesanan Saya') return <TabPesanan orders={orders} navigate={navigate} />;
    
    // Shared Tabs
    if (activeTab === 'Keamanan') return <KeamananPribadi personalInfo={personalInfo} setPersonalInfo={setPersonalInfo} />;
    
    // Business Tabs
    if (activeTab === 'Dasbor') return <DasborToko storeInfo={storeInfo} toggleBusinessMode={toggleBusinessMode} productsCount={products.length} setActiveTab={setActiveTab} />;
    if (activeTab === 'Informasi Toko') return <ManajemenToko storeInfo={storeInfo} setStoreInfo={setStoreInfo} />;
    if (activeTab === 'Kelola Produk') return <ManajemenProduk products={products} />;
    if (activeTab === 'Pesanan Masuk') return <PesananMasuk incomingOrders={incomingOrders} />;
    
    return null;
  };

  return (
    <ProfilLayout 
      header={
        <HeaderProfil 
          isBusinessMode={isBusinessMode}
          storeInfo={storeInfo}
          personalInfo={personalInfo}
          tabs={tabs}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      }
      activeTabContent={renderActiveTabContent()}
    />
  );
}
