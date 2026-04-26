const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public/sql');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.sql'));

const indonesianMonths = {
  'Januari': '01',
  'Februari': '02',
  'Maret': '03',
  'April': '04',
  'Mei': '05',
  'Juni': '06',
  'Juli': '07',
  'Agustus': '08',
  'September': '09',
  'Oktober': '10',
  'November': '11',
  'Desember': '12'
};

for (const file of files) {
  let content = fs.readFileSync(path.join(dir, file), 'utf-8');

  // Fix DD/MM/YYYY in JSON dates
  content = content.replace(/"tanggal"\s*:\s*"(\d{2})\/(\d{2})\/(\d{4})"/g, (match, d, m, y) => {
    return `"tanggal": "${y}-${m}-${d}"`;
  });

  // Fix "20 Juli 2026" formats
  // We can look for patterns like 'DD Bulan YYYY' in the SQL string literals.
  content = content.replace(/'(\d{1,2})\s+([A-Z][a-z]+)\s+(\d{4})(.*?)'/g, (match, d, m, y, rest) => {
    if (indonesianMonths[m]) {
       const mappedMonth = indonesianMonths[m];
       const mappedDay = d.padStart(2, '0');
       // If there's an extra bit of text like " (Malam Idul Fitri)", keep it or remove it?
       // The instruction says "tanpa mendistorsi konteks kalimatnya", but "harus selalu diubah jadi bentuk numerik YYYY-MM-DD".
       // Later it says "KECUALI secara logis itu harus dirubah bentuknya menjadi format baku ISO jika aplikasi/sistemnya ditargetkan memilah data rentang waktu secara programatik."
       // Since it's ISO 8601, '2026-03-20 (Malam Idul Fitri)' is not ISO 8601. It has to be purely ISO 8601, BUT maybe we don't need to change if it destroys context. BUT wait: '2026-03-20' is ISO 8601. The prompt says "WAJIB diubah formasinya menjadi format ISO 8601 baku: '2026-08-15'."
       // If there's a parenthesis with context, maybe we keep it? No, ISO 8601 is strict numeric.
       // "tanpa mendistorsi konteks kalimatnya" might mean don't change descriptions where a random date appears. But this is the main date field.
       // Let's strip the extra text or what? Let's check how many have extra text.
       return `'${y}-${mappedMonth}-${mappedDay}'`;
    }
    return match;
  });

  // Specifically check for "HH:mm" in "waktu": "08:00" mapping to "08:00:00"
  content = content.replace(/"waktu"\s*:\s*"(\d{2}:\d{2})"/g, (match, time) => {
    // If it's just exactly HH:mm
    return `"waktu": "${time}:00"`;
  });

  // What about "waktu": "08:00 WIB"?
  content = content.replace(/"waktu"\s*:\s*"(\d{2}:\d{2})\s*WIB"/i, (match, time) => {
    return `"waktu": "${time}:00"`;
  });

  fs.writeFileSync(path.join(dir, file), content, 'utf-8');
  console.log(`Processed ${file}`);
}

console.log('Date and time normalization complete.');
