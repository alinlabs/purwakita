const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, POST, OPTIONS, PUT, DELETE",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
  "Access-Control-Max-Age": "86400",
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    try {
      // Setup Edge Cache mechanism
      const cache = caches.default;
      const cacheKey = new Request(url.toString(), request);

      // Check Edge Cache for existing response (GET only)
      if (request.method === "GET") {
        const cachedResponse = await cache.match(cacheKey);
        if (cachedResponse) {
          const newHeaders = new Headers(cachedResponse.headers);
          newHeaders.set("X-Edge-Cache", "HIT");
          return new Response(cachedResponse.body, {
            status: cachedResponse.status,
            headers: newHeaders
          });
        }
      }

      if (path === '/' || path === '') {
        const res = new Response(
          JSON.stringify({ 
            status: "success", 
            message: "Purwakita API Worker is running. Access endpoints via /api/[table_name]" 
          }), 
          { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "public, max-age=3600" } }
        );
        ctx.waitUntil(cache.put(cacheKey, res.clone()));
        return res;
      }

      if (path.startsWith('/api/')) {
        const route = path.replace('/api/', '');
        
        // Mapping endpoint API -> Nama Tabel SQL (Supaya user-friendly)
        const tableMap = {
          'banner': 'banner',
          'wisata': 'wisata',
          'kuliner': 'kuliner',
          'penginapan': 'penginapan',
          'produk': 'produk',
          'budaya': 'budaya',
          'lifestyle': 'gaya_hidup',
          'event': 'acara',
          'komunitas': 'komunitas',
          'toko': 'toko',
          'akun': 'akun'
        };

        const targetTable = tableMap[route];

        if (targetTable) {
            // Menggunakan d1_purwakita sesuai dengan variable binding di Cloudflare
            const { results } = await env.d1_purwakita.prepare(`SELECT * FROM ${targetTable}`).all();
            
            // Rekonstruksi khusus untk data Akun (mengembalikan flat column menjadi nested object Auth & Alamat)
            if (targetTable === 'akun') {
                const parsedResults = results.map(row => ({
                    id: row.id,
                    nama_lengkap: row.nama_lengkap,
                    jenis_kelamin: row.jenis_kelamin,
                    tanggal_lahir: row.tanggal_lahir,
                    tempat_lahir: row.tempat_lahir,
                    akun: {
                        username: row.username,
                        email: row.email,
                        nomor_telepon: row.nomor_telepon,
                        // Kolom Password sengaja TIDAK dikirimkan ke GET endpoint demi keamanan data
                    },
                    alamat: {
                        jalan: row.jalan,
                        rt: row.rt,
                        rw: row.rw,
                        desa: row.desa,
                        kecamatan: row.kecamatan,
                        kota: row.kota,
                        provinsi: row.provinsi,
                        kode_pos: row.kode_pos,
                        negara: row.negara
                    },
                    dibuat_pada: row.dibuat_pada,
                    diperbarui_pada: row.diperbarui_pada
                }));
                const apiResponseAkun = new Response(JSON.stringify(parsedResults), { headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "public, s-maxage=300, max-age=300" } });
                ctx.waitUntil(cache.put(cacheKey, apiResponseAkun.clone()));
                return apiResponseAkun;
            }

            // Untuk tabel lainnya, parse string Array/Object kembali sebagai format JSON yang sesungguhnya (Unwrap JSON teks)
            const parsedResults = results.map(row => {
                const newRow = { ...row };
                for (const key in newRow) {
                    if (typeof newRow[key] === 'string' && (newRow[key].startsWith('[') || newRow[key].startsWith('{'))) {
                        try {
                            const cleaned = newRow[key].replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t");
                            newRow[key] = JSON.parse(cleaned);
                        } catch(e) {}
                    }
                }
                return newRow;
            });

            const apiResponse = new Response(JSON.stringify(parsedResults), { headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "public, s-maxage=300, max-age=300" } });
            ctx.waitUntil(cache.put(cacheKey, apiResponse.clone()));
            return apiResponse;
        }
      }

      const err404 = new Response(
        JSON.stringify({ error: "Endpoint not found or Table not whitelisted" }), 
        { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "public, max-age=60" } }
      );
      ctx.waitUntil(cache.put(cacheKey, err404.clone()));
      return err404;

    } catch (e) {
      return new Response(
        JSON.stringify({ error: e.message }), 
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
  }
};
