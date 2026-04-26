const fs = require('fs');
const path = require('path');

const baseDir = path.join(process.cwd(), 'public/sql');
let file = path.join(baseDir, 'acara.sql');
let content = fs.readFileSync(file, 'utf-8');

content = content.replace(/VARCHAR\((\d+), '\[\{"judul": "VIP Pass".*?\}\]'\)/g, 'VARCHAR($1)');
content = content.replace(/tiket JSON\n, '\[\{"judul": "VIP Pass".*?\}]'\);/g, 'tiket JSON\n);');

fs.writeFileSync(file, content, 'utf-8');
console.log('Fixed acara.sql schema.');
