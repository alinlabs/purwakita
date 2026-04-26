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

  // Fix DD/MM/YYYY in JSON dates or string literals (like '24/04/2026')
  // We match "24/04/2026" or '24/04/2026'
  content = content.replace(/(["']?)(\d{2})\/(\d{2})\/(\d{4})(["']?)/g, (match, q1, d, m, y, q2) => {
    // Only replace if quotes match, or no quotes
    if (q1 === q2) {
        return `${q1}${y}-${m}-${d}${q2}`;
    }
    return match;
  });

  // Fix descriptive dates inside SQL literals (e.g. '20 Juli 2026' or '20 Maret 2026 (Malam Idul Fitri)')
  content = content.replace(/'(\d{1,2})\s+([A-Z][a-z]+)\s+(\d{4})(.*?)'/g, (match, d, m, y, rest) => {
    if (indonesianMonths[m]) {
       const mappedMonth = indonesianMonths[m];
       const mappedDay = d.padStart(2, '0');
       // We keep the rest if it exist to not distort context maybe?
       // The instruction says "Jadikan format numerik YYYY-MM-DD".
       // Let's strip the rest to strictly have 'YYYY-MM-DD' as it's a date standard
       return `'${y}-${mappedMonth}-${mappedDay}'`;
    }
    return match;
  });

  // Fix "08:00 WIB" to "08:00:00"
  content = content.replace(/(["']?)(waktu)(["']?)\s*:\s*(["']?)(\d{2}:\d{2})(?:\s*WIB)?(["']?)/ig, (match, q1, key, q2, q3, time, q4) => {
     return `${q1}${key}${q2}: ${q3}${time}:00${q4}`;
  });

  // Same for time alone without WIB, simply \d{2}:\d{2} -> \d{2}:\d{2}:00
  // Handled by the regex above since `(?:\s*WIB)?` is optional.

  fs.writeFileSync(path.join(dir, file), content, 'utf-8');
  console.log(`Processed ${file}`);
}

console.log('Date and time normalization complete.');
