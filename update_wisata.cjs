const fs = require('fs');

const path = './public/data/wisata.json';
const data = JSON.parse(fs.readFileSync(path, 'utf8'));

const updatedData = data.map(item => {
  if (item.sorotan) {
    item.daya_tarik = item.sorotan;
    delete item.sorotan;
  }
  
  if (!item.daya_tarik) {
    item.daya_tarik = ["Sunset Lake View Terbaik se-Purwakarta", "Pusat Penyewaan Perahu Keliling Keramba", "Ikon Bendungan Nasional Hidroelektrik"];
  }

  item.kontak = [
    {
      "kontak": {
        "website": ["https://sotosadanglama.id"], 
        "social_media": {"instagram": ["https://instagram.com/soto.sadang.lama"], "facebook": ["https://facebook.com/sotosadanglama"]}, 
        "pesan": {"whatsapp": ["+6281234445555"]}, 
        "email": ["cs@sotosadang.id"], 
        "phone": ["+62264111111"]
      }
    }
  ];

  return item;
});

fs.writeFileSync(path, JSON.stringify(updatedData, null, 2));
console.log('Update complete');
