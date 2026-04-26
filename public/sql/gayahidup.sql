-- =========================================================================
-- TABEL: GAYA_HIDUP
-- =========================================================================

DROP TABLE IF EXISTS gaya_hidup;
CREATE TABLE gaya_hidup (
  id VARCHAR(50) PRIMARY KEY,
  nama VARCHAR(255),
  kategori VARCHAR(100),
  video VARCHAR(255),
  gambar JSON,
  lokasi VARCHAR(255),
  deskripsi TEXT,
  sorotan JSON,
  aktivitas TEXT,
  fasilitas JSON,
  informasi_penting JSON
);

INSERT INTO gaya_hidup ("id", "nama", "kategori", "video", "gambar", "lokasi", "deskripsi", "sorotan", "aktivitas", "fasilitas", "informasi_penting") VALUES ('GHD-0001', 'Car Free Day Situ Buleud', 'Kesehatan & Olahraga', 'https://www.youtube.com/watch?v=yP5P8bW_T6w', '["/images/dummy/placeholder/gambar-gayahidup.png"]', 'https://maps.google.com/maps?q=Kawasan%20Situ%20Buleud', 'Kegiatan rutin santai di minggu pagi untuk lari, senam, atau sekadar berjalan kaki mengitari danau indah Situ Buleud bersama teman dan keluarga.', '["Jalur lari mengelilingi udara segar danau","Area senam massal dengan instruktur lokal","Bebas dari polusi kendaraan di Minggu pagi"]', '[{"judul":"Lari Pagi","deskripsi":"Bisa jogging mengelilingi ring sekitar Situ Buleud sejuk."},{"judul":"Kuliner Pagi","deskripsi":"Mencicipi sarapan bubur ayam atau surabi di pinggiran luar area."}]', '["Area Jogging Track","Toilet Umum Terjaga","Taman Duduk Santai","Pos Layanan Darurat"]', '{"Jam Berlaku": "CFD dilaksanakan setiap Minggu pukul 06.00 - 09:00.", "Aturan Hewan Peliharaan": "Diperbolehkan membawa hewan asal kotoran selalu dibersihkan (Pabrik khusus)."}');
INSERT INTO gaya_hidup ("id", "nama", "kategori", "video", "gambar", "lokasi", "deskripsi", "sorotan", "aktivitas", "fasilitas", "informasi_penting") VALUES ('GHD-0002', 'Nongkrong Malam di Alun-Alun', 'Bersantai', 'https://www.youtube.com/watch?v=yP5P8bW_T6w', '["/images/dummy/placeholder/gambar-gayahidup.png"]', 'https://maps.google.com/maps?q=Alun-Alun%20Purwakarta', 'Menikmati suasana malam asri khas kota di Alun-Alun Purwakarta. Sering dimanfaatkan anak muda untuk berkumpul dan bersosialisasi.', '["Kerlap-kerlip lampu kota yang asri pada malam hari","Banyak spot lesehan di rumput sintesis yang nyaman","Udara kota segar berkat banyak pepohonan"]', '[{"judul":"Bersantai Lepas Penat","deskripsi":"Duduk-duduk santai menikmati semilir angin malam selepas kerja."},{"judul":"Naik Odong-Odong","deskripsi":"Kegiatan seru mengitari seputaran alun alun naik kendaraan hias."}]', '["Rumput Sintetis","Pedagang Asongan Terkontrol","Penerangan Taman","Area Parkir Resmi"]', '{"Waktu Tutup": "Harap bubar sebelum larut malam (pkl 23.00) agar tidak mengganggu ketertiban.", "Kebersihan": "Dilarang membuang sampah sembarangan di rumput buatan."}');
INSERT INTO gaya_hidup ("id", "nama", "kategori", "video", "gambar", "lokasi", "deskripsi", "sorotan", "aktivitas", "fasilitas", "informasi_penting") VALUES ('GHD-0003', 'Bazaar & Night Market', 'Belanja', 'https://www.youtube.com/watch?v=yP5P8bW_T6w', '["/images/dummy/placeholder/gambar-gayahidup.png"]', 'https://maps.google.com/maps?q=Kawasan%20Pasar%20Baru', 'Pasar malam yang meriah di akhir pekan. Cocok untuk mencari pakaian, mainan, hingga menikmati jajanan khas Purwakarta sambil jalan-jalan santai.', '["Berbagai jajanan kaki lima khas Purwakarta dan modern","Penjual pakaian lokal dengan diskon besar-besaran","Terdapat panggung hiburan musik rakyat"]', '[{"judul":"Wisata Belanja","deskripsi":"Berburu baju dan celana diskonan akhir bulan."},{"judul":"Kuliner Murah","deskripsi":"Jajan berbagai sosis bakar, telor gulung, dan dimsum."}]', '["Kios Tenda","Area Makan Bersama","Tempat Sampah Temporer"]', '{"Parkiran": "Cukup padat, disarankan datang menggunakan sepeda motor.", "Sistem Pembayaran": "Bawa uang tunai lebih karena beberapa stand belum support pembayaran digital."}');
