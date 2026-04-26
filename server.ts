import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  let vite: any;
  if (process.env.NODE_ENV !== "production") {
    // Gunakan Vite middleware untuk development
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom", // Mencegah Vite menyajikan index.html secara default, biar kita yang urus
    });
    app.use(vite.middlewares);
  } else {
    // Pada production, sajikan file statis dari dist (kecuali index.html, biar disuntik meta tag)
    app.use(express.static(path.join(process.cwd(), "dist"), { index: false }));
  }

  app.use(express.json({ limit: "50mb" }));

  app.post("/api/admin/save-data/:category", async (req, res) => {
    try {
      const { category } = req.params;
      let sqlFile = category;
      if (category === 'lifestyle') sqlFile = 'gayahidup';
      if (category === 'event') sqlFile = 'acara';
      if (category === 'user') sqlFile = 'akun';

      const data = req.body.data;
      if (!Array.isArray(data)) {
        return res.status(400).json({ error: "Data harus berupa array" });
      }

      const isDev = process.env.NODE_ENV !== "production";
      const jsonDir = isDev 
        ? path.join(process.cwd(), "public", "data")
        : path.join(process.cwd(), "dist", "data");
      
      try {
         await fs.mkdir(jsonDir, { recursive: true });
         
         let jsonFileName = sqlFile;
         if (category === 'wisata') jsonFileName = 'wisata.json';
         else if (category === 'kuliner') jsonFileName = 'kuliner.json';
         else if (category === 'penginapan') jsonFileName = 'penginapan.json';
         else if (category === 'event') jsonFileName = 'event.json';
         else if (category === 'budaya') jsonFileName = 'budaya.json';
         else if (category === 'lifestyle') jsonFileName = 'lifestyle.json';
         else if (category === 'marketplace') jsonFileName = 'produk.json';
         else if (category === 'toko') jsonFileName = 'toko.json';
         else jsonFileName = `${sqlFile}.json`;

         await fs.writeFile(path.join(jsonDir, jsonFileName), JSON.stringify(data, null, 2), "utf-8");
      } catch(e) { }

      const sqlDir = isDev
          ? path.join(process.cwd(), "public", "sql")
          : path.join(process.cwd(), "dist", "sql");
      await fs.mkdir(sqlDir, { recursive: true });

      if (data.length > 0) {
          const columns = Object.keys(data[0]);
          let sqlContent = `DROP TABLE IF EXISTS ${sqlFile};\n\n`;
          sqlContent += `CREATE TABLE ${sqlFile} (\n`;
          
          const schemaLines = columns.map(col => {
             if (col === 'id') return `  id VARCHAR(50) PRIMARY KEY`;
             const val = data[0][col];
             if (typeof val === 'number') return `  ${col} INT`;
             if (typeof val === 'object' || Array.isArray(val)) return `  ${col} JSON`;
             if (col === 'deskripsi' || col === 'sejarah' || col === 'tentang') return `  ${col} TEXT`;
             return `  ${col} VARCHAR(255)`;
          });
          sqlContent += schemaLines.join(',\n') + '\n);\n\n';

          const colsString = columns.map(c => `"${c}"`).join(', ');
          sqlContent += `INSERT INTO ${sqlFile} (${colsString}) VALUES \n`;

          const valuesLines = data.map((item: any) => {
             const vals = columns.map(col => {
                let val = item[col];
                if (val === undefined || val === null) return "NULL";
                if (typeof val === 'number') return val.toString();
                if (typeof val === 'object' || Array.isArray(val)) val = JSON.stringify(val);
                val = String(val).replace(/'/g, "''");
                return `'${val}'`;
             });
             return `(${vals.join(', ')})`;
          });

          sqlContent += valuesLines.join(',\n') + ';\n\n';
          await fs.writeFile(path.join(sqlDir, `${sqlFile}.sql`), sqlContent, "utf-8");
      }
      res.json({ success: true, message: "Data berhasil disimpan" });
    } catch (err: any) {
      console.error("Gagal menyimpan data:", err);
      res.status(500).json({ error: "Gagal menyimpan", details: err.message });
    }
  });

  // Tangkap semua route dari sisi server
  app.get("*", async (req, res, next) => {
    try {
      const url = req.originalUrl;

      // Jangan cegat asset statis jika bocor
      if (url.match(/\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|json)$/)) {
        if (vite) return next();
        else return res.sendFile(path.join(process.cwd(), "dist", url));
      }

      // Ambil template HTML dasar
      let template = "";
      if (process.env.NODE_ENV !== "production") {
        template = await fs.readFile(path.join(process.cwd(), "index.html"), "utf-8");
        template = await vite.transformIndexHtml(url, template);
      } else {
        template = await fs.readFile(path.join(process.cwd(), "dist", "index.html"), "utf-8");
      }

      // Default Meta Tags (fallback)
      let title = "Aplikasi Purwakarta";
      let description = "Jelajahi wisata, kuliner, budaya, dan pasar digital lokal asli Purwakarta dalam satu platform.";
      let image = "https://images.unsplash.com/photo-1596404840893-de3550af0c40?q=80&w=1200&auto=format&fit=crop";

      try {
        // Logika untuk mendeteksi halaman detail dan ID item dari URL
        const segments = url.split('?')[0].split('/').filter(Boolean);
        
        if (segments.length > 0) {
          if (segments[0] === 'tentang-purwakarta') {
            title = "Tentang Purwakarta - Sejarah & Fakta";
            description = "Kota dengan sejarah panjang, alam yang asri, dan warisan budaya yang kuat. Pelajari lebih dalam profil kabupaten Purwakarta.";
            image = "https://images.unsplash.com/photo-1596404840893-de3550af0c40?q=80&w=1200&auto=format&fit=crop";
          } else {
            const category = segments[0];
            const slug = segments[segments.length - 1]; // Slug berada di ujung URL
            
            // Cari ID, biasanya kita membuat slug dengan format "nama-item-id"
            const idMatch = slug.match(/-([a-zA-Z0-9]+)$/);
            let id = idMatch ? idMatch[1] : null;

            if (id) {
              let dataFile = '';
              
              // Cocokkan kategori dengan file datanya secara eksplisit
              if (category === 'wisata') dataFile = 'wisata.json';
              else if (category === 'kuliner') dataFile = 'kuliner.json';
              else if (category === 'penginapan') dataFile = 'penginapan.json';
              else if (category === 'acara') dataFile = 'event.json';
              else if (category === 'budaya') dataFile = 'budaya.json';
              else if (category === 'lifestyle') dataFile = 'lifestyle.json';
              else if (category === 'marketplace' && segments.length === 3) dataFile = 'produk.json';
              
              // Jika kategori tidak cocok atau merupakan root slug (seperti halaman toko)
              if (!dataFile && id) {
                if (id.startsWith('t')) dataFile = 'toko.json';
                else if (id.startsWith('k')) dataFile = 'kuliner.json';
                else if (id.startsWith('a') || (id.startsWith('p') && !id.match(/^p[0-9]$/))) dataFile = 'penginapan.json'; 
                else if (id.startsWith('p') && id.match(/^p[0-9]$/)) dataFile = 'wisata.json'; // p1-p8 are for wisata
                else if (id.startsWith('m') || id.startsWith('prod')) dataFile = 'produk.json';
                else if (id.startsWith('c') || id.startsWith('b')) dataFile = 'budaya.json';
                else if (id.startsWith('e')) dataFile = 'event.json';
                else if (id.startsWith('ls')) dataFile = 'lifestyle.json';
              }

              // Jika file data ditemukan, kita baca datanya
              if (dataFile) {
                const itemsDir = process.env.NODE_ENV !== "production" 
                  ? path.join(process.cwd(), "public", "data")
                  : path.join(process.cwd(), "dist", "data");
                  
                const dataContents = await fs.readFile(path.join(itemsDir, dataFile), "utf-8");
                const data = JSON.parse(dataContents);
                
                // Cari item spesifik berdasarkan ID
                const item = data.find((d: any) => String(d.id) === String(id));
                
                if (item) {
                  // Update meta info!
                  title = `${item.name || item.title || item.storeName} - Purwakarta`;
                  
                  // Gunakan description, about, atau string kosong jika belum ada deskripsi
                  let rawDesc = item.description || item.about || item.shortDescription || "";
                  description = rawDesc ? (rawDesc.length > 150 ? rawDesc.substring(0, 150) + "..." : rawDesc) : description;
                  
                  image = item.image || item.coverImage || image;
                }
              }
            }
          }
        }
      } catch (e) {
        console.error("Gagal menyuntikkan meta tags dinamis, fallback ke default:", e);
      }

      // Bangun tag Meta untuk SEO / Social Media
      const metaTags = `
        <meta property="og:title" content="${title}">
        <meta property="og:description" content="${description}">
        <meta property="og:image" content="${image}">
        <meta name="twitter:card" content="summary_large_image">
        <meta name="twitter:title" content="${title}">
        <meta name="twitter:description" content="${description}">
        <meta name="twitter:image" content="${image}">
      `;

      // Suntikkan ke dalam Head HTML
      const html = template.replace('</head>', `${metaTags}\n</head>`);
      res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
    } catch (e: any) {
      if (vite) {
        vite.ssrFixStacktrace(e);
      }
      console.error(e);
      res.status(500).end(e.message);
    }
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server Express jalan di http://localhost:${PORT}`);
  });
}

startServer();
