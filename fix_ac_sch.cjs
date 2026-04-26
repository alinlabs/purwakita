const fs = require('fs');
const path = require('path');

const baseDir = path.join(process.cwd(), 'public/sql');
let file = path.join(baseDir, 'acara.sql');
let content = fs.readFileSync(file, 'utf-8');

// The file is corrupted. We need to revert all changes safely.
// `VARCHAR(255, '[{"judul": "VIP Pass", "deskripsi": "Akses area VVIP.", "ketersediaan": ["Kursi Depan", "Snack Bok", "Kaos"], "harga_normal": 250000, "harga_promo": 200000}]')`
// should become `VARCHAR(255)`

content = content.replace(/VARCHAR\((\d+), '\[\{"judul": "VIP Pass", "deskripsi": "Akses area VVIP\.", "ketersediaan": \["Kursi Depan", "Snack Bok", "Kaos"\], "harga_normal": 250000, "harga_promo": 200000\}\]'\)/g, 'VARCHAR($1)');

// also `tiket JSON\n, '[{...}]');` should become `tiket JSON\n);`
content = content.replace(/tiket JSON\n, '\[\{"judul": "VIP Pass", "deskripsi": "Akses area VVIP\.", "ketersediaan": \["Kursi Depan", "Snack Bok", "Kaos"\], "harga_normal": 250000, "harga_promo": 200000\}\]'\);/g, 'tiket JSON\n);');

// `), '[{"judul": "VIP Pass", "deskripsi": "Akses area VVIP.", "ketersediaan": ["Kursi Depan", "Snack Bok", "Kaos"], "harga_normal": 250000, "harga_promo": 200000}]'),\n` ... keep them? Yes, because we DID want those in INSERT INTO. 
// Wait! Previously we added `, ` instead of replacing closing parens. But we replaced `),\n` with `, '[...}]'),\n`! So those ARE correct for inserts!
// Wait! `INSERT INTO acara (...) VALUES (...)` ...
// Let's check if the inserts are correct.
fs.writeFileSync(file, content, 'utf-8');
console.log('Fixed acara.sql schema.');

