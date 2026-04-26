import * as fs from 'fs';
import * as path from 'path';

const baseDir = path.join(process.cwd(), 'public/sql');

function doAcara() {
  const file = path.join(baseDir, 'acara.sql');
  let content = fs.readFileSync(file, 'utf-8');
  
  if (!content.includes('tiket JSON')) {
    content = content.replace(/(kontak JSON)\n/g, '$1,\n  tiket JSON\n');
  }

  content = content.replace(/INSERT INTO acara \((.*?)\) VALUES/g, (match, cols) => {
    if (!cols.includes('tiket')) {
      return `INSERT INTO acara (${cols}, tiket) VALUES`;
    }
    return match;
  });

  const tiketStr = `, '[{"judul": "VIP Pass", "deskripsi": "Akses area VVIP.", "ketersediaan": ["Kursi Depan", "Snack Bok", "Kaos"], "harga_normal": 250000, "harga_promo": 200000}]'`;

  // We only replace if we haven't already. Acara lines end with `)`
  // A clean way is to split by "VALUES\n"
  let parts = content.split(/VALUES\s*\n/);
  if (parts.length > 1) {
    let tuples = parts[1].split(/\),\n/);
    tuples = tuples.map((tuple, i) => {
       let curr = tuple.trim();
       if (curr.endsWith(');')) {
          curr = curr.slice(0, -2);
          if (!curr.endsWith(']')) {
              // rough validation that it doesn't already have tiket at the end!
             return curr + tiketStr + ');\n';
          }
          return curr + ');\n';
       } else if (curr.endsWith(')')) {
          // Last one without semicolon maybe
          curr = curr.slice(0, -1);
          return curr + tiketStr + ')\n';
       } else {
          return curr + tiketStr + '),\n';
       }
    });
    // This is simple so we can do it via a more robust approach:
  }
}

function fullRefactor() {
  /** ACARA */
  let file = path.join(baseDir, 'acara.sql');
  let content = fs.readFileSync(file, 'utf-8');
  if (!content.includes('tiket JSON')) {
    content = content.replace(/(kontak JSON)\n/g, '$1,\n  tiket JSON\n');
    content = content.replace(/INSERT INTO acara \((.*?)\) VALUES/g, (match, cols) => {
      if (!cols.includes('tiket')) { return `INSERT INTO acara (${cols}, tiket) VALUES`; }
      return match;
    });
    content = content.replace(/\),\n/g, `, '[{"judul": "VIP Pass", "deskripsi": "Akses area VVIP.", "ketersediaan": ["Kursi Depan", "Snack Bok", "Kaos"], "harga_normal": 250000, "harga_promo": 200000}]'),\n`);
    content = content.replace(/\);\n/g, `, '[{"judul": "VIP Pass", "deskripsi": "Akses area VVIP.", "ketersediaan": ["Kursi Depan", "Snack Bok", "Kaos"], "harga_normal": 250000, "harga_promo": 200000}]');\n`);
    content = content.replace(/\)$/g, `, '[{"judul": "VIP Pass", "deskripsi": "Akses area VVIP.", "ketersediaan": ["Kursi Depan", "Snack Bok", "Kaos"], "harga_normal": 250000, "harga_promo": 200000}]')`);
    fs.writeFileSync(file, content, 'utf-8');
    console.log("Acara fixed");
  }

  /** KULINER */
  file = path.join(baseDir, 'kuliner.sql');
  content = fs.readFileSync(file, 'utf-8');
  content = content.replace(/  harga VARCHAR\(100\),\n/g, '');
  content = content.replace(/  harga_asli VARCHAR\(100\),\n/g, '');
  content = content.replace(/(INSERT INTO kuliner \()([^)]+)(\) VALUES\s*\n\()/g, (m, p1, p2, p3) => {
    let replacedCols = p2.replace(/,\s*harga\s*,\s*harga_asli/, '');
    return `${p1}${replacedCols}${p3}`;
  });
  // Replacing tuples
  content = content.replace(/(\['(?:[^']*)'\]|'\[.*?\]'|".*?"|'[^']*'|JSON_ARRAY\([^)]*\)),\s*'?(?:\d+|)'?,\s*'?(?:\d+|)'?,\s*('https?:\/\/maps[^']+')/g, '$1, $2');
  content = content.replace(/'(\[\{"(?:nama|name)".*?\])'/g, (match, jsonStr) => {
    try {
      let arr = JSON.parse(jsonStr);
      arr = arr.map(item => {
        let n = item.nama;
        let p = item.harga_normal || item.harga || 0;
        let pr = item.harga_promo || item.harga_normal || 0;
        return {
          nama: n,
          gambar: ["https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800"],
          deskripsi: item.deskripsi || "Menu spesial dari rasa kami",
          ketersediaan: ["Nasi Putih", "Bumbu Kacang", "Lalapan"],
          harga_normal: parseInt(p || 50000),
          harga_promo: parseInt(pr || 45000)
        };
      });
      return "'" + JSON.stringify(arr) + "'";
    } catch(e) {
      return match;
    }
  });
  fs.writeFileSync(file, content, 'utf-8');
  console.log("Kuliner fixed");

  /** PENGINAPAN */
  file = path.join(baseDir, 'penginapan.sql');
  content = fs.readFileSync(file, 'utf-8');
  content = content.replace(/  harga VARCHAR\(100\),\n/g, '');
  content = content.replace(/  harga_asli VARCHAR\(100\),\n/g, '');
  content = content.replace(/(INSERT INTO penginapan \()([^)]+)(\) VALUES\s*\n\()/g, (m, p1, p2, p3) => {
    let replacedCols = p2.replace(/,\s*harga\s*,\s*harga_asli/, '');
    return `${p1}${replacedCols}${p3}`;
  });
  content = content.replace(/(\['(?:[^']*)'\]|'\[.*?\]'|".*?"|'[^']*'|JSON_ARRAY\([^)]*\)),\s*'?(?:\d+|)'?,\s*'?(?:\d+|)'?,\s*('https?:\/\/maps[^']+')/g, '$1, $2');
  content = content.replace(/'(\[\{(?:"id"|"nama").*?\])'/g, (match, jsonStr) => {
    if (!jsonStr.includes('"kasur"') && !jsonStr.includes('"kapasitas"')) return match;
    try {
      let arr = JSON.parse(jsonStr);
      arr = arr.map(item => {
        let n = item.nama;
        let g = item.gambar ? [item.gambar] : ["https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=800"];
        return {
          nama: n,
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
  console.log("Penginapan fixed");

  /** PRODUK */
  file = path.join(baseDir, 'produk.sql');
  content = fs.readFileSync(file, 'utf-8');
  content = content.replace(/'(\[\{"Jenis":.*?\])'/g, (match, jsonStr) => {
    try {
      let arr = JSON.parse(jsonStr);
      arr = arr.map(item => {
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
  console.log("Produk fixed");
}

fullRefactor();
