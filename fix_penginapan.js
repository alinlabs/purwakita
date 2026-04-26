const fs = require('fs');
const filepath = '/public/sql/penginapan.sql';
let content = fs.readFileSync(filepath, 'utf-8');

const targetStr = `'[{"kontak": {"website": [""], "social_media": {"instagram": [""], "facebook": [""]}, "pesan": {"whatsapp": [""]}, "email": [""], "phone": [""]}}]'`;

content = content.replace(/'\{"website": "https:\/\/harperhotels\.com\/purwakarta", "whatsapp": "\+62811223344", "email": "purwakartainfo@harperhotels\.com"\}'/g, targetStr);
content = content.replace(/'\{"website": "https:\/\/kbi\.pphotels\.com", "whatsapp": "\+6281988880000", "email": "reservation@kbi\.pphotels\.com"\}'/g, targetStr);
content = content.replace(/'\{"website": "https:\/\/hiddenvalleyhills\.com", "whatsapp": "\+6281144445555", "email": "halo@hiddenvalleyhills\.com"\}'/g, targetStr);
content = content.replace(/'\{"website": "https:\/\/jvr-resort\.id\/book", "whatsapp": "\+6281177778888", "email": "cs@jatiluhurresort\.co\.id"\}'/g, targetStr);
content = content.replace(/'\{"website": "https:\/\/porlakecopark\.com", "whatsapp": "\+6281166667777", "email": "porlakadmin@gmail\.com"\}'/g, targetStr);
content = content.replace(/'\{"website": "https:\/\/giritirtakahuripan\.com", "whatsapp": "\+6281144449999", "email": "cs@giritirtaresort\.com"\}'/g, targetStr);

fs.writeFileSync(filepath, content, 'utf-8');
console.log('Done replacing penginapan.sql');
