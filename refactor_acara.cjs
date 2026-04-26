const fs = require('fs');

let sql = fs.readFileSync('public/sql/acara.sql', 'utf8');

// Replace table creation
sql = sql.replace(
  '  tiket JSON\n);',
  '  tiket JSON,\n  voucher JSON,\n  sampul VARCHAR(255)\n);'
);

// Replace INSERT INTO statement
sql = sql.replace(
  'INSERT INTO acara (id, judul, kategori, tanggal, lokasi, video, gambar, deskripsi, sorotan, informasi_penting, pembicara_acara, jadwal_acara, fasilitas, testimoni, penyelenggara, logo_penyelenggara, kontak, tiket) VALUES',
  'INSERT INTO acara (id, judul, kategori, tanggal, lokasi, video, gambar, deskripsi, sorotan, informasi_penting, pembicara_acara, jadwal_acara, fasilitas, testimoni, penyelenggara, logo_penyelenggara, kontak, tiket, voucher, sampul) VALUES'
);

// Append values to each tuple
const regex = /\),\n\(/g;
// actually it's easier to split by "),\n(" or replace
// Every row ends with `\n),` or `\n);`
// But wait, the last column currently is tiket JSON which is '[{...}]'
// Let's replace `]'\n)` with `]', '[{"judul": "Diskon 50%", "deskripsi": "Potongan tiket masuk acara.", "syarat": "Minimal beli 2 tiket", "potongan": "50%", "kode_voucher": "ACARASERU"}]', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop'\n)`

sql = sql.replace(
  /\]'\n\)/g,
  `]', '[{"judul": "Potongan Harga Menarik", "deskripsi": "Dapatkan diskon untuk acara ini.", "syarat": "Tidak ada syarat khusus", "potongan": "15%", "kode_voucher": "EVENTPWK"}]', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop'\n)`
);

sql = sql.replace(
  /\]'\n\);/g,
  `]', '[{"judul": "Potongan Harga Menarik", "deskripsi": "Dapatkan diskon untuk acara ini.", "syarat": "Tidak ada syarat khusus", "potongan": "15%", "kode_voucher": "EVENTPWK"}]', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop'\n);`
);

fs.writeFileSync('public/sql/acara.sql', sql);
