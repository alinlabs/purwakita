const fs = require('fs');
const rep = `'[{"kontak": {"website": [""], "social_media": {"instagram": [""], "facebook": [""]}, "pesan": {"whatsapp": [""]}, "email": [""], "phone": [""]}}]'`;
let acara = fs.readFileSync('public/sql/acara.sql', 'utf8');

// I know there are three specific kontak instances in acara.sql:
// '{"website": "https://purwakartakab.go.id", "whatsapp": "081122223333", "email": "info@purwakartakab.go.id"}'
// '{"website": "https://festivalmanggiskaracak.id", "instagram": "festival_manggis_karacak", "whatsapp": "081233445566"}'
// '{"instagram": "diorama.purwakarta", "website": "https://purwakartakab.go.id/diorama"}'

acara = acara.replace(/'\{"website": "https:\/\/purwakartakab\.go\.id", "whatsapp": "081122223333", "email": "info@purwakartakab\.go\.id"\}'/g, rep);
acara = acara.replace(/'\{"website": "https:\/\/festivalmanggiskaracak\.id", "instagram": "festival_manggis_karacak", "whatsapp": "081233445566"\}'/g, rep);
acara = acara.replace(/'\{"instagram": "diorama\.purwakarta", "website": "https:\/\/purwakartakab\.go\.id\/diorama"\}'/g, rep);

// But let's be more robust. It's the 16th argument (index 16).
// We can just regex replace line 42, 63, 84 etc. but since it's only 3 records maybe we can just do:
acara = acara.replace(/'\{"website".*?\}'/g, rep);
acara = acara.replace(/'\{"instagram".*?\}'/g, rep);
acara = acara.replace(/'\[\{"kontak".*?\]\}'/g, rep);

fs.writeFileSync('public/sql/acara.sql', acara);
console.log('Fixed acara');

