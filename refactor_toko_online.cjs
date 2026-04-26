const fs = require('fs');
let sql = fs.readFileSync('public/sql/toko.sql', 'utf8');

const regex = /'(\[\{.*?\}\])'/g;
sql = sql.replace(regex, (match, p1) => {
  let parsed;
  try {
    parsed = JSON.parse(p1);
  } catch(e) { return match; }
  
  if (parsed.length > 0) {
     if (parsed[0].label) {
        // format from json
        const newArr = parsed.map(p => ({
            platform: p.label,
            link: p.link,
            nama_toko: `Official Store`
        }));
        return "'" + JSON.stringify(newArr) + "'";
     }

     if (!parsed[0].platform && !parsed[0].nama_toko) {
        const oldObj = parsed[0];
        const newArr = [];
        for (const [key, value] of Object.entries(oldObj)) {
          if (value) {
            newArr.push({
              platform: key,
              link: value,
              nama_toko: `Official Store`
            });
          }
        }
        return "'" + JSON.stringify(newArr) + "'";
     }
  }
  return match;
});

fs.writeFileSync('public/sql/toko.sql', sql);
