import React from 'react';

interface BerandaLayoutProps {
  banner: React.ReactNode;
  menuCepat: React.ReactNode;
  sliderMobile: React.ReactNode;
  wisataPopuler: React.ReactNode;
  kulinerTerbaik: React.ReactNode;
  penginapanRekomendasi: React.ReactNode;
  gayaHidup: React.ReactNode;
  pasarDigital: React.ReactNode;
  eventMendatang: React.ReactNode;
  budayaTerkini: React.ReactNode;
}

export default function BerandaLayout({
  banner,
  menuCepat,
  sliderMobile,
  wisataPopuler,
  kulinerTerbaik,
  penginapanRekomendasi,
  gayaHidup,
  pasarDigital,
  eventMendatang,
  budayaTerkini
}: BerandaLayoutProps) {
  return (
    <div className="flex flex-col bg-white min-h-screen pb-24 md:pb-12">
      {/* Banner Utama / Hero */}
      <div className="w-full">
        {banner}
      </div>

      {/* 
        Kontainer Pembatas (Wrapper Utama) 
        Tidak menggunakan px ekstra disini, karena komponen di dalamnya sudah memiliki px-4 md:px-8
      */}
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-8 md:gap-12 mt-6 md:mt-8">
        
        {/* Menu Cepat Kategori */}
        <div className="w-full">
          {menuCepat}
        </div>
        
        {/* Slider Mobile (Hanya tampil di Mobile Layout) */}
        <div className="w-full md:hidden">
          {sliderMobile}
        </div>

        {/* Section Tempat Populer */}
        <div className="w-full overflow-hidden">
          {wisataPopuler}
        </div>

        {/* Section Kuliner Terbaik */}
        <div className="w-full overflow-hidden">
          {kulinerTerbaik}
        </div>

        {/* Section Penginapan Rekomendasi */}
        <div className="w-full overflow-hidden">
          {penginapanRekomendasi}
        </div>

        {/* Section Gaya Hidup */}
        <div className="w-full overflow-hidden">
          {gayaHidup}
        </div>

        {/* Section Pasar Digital (Toko & Produk) */}
        <div className="w-full overflow-hidden">
          {pasarDigital}
        </div>

        {/* Section Event Mendatang */}
        <div className="w-full overflow-hidden">
          {eventMendatang}
        </div>

        {/* Section Budaya Terkini */}
        <div className="w-full overflow-hidden">
          {budayaTerkini}
        </div>

      </div>
    </div>
  );
}
