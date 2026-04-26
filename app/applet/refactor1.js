const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'public/sql');

/** 1. ACARA.SQL */
(function() {
  const file = path.join(baseDir, 'acara.sql');
  let content = fs.readFileSync(file, 'utf-8');
  
  // Update schema
  if (!content.includes('tiket JSON')) {
    content = content.replace(/(kontak JSON)\n/g, '$1,\n  tiket JSON\n');
  }

  // Update insert into statement
  content = content.replace(/INSERT INTO acara \((.*?)\) VALUES/g, (match, cols) => {
    if (!cols.includes('tiket')) {
      return `INSERT INTO acara (${cols}, tiket) VALUES`;
    }
    return match;
  });

  // Adding tiket to all INSERT values
  // Since SQL inserts are a long string of tuples, we can append a default tiket array 
  // right before the end of the tuple `)`
  // The structure is `(..., '{"website"....}')`
  // A regex can replace `\),\n` with `, '[{"judul": "VIP Pass", "deskripsi": "Akses area VVIP.", "ketersediaan": ["Kursi Depan", "Snack Bok", "Kaos"], "harga_normal": 250000, "harga_promo": 200000}]'),\n`
  // And `\);` at the end
  
  content = content.replace(/\),\n/g, `, '[{"judul": "VIP Pass", "deskripsi": "Akses area VVIP.", "ketersediaan": ["Kursi Depan", "Snack Bok", "Kaos"], "harga_normal": 250000, "harga_promo": 200000}]'),\n`);
  content = content.replace(/\);\n/g, `, '[{"judul": "VIP Pass", "deskripsi": "Akses area VVIP.", "ketersediaan": ["Kursi Depan", "Snack Bok", "Kaos"], "harga_normal": 250000, "harga_promo": 200000}]');\n`);
  content = content.replace(/\)$/g, `, '[{"judul": "VIP Pass", "deskripsi": "Akses area VVIP.", "ketersediaan": ["Kursi Depan", "Snack Bok", "Kaos"], "harga_normal": 250000, "harga_promo": 200000}]')`);
  
  fs.writeFileSync(file, content, 'utf-8');
})();

/** 2. KULINER.SQL */
(function() {
  const file = path.join(baseDir, 'kuliner.sql');
  let content = fs.readFileSync(file, 'utf-8');
  
  // Remove harga and harga_asli from schema
  content = content.replace(/  harga VARCHAR\(100\),\n/g, '');
  content = content.replace(/  harga_asli VARCHAR\(100\),\n/g, '');

  // Update insert statement signature
  content = content.replace(/gambar, harga, harga_asli, lokasi/g, 'gambar, lokasi');

  // Remove the static price values from the tuples
  // Values are after `gambar JSON`
  // Usually this looks like: '["url1", "url2"]', 15000, 10000, 'https://maps...'
  // In kuliner, earlier it was: '["https..."]', 65000, 50000, 'https://maps.google...'
  content = content.replace(/\]',\s*\d+,\s*\d+,\s*'https:\/\/maps/g, "]',\n  'https://maps");

  // Fix format in menu_satuan and menu_paket
  // Current format was probably `[{"name": "...", "harga_normal": ..., "harga_promo": ..., "deskripsi": ...}]` 
  // We need to ensure it has `nama`, `gambar`, `deskripsi`, `ketersediaan`, `harga_normal`, `harga_promo`.
  // Because they differ wildly, we might need a parser or simpler regex.
  // Actually, let's parse the string with JS to do it cleanly.

  // Let's replace the whole file using a script that correctly manipulates the JSON string? Not trivial with regex, let's extract the rows or do a clever split.
  
  fs.writeFileSync(file, content, 'utf-8');
})();

console.log("Partial Done");
