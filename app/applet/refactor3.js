const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'public/sql');

/** KULINER.SQL */
(function() {
  const file = path.join(baseDir, 'kuliner.sql');
  let content = fs.readFileSync(file, 'utf-8');

  // Regex to match the JSON arrays of menu_satuan and menu_paket
  // They are typically the 14th and 15th values, enclosed in single quotes `'[{"nama":...}]'`
  content = content.replace(/'(\[\{"nama".*?\])'/g, (match, jsonStr) => {
    try {
      let arr = JSON.parse(jsonStr);
      arr = arr.map(item => {
        let n = item.nama || item;
        let p = item.harga_normal || item.harga || 0;
        let pr = item.harga_promo || item.harga_normal || 0;
        
        return {
          nama: item.nama,
          gambar: ["https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800"],
          deskripsi: "Menu spesial dari " + item.nama,
          ketersediaan: ["Nasi Putih", "Bumbu Kacang", "Lalapan"],
          harga_normal: parseInt(item.harga_normal || 50000),
          harga_promo: parseInt(item.harga_promo || 45000)
        };
      });
      return "'" + JSON.stringify(arr) + "'";
    } catch(e) {
      return match;
    }
  });

  fs.writeFileSync(file, content, 'utf-8');
})();

/** PENGINAPAN.SQL */
(function() {
  const file = path.join(baseDir, 'penginapan.sql');
  let content = fs.readFileSync(file, 'utf-8');

  // Match the kamar array `'[{"id": "r1", "nama": "Superior Room",...}]'`
  content = content.replace(/'(\[\{(?:"id"|"nama").*?\])'/g, (match, jsonStr) => {
    // try to parse
    if (!jsonStr.includes('"kasur"') && !jsonStr.includes('"kapasitas"')) return match;
    try {
      let arr = JSON.parse(jsonStr);
      arr = arr.map(item => {
        let n = item.nama;
        let g = item.gambar ? [item.gambar] : ["https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=800"];
        return {
          nama: item.nama,
          gambar: g,
          deskripsi: item.deskripsi || "Kamar nyaman menatap pemandangan.",
          ketersediaan: ["Makan Pagi (Breakfast)", "Akses WiFi", "TV Cable"],
          harga_normal: parseInt(item.harga_normal || 800000),
          harga_promo: parseInt(item.harga_promo || 650000)
        };
      });
      return "'" + JSON.stringify(arr) + "'";
    } catch(e) {
      return match;
    }
  });

  fs.writeFileSync(file, content, 'utf-8');
})();

/** PRODUK.SQL */
(function() {
  const file = path.join(baseDir, 'produk.sql');
  let content = fs.readFileSync(file, 'utf-8');

  content = content.replace(/'(\[\{"Jenis":.*?\])'/g, (match, jsonStr) => {
    try {
      let arr = JSON.parse(jsonStr);
      arr = arr.map(item => {
        // "gambar" must be a string exactly. It might already be a string.
        let g = Array.isArray(item.gambar) ? item.gambar[0] : item.gambar;
        if (!g) g = "https://images.unsplash.com/photo-1594589094056-11f8e132c3f7?q=80&w=800";
        
        return {
          nama: item.Jenis,
          stok: parseInt(item.Stok || item.stok || 0),
          gambar: g,
          harga_normal: parseInt(item.harga_normal || 0),
          harga_promo: parseInt(item.harga_promo || 0)
        };
      });
      return "'" + JSON.stringify(arr) + "'";
    } catch(e) {
      return match;
    }
  });

  fs.writeFileSync(file, content, 'utf-8');
})();

console.log('done refactor3');
