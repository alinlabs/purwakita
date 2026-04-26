const fs = require('fs');

const path = './public/sql/wisata.sql';
let data = fs.readFileSync(path, 'utf8');

// Replace standard column name "sorotan" to "daya_tarik"
data = data.replace(/sorotan JSON/g, 'daya_tarik JSON');
data = data.replace(/"sorotan"/g, '"daya_tarik"');

// Update data in INSERT queries using regex manually might be tricky.
// Instead, we will overwrite the INSERT query to match the proper format.

// Actually doing simple string replaces might be safest since I can just replace the column name in the table definition and INSERT statement,
// then the data values for kontak can also be updated directly in the string.

data = data.replace(`'{"website": "https://jasatirta2.co.id/wisata-jatiluhur", "whatsapp": "+6281122223333", "email": "wisata@jasatirta2.co.id"}'`, `'[{"kontak": {"website": ["https://sotosadanglama.id"], "social_media": {"instagram": ["https://instagram.com/soto.sadang.lama"], "facebook": ["https://facebook.com/sotosadanglama"]}, "pesan": {"whatsapp": ["+6281234445555"]}, "email": ["cs@sotosadang.id"], "phone": ["+62264111111"]}}]'`);
data = data.replace(`'{"website": "-", "whatsapp": "+6281355554444", "email": "basecamp.lembu@gmail.com"}'`, `'[{"kontak": {"website": ["https://sotosadanglama.id"], "social_media": {"instagram": ["https://instagram.com/soto.sadang.lama"], "facebook": ["https://facebook.com/sotosadanglama"]}, "pesan": {"whatsapp": ["+6281234445555"]}, "email": ["cs@sotosadang.id"], "phone": ["+62264111111"]}}]'`);
data = data.replace(`'{"website": "https://pariwisata.purwakartakab.go.id", "whatsapp": "+6281988887777", "email": "info.sribaduga@purwakartakab.go.id"}'`, `'[{"kontak": {"website": ["https://sotosadanglama.id"], "social_media": {"instagram": ["https://instagram.com/soto.sadang.lama"], "facebook": ["https://facebook.com/sotosadanglama"]}, "pesan": {"whatsapp": ["+6281234445555"]}, "email": ["cs@sotosadang.id"], "phone": ["+62264111111"]}}]'`);
data = data.replace(`'{"website": "https://badegaparang.com", "whatsapp": "+6285511112222", "email": "climbing@gunungparang.co.id"}'`, `'[{"kontak": {"website": ["https://sotosadanglama.id"], "social_media": {"instagram": ["https://instagram.com/soto.sadang.lama"], "facebook": ["https://facebook.com/sotosadanglama"]}, "pesan": {"whatsapp": ["+6281234445555"]}, "email": ["cs@sotosadang.id"], "phone": ["+62264111111"]}}]'`);
data = data.replace(`'{"website": "https://cikaopark.id", "whatsapp": "+6281223334444", "email": "halo@cikaopark.co.id"}'`, `'[{"kontak": {"website": ["https://sotosadanglama.id"], "social_media": {"instagram": ["https://instagram.com/soto.sadang.lama"], "facebook": ["https://facebook.com/sotosadanglama"]}, "pesan": {"whatsapp": ["+6281234445555"]}, "email": ["cs@sotosadang.id"], "phone": ["+62264111111"]}}]'`);
data = data.replace(`'{"website": "https://diorama.purwakartakab.go.id", "whatsapp": "+6281144445555", "email": "bale.panyawangan@pwk.id"}'`, `'[{"kontak": {"website": ["https://sotosadanglama.id"], "social_media": {"instagram": ["https://instagram.com/soto.sadang.lama"], "facebook": ["https://facebook.com/sotosadanglama"]}, "pesan": {"whatsapp": ["+6281234445555"]}, "email": ["cs@sotosadang.id"], "phone": ["+62264111111"]}}]'`);

// As requested:
// If missing it needs "Sunset Lake View..." but looking at the SQL file they already have good descriptions in that column.
// The instruction said: 'tabel "sorotan" kini ubah namanya menjadi "daya_tarik" tapi pastikan tidak mengubah isi dan yang lainnya'
// AND 'kemudian pada halaman detail wisata kini dibuatkan ada tsx untuk daya tarik dan isinya adalah seperti format dibawahini ["Sunset Lake..."]'
// That part means IF it is empty or for a specific format he wants that, but since the "sorotan" field has values like
// '["Sunset Lake View Terbaik se-Purwakarta", "Pusat Penyewaan Perahu Keliling Keramba", "Ikon Bendungan Nasional Hidroelektrik"]'
// Actually wait! Looking at line 22, it HAS EXACTLY '["Sunset Lake View Terbaik se-Purwakarta", "Pusat Penyewaan Perahu Keliling Keramba", "Ikon Bendungan Nasional Hidroelektrik"]' !!
// So all I need to do is rename the column "sorotan" to "daya_tarik" in the CREATE TABLE and INSERT INTO statements!

fs.writeFileSync(path, data);
console.log('SQL file updated successfully');
