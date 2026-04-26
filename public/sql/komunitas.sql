-- =========================================================================
-- TABEL: KOMUNITAS
-- =========================================================================

DROP TABLE IF EXISTS komunitas;
CREATE TABLE komunitas (
  id VARCHAR(50) PRIMARY KEY,
  nama VARCHAR(255),
  kategori VARCHAR(100),
  video VARCHAR(255),
  gambar JSON,
  harga TEXT,
  lokasi VARCHAR(255),
  deskripsi TEXT,
  sorotan JSON,
  informasi_penting JSON,
  jadwal_kumpul JSON,
  pengurus TEXT,
  galeri_kegiatan TEXT,
  fasilitas JSON,
  testimoni JSON
);

INSERT INTO komunitas ("id", "penulis", "avatar", "waktu", "konten", "label_tag", "jumlah_suka", "jumlah_komentar", "pratinjau_tautan", "video", "gambar", "perusahaan", "posisi", "tanggal_acara", "lokasi", "harga") VALUES ('KMT-0001', 'Budi Santoso', 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=150&auto=format&fit=crop', '2026-04-22 08:00:00', 'Teman-teman, cek artikel menarik tentang potensi wisata tersembunyi di Purwakarta ini! Ada yang pernah ke tempat-tempat yang disebut di sini?', 'Diskusi', 24, 12, '{"judul":"5 Surga Tersembunyi di Pelosok Purwakarta","domain":"wisata-jabar.id","gambar":"https://images.unsplash.com/photo-1470071131384-001b85755b36?q=80&w=400&auto=format&fit=crop"}', 'https://www.youtube.com/watch?v=yP5P8bW_T6w', NULL, NULL, NULL, NULL, 'https://maps.google.com/maps?q=Jl.%20Alternatif%20Kawasan%20Purwakarta%20No.%201%2C%20Jawa%20Barat', 'Data harga belum diset');
INSERT INTO komunitas ("id", "penulis", "avatar", "waktu", "konten", "label_tag", "jumlah_suka", "jumlah_komentar", "pratinjau_tautan", "video", "gambar", "perusahaan", "posisi", "tanggal_acara", "lokasi", "harga") VALUES ('KMT-0002', 'Siti Aminah', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop', '2026-04-22 05:00:00', 'Dibutuhkan segera untuk mengisi posisi kasir di cabang baru kami daerah Sadang. Khusus berdomisili di Purwakarta, silahkan kirim CV ya!', 'Lowongan', 8, 3, NULL, 'https://www.youtube.com/watch?v=yP5P8bW_T6w', NULL, 'Kopi Susu Senja', 'Kasir & Barista (Part-Time)', NULL, 'https://maps.google.com/maps?q=Jl.%20Alternatif%20Kawasan%20Purwakarta%20No.%201%2C%20Jawa%20Barat', 'Data harga belum diset');
INSERT INTO komunitas ("id", "penulis", "avatar", "waktu", "konten", "label_tag", "jumlah_suka", "jumlah_komentar", "pratinjau_tautan", "video", "gambar", "perusahaan", "posisi", "tanggal_acara", "lokasi", "harga") VALUES ('KMT-0003', 'Komunitas Fotografi Purwakarta', 'https://images.unsplash.com/photo-1516815231560-8f41ec531527?q=80&w=150&auto=format&fit=crop', '2026-04-21 10:00:00', 'Hunting foto bareng yuk minggu depan di Waduk Jatiluhur! Terbuka untuk umum dan gratis. Kumpul di pintu masuk Waduk.', 'Event', 156, 45, NULL, 'https://www.youtube.com/watch?v=yP5P8bW_T6w', NULL, NULL, NULL, '2026-04-24', 'https://maps.google.com/maps?q=Waduk%20Jatiluhur', 'Data harga belum diset');
INSERT INTO komunitas ("id", "penulis", "avatar", "waktu", "konten", "label_tag", "jumlah_suka", "jumlah_komentar", "pratinjau_tautan", "video", "gambar", "perusahaan", "posisi", "tanggal_acara", "lokasi", "harga") VALUES ('KMT-0004', 'Ahmad Dani', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop', '2026-04-20 10:00:00', 'WTS Simping Kaum Asli rasa kencur dan keju. Kualitas dijamin renyah dan baru produksi hari ini. Minat bisa langsung DM atau WA (ada di bio).', 'Jual Beli', 45, 21, NULL, 'https://www.youtube.com/watch?v=yP5P8bW_T6w', '["https://images.unsplash.com/photo-1599598425947-330026e6ae8e?q=80&w=500&auto=format&fit=crop"]', NULL, NULL, NULL, 'https://maps.google.com/maps?q=Jl.%20Alternatif%20Kawasan%20Purwakarta%20No.%201%2C%20Jawa%20Barat', '15000/bungkus');
