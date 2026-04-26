DROP TABLE IF EXISTS penginapan;

CREATE TABLE penginapan (
  id VARCHAR(50) PRIMARY KEY,
  nama VARCHAR(255),
  kategori VARCHAR(100),
  video VARCHAR(255),
  gambar JSON,
  lokasi VARCHAR(255),
  deskripsi TEXT,
  kamar JSON,
  promo_penginapan JSON,
  sorotan JSON,
  informasi_penting JSON,
  testimoni JSON,
  kontak JSON
);

INSERT INTO penginapan (id, nama, kategori, video, gambar, lokasi, deskripsi, kamar, promo_penginapan, sorotan, informasi_penting, testimoni, kontak) VALUES 
(
  'PNG-0001',
  'Harper Purwakarta by ASTON',
  'Hotel Bintang 4',
  'https://www.youtube.com/watch?v=yP5P8bW_T6w',
  '["/images/dummy/placeholder/gambar-penginapan.png"]', 'https://maps.google.com/maps?q=Harper+Purwakarta+Bungursari',
  'Memadukan pesona kenyamanan modern dan desain rustik pedesaan, Harper Purwakarta by ASTON menjadi pilihan utama bagi wisatawan bisnis dan keluarga. Terletak sangat strategis hanya 15 menit dari gerbang tol Cikampek, hotel ini menawarkan kolam renang outdoor yang luas yang dikelilingi oleh pepohonan rindang serta Rustik Bistro & Bar yang legendaris menghidangkan sajian kuliner lokal dan internasional.',
  '[{"nama":"Superior Room","gambar":["/images/dummy/placeholder/gambar-penginapan.png"],"deskripsi":"Kamar berdesain rustik modern dengan dominasi ornamen kayu seluas 22 meter persegi.","ketersediaan":["Makan Pagi (Breakfast)","Akses WiFi","TV Cable"],"harga_normal":650000,"harga_promo":500000}]',
  '[{"id_voucher": 1, "judul": "Diskon Member", "deskripsi": "Promo khusus bagi member yang merayakan hari ulang tahun dengan potongan harga spesial.", "potongan": "15%", "syarat": ["Khusus member terdaftar", "Berlaku saat hari ulang tahun", "Wajib menunjukkan KTP"], "code_voucher": "123VCR321"}, {"id_voucher": 2, "judul": "Promo Weekend", "deskripsi": "Penawaran spesial akhir pekan untuk semua pelanggan dengan minimal transaksi tertentu.", "potongan": "20000", "syarat": ["Berlaku Sabtu & Minggu", "Minimal transaksi Rp100.000"], "code_voucher": "WKND10"}]',
  '["Lokasi Strategis Sangat Dekat Pintu Tol Cikampek & Sadang", "Rustik Bistro & Bar Premium", "Fasilitas Rapat & Konferensi VIP Lengkap"]',
  '{"Check-In": "14:00 WIB", "Check-Out": "12:00 WIB", "Hewan Peliharaan": "Dilarang KERAS membawa hewan masuk area"}',
  '[{"tanggal": "2026-05-15", "id_pengguna": "AKN-2001", "penilaian": 5, "ulasan": "Hotelnya bersih banget, wangi aromaterapinya kerasa dari lobi. Staf resepsionis ramah dan pelayanan sangat gesit pas check in malam hari jam 11 malem.", "lindungi": false}, {"tanggal": "2026-05-18", "id_pengguna": "AKN-2002", "penilaian": 5, "ulasan": "Sarapannya bervariasi dari masakan sunda sampai menu western ada komplit. Anakku paling suka berenang di kolam bawah karena luas dan ada area terangnya buat bocil.", "lindungi": false}]',
  '[{"kontak": {"website": [""], "social_media": {"instagram": [""], "facebook": [""]}, "pesan": {"whatsapp": [""]}, "email": [""], "phone": [""]}}]'
),
(
  'PNG-0002',
  'Prime Plaza Hotel Purwakarta',
  'Hotel Bintang 4 / Resort',
  'https://www.youtube.com/watch?v=yP5P8bW_T6w',
  '["/images/dummy/placeholder/gambar-penginapan.png"]', 'https://maps.google.com/maps?q=Prime+Plaza+Hotel+Purwakarta',
  'Dikelilingi oleh hamparan taman tropis yang rimbun di dalam kawasan oase asri eksklusif Kota Bukit Indah, Prime Plaza Hotel dirancang secara arsitektural sebagai peristirahatan mewah bergaya resort. Berbekal fasilitas rekreasi premium mulai dari kolam renang laguna ekstra besar, pusat kebugaran terpadu, lapangan tenis, sampai arena Kid''s Club, menjadikannya destinasi all-in-one bagi keluarga liburan maupun pesinggah ekspat elit.',
  '[{"nama":"Superior Room Pool View","gambar":["/images/dummy/placeholder/gambar-penginapan.png"],"deskripsi":"Kamar elegan tipe klasik dengan jendela menghadap langsung ke arah pepohonan taman tropis dan ujung laguna.","ketersediaan":["Makan Pagi (Breakfast)","Akses WiFi","TV Cable"],"harga_normal":750000,"harga_promo":580000}]',
  '[{"judul": "Early Booking Promo", "potongan": "Potongan Khusus H-14 20%"}]',
  '["Kolam Renang Laguna Mewah", "Taman Tropis Super Luas nan Eksklusif", "Arena Olahraga Outbond & Dalam Ruangan (Futsal, Tenis, Gym)"]',
  '{"Check-In": "14:00 WIB", "Check-Out": "12:00 WIB", "Deposit Administrasi": "Diperlukan fotokopi KTP dan deposit tunai saat pengambilan kunci"}',
  '[{"tanggal": "2026-06-20", "id_pengguna": "AKN-3001", "penilaian": 5, "ulasan": "Gila pantes banyak bule nginep, ini sih resort vibes banget walau judulnya hotel doang. Area taman jogging-nya hijau royo-royo ngasih pernafasan sehat banget pagi-pagi, recommended staycation bawa keluarga besar.", "lindungi": false}, {"tanggal": "2026-06-21", "id_pengguna": "AKN-3002", "penilaian": 4, "ulasan": "Protokol keamanannya mantap, pas masuk KBI diperiksa detail. Ukuran kasurnya luas banget bikin tidur nyenyak, sayangnya air panas bathtub sempet macet 5 menit sebelum normal lagi. Tp overall top bintang lima banget layanannya.", "lindungi": false}]',
  '[{"kontak": {"website": [""], "social_media": {"instagram": [""], "facebook": [""]}, "pesan": {"whatsapp": [""]}, "email": [""], "phone": [""]}}]'
),
(
  'PNG-0003',
  'Hidden Valley Hills Purwakarta',
  'Resort & Rekreasi',
  'https://www.youtube.com/watch?v=ScMzIvxBSi4',
  '["/images/dummy/placeholder/gambar-penginapan.png"]', 'https://maps.google.com/maps?q=Hidden+Valley+Hills+Purwakarta',
  'Bagaikan melarikan kepenatan mental macetnya ibukota menuju istana dewa di awan! Bertengger megah secara privat di atas perbukitan Desa Sukatani, resor fotogenik ini ditata dengan pilar-pilar batu bata merah raksasa layaknya kuil Romawi. Pengalaman tak tertandingi muncul tatkala menikmati view 360 derajat pegunungan hijau serta pendaran Waduk Jatiluhur dari batas lurus garis cakrawala kolam renang indahnya (Skypool).',
  '[{"nama":"Deluxe Balcony Room","gambar":["/images/dummy/placeholder/gambar-penginapan.png"],"deskripsi":"Kamar luas premium yang membebaskan tamunya menikmati hamparan lembah melalui balkon teras bersantai tanpa dinding penghalang absolut.","ketersediaan":["Makan Pagi (Breakfast)","Akses WiFi","TV Cable"],"harga_normal":800000,"harga_promo":650000}]',
  '[{"judul": "Honeymoon Escape Romantis", "potongan": "Potongan Khusus Free Dinner Setup Malam Hari"}]',
  '["Arsitektur 7 Pilar Romawi nan Megah", "Panaroma Puncak 360 Derajat Mengunci Area Waduk", "Spot Foto Prewedding Ala Peristirahatan Raja"]',
  '{"Buka Puasa Khusus Ramadhan": "Terdapat paket all you can eat senja", "Info Kendaraan": "Pastikan kondisi sistem rem dan tarikan mobil sehat untuk menghadapi jalan menanjak sebelum tiba di parkiran VIP", "Check-In": "14:00 WIB"}',
  '[{"tanggal": "2026-04-05", "id_pengguna": "AKN-4050", "penilaian": 5, "ulasan": "Sumpah ini tempat tuh Instagramable tingkat dewa!! Berasa libur ke Yunani. Makan sore sambil liatin Gunung Lembu dari balkon tuh nyegerin emosi jiwa hahah, makanan nasgornya lumayanlah mengganjal perut.", "lindungi": false}, {"tanggal": "2026-04-06", "id_pengguna": "AKN-4051", "penilaian": 5, "ulasan": "Nggak bakal nyesel nyetir jauh-jauh nekat naik bukit sepi ke sini. Udara paginya tembus kabut tebal serasa di puncak cisarua Bogor. Kalau renang jangan kesorean, airnya bikin menggigil beku cuy hehe.", "lindungi": false}]',
  '[{"kontak": {"website": [""], "social_media": {"instagram": [""], "facebook": [""]}, "pesan": {"whatsapp": [""]}, "email": [""], "phone": [""]}}]'
),
(
  'PNG-0004',
  'Jatiluhur Valley Resort (JVR)',
  'Resort & Rekreasi Wisata Air',
  'https://www.youtube.com/watch?v=kYx8Z0Txyh0',
  '["/images/dummy/placeholder/gambar-penginapan.png"]', 'https://maps.google.com/maps?q=Jatiluhur+Valley+Resort',
  'Tertidur nyenyak dirangkul hembusan angin dari perairan bendungan legendaris raksasa terluas Nusantara. Jatiluhur Valley Resort memposisikan letak jajaran kamarnya persis di tepian bibir danau (Waduk Jatiluhur), menghadiahkan tamu mereka kanvas lanskap sunset berwarna emas di sore hari. Lebih asiknya, resort menyatu terintegrasi dengan akses waterboom bagi anak-anak dan dermaga penyewaan perahu penjelajah keramba ikan.',
  '[{"nama":"Bungalow Tarum Danau","gambar":["/images/dummy/placeholder/gambar-penginapan.png"],"deskripsi":"Bungalow panggung arsitektur menjorok tepian air yang romantis menyatu dengan ritme riak debur jatiluhur nan tenang.","ketersediaan":["Makan Pagi (Breakfast)","Akses WiFi","TV Cable"],"harga_normal":550000,"harga_promo":450000}]',
  '[{"judul": "Liburan Sekolah Ceria", "potongan": "Gratis 2 Tiket Terusan Jatiluhur Waterboom"}]',
  '["Lokasi Posisi Titik Nol Menghadap Langsung Bendungan Terbesar", "Akses Prioritas VIP Waterboom", "Terdapat Spot Memancing Ikan Bakar Tersendiri"]',
  '{"Sistem Retribusi": "Tamu akan dikenakan tiket masuk kawasan PJT Wisata Danau mandiri di gerbang awal saat kedatangan", "Check-In": "14:00 WIB", "Check-Out": "12:00 Maksimal"}',
  '[{"tanggal": "2026-08-29", "id_pengguna": "AKN-5099", "penilaian": 5, "ulasan": "Ini buat tipe liburan yang nggak aneh aneh tapi dapet quality time total. Pas matahari tenggelam nongkrong di balkon bungalow teh bener-bener damai lari dari stres macet JKT.", "lindungi": false}, {"tanggal": "2026-08-30", "id_pengguna": "AKN-5100", "penilaian": 4, "ulasan": "Anakku puas nyebur waterboomnya bolak balik dari hotel gampang banget karena area resort menyatu. Masukan sedikittt aja, karpet kamarnya wangiin dikit lagi pake refresher biar suasananya tambah lux, mantab!!", "lindungi": false}]',
  '[{"kontak": {"website": [""], "social_media": {"instagram": [""], "facebook": [""]}, "pesan": {"whatsapp": [""]}, "email": [""], "phone": [""]}}]'
),
(
  'PNG-0005',
  'Porlak Ecopark & Camp',
  'Glamping / Penginapan Alam',
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  '["/images/dummy/placeholder/gambar-penginapan.png"]', 'https://maps.google.com/maps?q=Porlak+Ecopark+Bojong+Purwakarta',
  'Ide brilian bagi Anda yang ingin berkhemah kembali bersatu dengan lebatnya alam liar purwakarta, tanpa harus mengorbankan waktu mendirikan tenda dan mencari aliran listrik. Area Glamping (Glamorous Camping) di Porlak ini terselimuti secara damai oleh rimbunnya pilar tegak pepohonan Hutan Pinus Bojong. Menghadirkan ekosistem sarana petik buah kebun, peternakan kelinci/kambing edukasi, membakar jagung malam hari, seraya ditemani gemericik embun.',
  '[{"nama":"Glamping Family Tent","gambar":["/images/dummy/placeholder/gambar-penginapan.png"],"deskripsi":"Tenda Dome Canvas militer super tebal anti tembus badai hujan yang sangat lebar melantai, dilengkapi fasilitas saklar terang mengalahkan dinginnya dataran tinggi.","ketersediaan":["Makan Pagi (Breakfast)","Akses WiFi","TV Cable"],"harga_normal":450000,"harga_promo":350000}]',
  '[{"judul": "Promo Back to Nature Bawa Pasukan", "potongan": "Potongan Booking Tunai 50000"}]',
  '["Berkhemah Mewah Tanpa Ribet Bawa Karil / Kompor", "Hawa Ekstra Sejuk Ketinggian Pegunungan Pinus Bojong", "Wahana Outbound Tali Menyilang & Wisata Edukasi"]',
  '{"Sanitasi / KM": "Toilet Sharing Terkonsentrasi di satu block komunal, pastikan ikuti aturan antri MCK", "Jam Hening": "Dilarang memutar musik jedag-jedug kencang setelah jam 22:00 malam untuk kelestarian burung!", "Bawaan Krusial": "Bawalah losion serangga dan jaket parasit ekstra"}',
  '[{"tanggal": "2026-02-10", "id_pengguna": "AKN-8111", "penilaian": 5, "ulasan": "Nggak nyangka kemah tapi colokan HP tetep on, jadi aman buat mamak milenial hehehe. Mas pengelolanya sat set ngerespon panik pas tenda saya kesiram air ujan deres malem-malem dibentengin double flysheet. Keren tanggung jawabnya 100/100.", "lindungi": false}, {"tanggal": "2026-02-11", "id_pengguna": "AKN-8112", "penilaian": 5, "ulasan": "Sabtu minggu bener-bener jadi me time anak jauh dari Ipad dan hape. Seharian nangkep ikan, kasih wortel ke kelinci, naik replika flying fox sampe kucel seneng banget. Udara malemnya nyecep banget asik buat bakar bebakaran.", "lindungi": false}]',
  '[{"kontak": {"website": [""], "social_media": {"instagram": [""], "facebook": [""]}, "pesan": {"whatsapp": [""]}, "email": [""], "phone": [""]}}]'
),
(
  'PNG-0006',
  'Giri Tirta Kahuripan Resort & Spa',
  'Resort & Villa Bintang 4',
  'https://www.youtube.com/watch?v=yP5P8bW_T6w',
  '["/images/dummy/placeholder/gambar-penginapan.png"]', 'https://maps.google.com/maps?q=Resort+Giri+Tirta+Kahuripan+Wanayasa',
  'Berada pada tahta paling puncak di tanah tersohor Wanayasa. Giri Tirta membangun takdir kesempurnaan berkat mahakarya luar biasa; Skypool, kolam renang tanpa batas pandangan (infinity pool) di tepian jurang tebing tinggi yang sukses meruntuhkan garis batas fatamorgana bumi berpagar kabut awan yang turun mencumbu air. Seluruh interior pondokan maupun restoran mewah ini dieksekusi mematuhi nafas pondok ekologi alam kayu memancarkan aura tenang tak bertepi.',
  '[{"nama":"Wooden Cottage Perbukitan VIP","gambar":["/images/dummy/placeholder/gambar-penginapan.png"],"deskripsi":"Pondok vila berbahan racikan ratusan kayu ukir khas rumah panggung sultan pesundan kuno, yang memancarkan aura hangat eksotis sekaligus berdiri menyumbulkan atap pada lereng yang curam elegan.","ketersediaan":["Makan Pagi (Breakfast)","Akses WiFi","TV Cable"],"harga_normal":1050000,"harga_promo":850000}]',
  '[{"judul": "Sweet Escape Honeymoon", "potongan": "Potongan Harga Total Ditambah Set Up Romantic Flower"}]',
  '["Spot Termahal Infinity Skypool Bagaikan Merenangi Langit", "Berjuluk Hawa Terdingin di Utara Jawa Barat (Wanayasa)", "Shuttle Mobil Klasik Khusus Antar Jemput Tamu Eksekusi Elevasi Bukit"]',
  '{"Keamanan Khusus": "Anak Kecil / Balita mutlak dijaga pada radius Skypool saat asyik basah, dilarang meloncat/koprol karena ini konsepnya perenungan relaksasi", "Check-In": "14:00 (Mohon konfirmasi by WA terlebih dahulu)"}',
  '[{"tanggal": "2026-11-17", "id_pengguna": "AKN-2090", "penilaian": 5, "ulasan": "Ini sih the real definisi hotel melayang diatas awan! Berenang jam 7 pagi kabutnya nutupin muka dan airnya tuh diatur anget, jadi nggak beku menggigil tapi syahdu banget parahhh buat bengong liatin daun pala.", "lindungi": false}, {"tanggal": "2026-11-18", "id_pengguna": "AKN-2091", "penilaian": 5, "ulasan": "Karena nginepnya disaat long-weekend stafnya kayanya sedikit keteteran pas nganterin mobil buggy-nya, tapi kesopanannya dimaafkan. Pas malem sunyi total tidur pules dengan aroma bangunan kayu jatinya yang kalem nenangin saraf otak abis ngejar deadline.", "lindungi": false}]',
  '[{"kontak": {"website": [""], "social_media": {"instagram": [""], "facebook": [""]}, "pesan": {"whatsapp": [""]}, "email": [""], "phone": [""]}}]'
);
