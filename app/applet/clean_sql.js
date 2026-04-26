const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../../public/sql');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.sql'));

for (const file of files) {
  let content = fs.readFileSync(path.join(dir, file), 'utf-8');

  // JSON KEY TRANSLATION
  content = content.replace(/"name"\s*:/g, '"nama":');
  content = content.replace(/"role"\s*:/g, '"peran":');
  content = content.replace(/"image"\s*:/g, '"gambar":');
  content = content.replace(/"time"\s*:/g, '"waktu":');
  content = content.replace(/"title"\s*:/g, '"judul":');
  content = content.replace(/"desc"\s*:/g, '"deskripsi":');
  content = content.replace(/"description"\s*:/g, '"deskripsi":');
  content = content.replace(/"speaker"\s*:/g, '"pembicara":');
  content = content.replace(/"date"\s*:/g, '"tanggal":');
  content = content.replace(/"user_id"\s*:/g, '"id_pengguna":');
  content = content.replace(/"rating"\s*:/g, '"penilaian":');
  content = content.replace(/"capacity"\s*:/g, '"kapasitas":');
  content = content.replace(/"bed"\s*:/g, '"kasur":');
  content = content.replace(/"details"\s*:/g, '"detail":');

  // PRICE NORMALIZATION
  // 1. Exact string matches like "Rp 15.000" in JSON -> 15000
  content = content.replace(/"Rp\.?\s*(\d{1,3}(?:\.\d{3})*)"/gi, (match, p1) => {
     return p1.replace(/\./g, '');
  });

  // 2. Exact string matches like '!Rp 15.000!' mapped to SQL '' -> '15000' (already handled by below, but wait, SQL strings are 'Rp 65.000')
  content = content.replace(/'Rp\.?\s*(\d{1,3}(?:\.\d{3})*)'/gi, (match, p1) => {
     return "'" + p1.replace(/\./g, '') + "'";
  });

  // 3. Embedded matches like "Rp 25.000 / Hari" -> "25000 / Hari"
  content = content.replace(/Rp\.?\s*(\d{1,3}(?:\.\d{3})*)/gi, (match, p1) => {
     return p1.replace(/\./g, '');
  });

  // Custom specific fixes for "Ribu"
  content = content.replace(/20 Ribu/g, '20000');
  content = content.replace(/10 Ribu/g, '10000');

  fs.writeFileSync(path.join(dir, file), content, 'utf-8');
}
console.log('Cleansing DB strings complete.');
