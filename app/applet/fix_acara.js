import fs from 'fs';
import path from 'path';

const baseDir = path.join(process.cwd(), 'public/sql');

let file = path.join(baseDir, 'acara.sql');
let content = fs.readFileSync(file, 'utf-8');

// remove bad insertions
content = content.replace(/, '\[\{"judul": "VIP Pass", "deskripsi": "Akses area VVIP.", "ketersediaan": \["Kursi Depan", "Snack Bok", "Kaos"\], "harga_normal": 250000, "harga_promo": 200000\}\]'\)/g, ')');
// also remove if they missed parenthesis
// e.g. VARCHAR(255, '...') => VARCHAR(255)
content = content.replace(/(VARCHAR\(\d+), '\[\{"judul": "VIP Pass".*?\]'\)/g, '$1)');
content = content.replace(/(VARCHAR\(\d+), '\[\{"judul": "VIP Pass".*?\]'\)/g, '$1)');

// But there are some legit tuples we injected tiket, wait, the tuples end with:
// `)` -> `), '[{}]')`
// Let's actually just undo all `tiket JSON\n, '[{...}]'` and restore `tiket JSON` properly 
content = content.replace(/,\n\s*tiket JSON\s*, '\[\{"judul": "VIP Pass".*?\]'\);/g, ',\n  tiket JSON\n);');

fs.writeFileSync(file, content, 'utf-8');
console.log('fixed acara.sql temporarily');
