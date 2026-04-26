const fs = require('fs');

const fileNames = [
  './public/sql/penginapan.sql',
  './public/sql/kuliner.sql',
  './public/sql/wisata.sql',
  './public/sql/toko.sql',
  './public/sql/produk.sql',
  './public/sql/gayahidup.sql',
  './public/sql/budaya.sql',
  './public/sql/acara.sql',
  './public/sql/komunitas.sql'
];

for (const fileName of fileNames) {
  if (fs.existsSync(fileName)) {
    let content = fs.readFileSync(fileName, 'utf8');

    // Handle generic [{"label":"something", "keterangan":"something"}, ...] to {"something": "something"}
    let newContent = content.replace(/'\[\{"label":"([^"]+)","(?:keterangan|isi|link)":"([^"]+)"\}\]'/g, '\'{"$1": "$2"}\'');
    newContent = newContent.replace(/'\[\{"label":"([^"]+)","(?:keterangan|isi|link)":"([^"]+)"\},\{"label":"([^"]+)","(?:keterangan|isi|link)":"([^"]+)"\}\]'/g, '\'{"$1": "$2", "$3": "$4"}\'');
    newContent = newContent.replace(/'\[\{"label":"([^"]+)","(?:keterangan|isi|link)":"([^"]+)"\},\{"label":"([^"]+)","(?:keterangan|isi|link)":"([^"]+)"\},\{"label":"([^"]+)","(?:keterangan|isi|link)":"([^"]+)"\}\]'/g, '\'{"$1": "$2", "$3": "$4", "$5": "$6"}\'');
    
    if (content !== newContent) {
      fs.writeFileSync(fileName, newContent, 'utf8');
      console.log(`Updated ${fileName}`);
    }
  }
}
