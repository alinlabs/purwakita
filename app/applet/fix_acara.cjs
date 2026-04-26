const fs = require('fs');
const path = require('path');

const baseDir = path.join(process.cwd(), 'public/sql');
let file = path.join(baseDir, 'acara.sql');
let content = fs.readFileSync(file, 'utf-8');

// fix schema
content = content.replace(/(VARCHAR\(\d+), '\[\{.*?"VIP Pass".*?\}]\'\)/g, '$1)');
content = content.replace(/,\n\s*tiket JSON\s*, '\[\{.*?"VIP Pass".*?\]'\);/g, ',\n  tiket JSON\n);');

// fix inserting bug where `, 'VIP'` replaced `)\n` and `);` 
// since I messed that up, I will just delete all `VIP` pass insertions from acara and redo it safely.
content = content.replace(/, '\[\{"judul": "VIP Pass".*?\}]'\)/g, ')');
content = content.replace(/, '\[\{"judul": "VIP Pass".*?\}\]'\);/g, ');');

fs.writeFileSync(file, content, 'utf-8');

// Now re-apply safely
content = content.replace(/INSERT INTO acara \((.*?)\) VALUES/g, (match, cols) => {
  if (!cols.includes('tiket')) {
     return `INSERT INTO acara (${cols}, tiket) VALUES`;
  }
  return match;
});

// Since the tuples end with closing parenthesis matching `)',\n` or `)',`
// they are actually `)'` followed by newline or parenthesis.
// E.g. `'...kontak value...')`
// Actually earlier I replaced `),\n`. Let's just do it again safely.
// content = content.replace(/\),\n/g, `, '[{"judul": "VIP Pass", "deskripsi": "Akses area VVIP.", "ketersediaan": ["Kursi Depan", "Snack Bok", "Kaos"], "harga_normal": 250000, "harga_promo": 200000}]'),\n`);
// But wait, it replaced `),\n` in the SCHEMA!
let schemaPart = content.substring(0, content.indexOf('INSERT INTO'));
let insertsPart = content.substring(content.indexOf('INSERT INTO'));

insertsPart = insertsPart.replace(/\),\n/g, `, '[{"judul": "VIP Pass", "deskripsi": "Akses area VVIP.", "ketersediaan": ["Kursi Depan", "Snack Bok", "Kaos"], "harga_normal": 250000, "harga_promo": 200000}]'),\n`);
insertsPart = insertsPart.replace(/\);\n/g, `, '[{"judul": "VIP Pass", "deskripsi": "Akses area VVIP.", "ketersediaan": ["Kursi Depan", "Snack Bok", "Kaos"], "harga_normal": 250000, "harga_promo": 200000}]');\n`);
if (insertsPart.trim().endsWith(')')) {
   insertsPart = insertsPart.substring(0, insertsPart.lastIndexOf(')')) + `, '[{"judul": "VIP Pass", "deskripsi": "Akses area VVIP.", "ketersediaan": ["Kursi Depan", "Snack Bok", "Kaos"], "harga_normal": 250000, "harga_promo": 200000}]')\n`;
}

content = schemaPart + insertsPart;
fs.writeFileSync(file, content, 'utf-8');
console.log('Fixed and reapplied');
