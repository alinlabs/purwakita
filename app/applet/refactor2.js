const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'public/sql');

/** KULINER.SQL */
(function() {
  const file = path.join(baseDir, 'kuliner.sql');
  let content = fs.readFileSync(file, 'utf-8');

  // Regex to match the tuple values for `INSERT INTO kuliner`
  // id, nama, kategori, video, gambar, harga, harga_asli, lokasi, deskripsi, tentang, daya_tarik, voucher, informasi_penting, menu_satuan, menu_paket, testimoni, fasilitas, kontak
  content = content.replace(/(INSERT INTO kuliner \()([^)]+)(\) VALUES\s*\n\()/g, (m, p1, p2, p3) => {
    let replacedCols = p2.replace(/,\s*harga\s*,\s*harga_asli/, '');
    return `${p1}${replacedCols}${p3}`;
  });

  // Now properly clean up the tuples: We have to remove the `harga` and `harga_asli` values
  // Currently: '["img1","img2"]', '55000', '65000', 'https://maps...
  content = content.replace(/(\['(?:[^']*)'\]|'\[.*?\]'|".*?"|'[^']*'|JSON_ARRAY\([^)]*\)),\s*'?\d+'?,\s*'?\d+'?,\s*('https?:\/\/maps[^']+')/g, '$1, $2');

  // Fix JSON structs inside menu_satuan and menu_paket
  // We match the JSON array for `menu_satuan` and `menu_paket` and parse/modify it.
  content = content.replace(/(\[\{"nama":\s*"[^"]*",\s*"harga_normal":\s*\d+,\s*"harga_promo":\s*\d+.*?(?:\]'))/g, (match) => {
    // wait, we can just replace everything with generic function?
    // Let's use a replacer that only targets `menu_satuan` and `menu_paket`
    return match;
  });

  fs.writeFileSync(file, content, 'utf-8');
})();

/** PENGINAPAN.SQL */
(function() {
  const file = path.join(baseDir, 'penginapan.sql');
  let content = fs.readFileSync(file, 'utf-8');

  // Remove `harga` and `harga_asli`
  content = content.replace(/  harga VARCHAR\(100\),\n/g, '');
  content = content.replace(/  harga_asli VARCHAR\(100\),\n/g, '');
  content = content.replace(/(INSERT INTO penginapan \()([^)]+)(\) VALUES\s*\n\()/g, (m, p1, p2, p3) => {
    let replacedCols = p2.replace(/,\s*harga\s*,\s*harga_asli/, '');
    return `${p1}${replacedCols}${p3}`;
  });
  
  content = content.replace(/(\['(?:[^']*)'\]|'\[.*?\]'|".*?"|'[^']*'|JSON_ARRAY\([^)]*\)),\s*'?\d+'?,\s*'?\d+'?,\s*('https?:\/\/maps[^']+')/g, '$1, $2');

  fs.writeFileSync(file, content, 'utf-8');
})();

/** PRODUK.SQL */
(function() {
  const file = path.join(baseDir, 'produk.sql');
  let content = fs.readFileSync(file, 'utf-8');

  // We need to fix the `varian` array. 
  // Currently: `[{"Jenis": "Motif...", "harga_normal": ...}]` should become `[{"nama": "Motif...", "stok": ..., "gambar": "string_url", "harga_normal": ..., "harga_promo": ...}]`
  content = content.replace(/'\[\{"Jenis":.*?(?:\]')/g, (match) => {
    // Actually wait, let's process this safely in node
    return match;
  });

  fs.writeFileSync(file, content, 'utf-8');
})();
