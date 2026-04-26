import { calculateCustomRating } from '../lib/utils';
const EN_ALIASES: Record<string, string[]> = {
  name: ['nama', 'judul', 'title', 'penulis', 'nama_toko'],
  title: ['judul', 'nama', 'title', 'name'],
  category: ['kategori', 'category', 'label_tag'],
  location: ['lokasi', 'location', 'lokasi_toko'],
  description: ['deskripsi', 'description', 'tentang', 'konten'],
  image: ['gambar', 'image', 'avatar'],
  price: ['harga', 'price', 'kisaran_harga'],
  originalPrice: ['harga_asli', 'originalPrice'],
  highlights: ['sorotan', 'highlights', 'daya_tarik', 'fasilitas_unggulan'],
  toko_id: ['id_toko', 'toko_id'],
  id_toko: ['toko_id', 'id_toko'],
  importantInfos: ['informasi_penting', 'importantInfos'],
  facilities: ['fasilitas', 'facilities'],
  testimonials: ['testimoni', 'testimonials', 'ulasan_produk', 'ulasan'],
  reviews: ['jumlah_ulasan', 'ulasan_count', 'reviews'],
  rating: ['rating'],
  video: ['video'],
  gallery: ['gambar', 'gallery'],
  date: ['tanggal', 'date', 'waktu', 'tanggal_acara'],
  eventSpeakers: ['pembicara_acara', 'eventSpeakers', 'pengurus'],
  eventSchedule: ['jadwal_acara', 'eventSchedule', 'jadwal_kumpul'],
  desktopImage: ["gambar_desktop"],
  mobileImage: ["gambar_mobile"],
  desc: ["keterangan", "deskripsi"],
  kegiatan: ["kegiatan", "budayaKegiatanList"],
  role: ["peran"],
  time: ["waktu"],
  speaker: ["pembicara"],
  comment: ["komentar"],
  icon: ["ikon"],
  color: ["warna"],
  path: ["jalur"],
  author: ["penulis"],
  avatar: ["avatar"],
  content: ["konten"],
  tag: ["label_tag", "tags"],
  tags: ["tag", "label_tag", "tags"],
  likes: ["jumlah_suka"],
  comments: ["jumlah_komentar", "comments"],
  linkPreview: ["pratinjau_tautan"],
  domain: ["domain"],
  company: ["perusahaan"],
  position: ["posisi"],
  eventDate: ["tanggal_acara"],
  text: ["teks"],
  menusSatuan: ["menu_satuan"],
  recommended: ["rekomendasi"],
  menusPaket: ["menu_paket"],
  type: ["tipe", "tipe_kuliner"],
  aktivitas: ["aktivitas", "lifestyleAktivitasList"],
  rooms: ["kamar"],
  capacity: ["kapasitas"],
  bed: ["kasur"],
  details: ["detail"],
  promoPenginapan: ["promo_penginapan", "voucher"],
  code: ["kode", "kode_voucher"],
  shop: ["toko", "nama_toko", "id_toko"],
  sold: ["terjual"],
  specs: ["spesifikasi"],
  sejarah: ["sejarah"],
  tokohTerkait: ["tokoh_terkait"],
  label: ["label"],
  value: ["nilai"],
  variants: ["varian", "variants"],
  voucherProduk: ["voucher_produk", "voucher"],
  menus: ["menu"],
  namaLengkap: ["nama_lengkap"],
  jenisKelamin: ["jenis_kelamin"],
  tanggalLahir: ["tanggal_lahir"],
  tempatLahir: ["tempat_lahir"],
  nomorTelepon: ["nomor_telepon"],
  kodePos: ["kode_pos"],
  createdAt: ["dibuat_pada"],
  updatedAt: ["diperbarui_pada"]
};

const mapObject = <T>(obj: any): T => {
  if (Array.isArray(obj)) {
    return obj.map(mapObject) as unknown as T;
  } else if (obj && typeof obj === 'object') {
    const newObj: any = {};
    for (const [key, val] of Object.entries(obj)) {
      let parsedVal = val;
      if (typeof val === 'string' && (val.trim().startsWith('[') || val.trim().startsWith('{'))) {
        try {
          // Ganti newline dengan spasi agar valid JSON parse jika ada multiline
          const cleaned = val.replace(/\n/g, " ").replace(/\r/g, " ").replace(/\t/g, " ");
          parsedVal = JSON.parse(cleaned);
        } catch (e) { }
      }
      const trimmedKey = typeof key === 'string' ? key.trim() : key;
      newObj[trimmedKey] = mapObject(parsedVal);
    }
    
    // Perhitungan rating dan jumlah_ulasan dinamis!
    const testData = newObj.testimoni || newObj.ulasan_produk || newObj.testimonials;
    if (testData && Array.isArray(testData)) {
       const ratings = testData.map((t: any) => parseFloat(t.rating !== undefined ? t.rating : t.penilaian) || 0).filter((r: number) => r > 0);
       if (ratings.length > 0) {
           newObj.rating = calculateCustomRating(newObj);
           newObj.reviews = ratings.length;
           newObj.jumlah_ulasan = ratings.length;
       } else {
           if (newObj.rating === undefined) newObj.rating = 0;
           if (newObj.reviews === undefined) newObj.reviews = 0;
           if (newObj.jumlah_ulasan === undefined) newObj.jumlah_ulasan = 0;
       }
    }

    // Mapping backwards compatibility (menjadikan property inggris jika property bahasa indonesia ketemu)
    for (const [enKey, alternativeKeys] of Object.entries(EN_ALIASES)) {
      if (!(enKey in newObj) || newObj[enKey] === undefined || newObj[enKey] === null) {
          for (const altKey of alternativeKeys) {
             if (altKey in newObj && newObj[altKey] !== undefined && newObj[altKey] !== null) {
                 newObj[enKey] = newObj[altKey];
                 break;
             }
          }
      }
    }

    // Custom mapping khusus untuk gambar yang akan menjadi gallery dan cover image
    if (newObj.gambar !== undefined) {
       if (Array.isArray(newObj.gambar)) {
           newObj.gallery = newObj.gambar;
           newObj.image = newObj.gambar.length > 0 ? newObj.gambar[0] : '';
       } else if (typeof newObj.gambar === 'string') {
           newObj.gallery = [newObj.gambar];
           newObj.image = newObj.gambar;
       }
    }

    // Unified price mapping for Wisata and others that have top-level harga_promosi / harga_normal / harga_promo / satuan
    let hp = newObj.harga_promosi !== undefined ? newObj.harga_promosi : (newObj.harga_promo !== undefined ? newObj.harga_promo : undefined);
    const hn = newObj.harga_normal !== undefined ? newObj.harga_normal : undefined;

    // Fallback if there is only harga_normal and no promotional string
    if (hp === undefined && hn !== undefined && newObj.price === undefined) {
       hp = hn;
    }

    if (hp !== undefined && newObj.price === undefined) {
         let formattedPrice = "";
         const numHp = Number(hp);
         if (!isNaN(numHp)) {
             formattedPrice = numHp === 0 ? "Gratis" : new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(numHp);
         } else {
             formattedPrice = hp;
         }

         if (newObj.satuan && formattedPrice !== "Gratis") {
             // Example: "Rp 10.000 / Orang" 
             formattedPrice += ` / ${newObj.satuan}`;
         }
         newObj.price = formattedPrice;
    }

    if (hn !== undefined && hp !== undefined && newObj.originalPrice === undefined) {
         const numHn = Number(hn);
         const numHp = Number(hp);
         // only set originalPrice if it's bigger, meaning there's a real discount
         if (!isNaN(numHn) && numHn > numHp) {
            let formattedHn = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(numHn);
            if (newObj.satuan && formattedHn !== "Gratis") {
               formattedHn += ` / ${newObj.satuan}`;
            }
            newObj.originalPrice = formattedHn;
         }
    }

    if (newObj.status_promosi !== undefined) {
      newObj.statusPromosi = newObj.status_promosi;
    }

    if (newObj.varian && Array.isArray(newObj.varian) && newObj.varian.length > 0) {
      let lowestHp = Infinity;
      let correspondingHn: number | undefined = undefined;

      for (const v of newObj.varian) {
        let hp = v.harga_promo !== undefined ? Number(v.harga_promo) : (v["Harga Promo"] !== undefined ? Number(v["Harga Promo"]) : undefined);
        let hn = v.harga_normal !== undefined ? Number(v.harga_normal) : (v["Harga Normal"] !== undefined ? Number(v["Harga Normal"]) : undefined);
        
        // If Harga Promo is missing, fallback to Harga Normal
        if (hp === undefined || isNaN(hp)) {
            hp = hn;
        }

        if (hp !== undefined && !isNaN(hp)) {
          let currentHp = hp;
          if (newObj.voucher_produk) {
            const voc = newObj.voucher_produk;
            // Kita tidak kurangkan saat kalkulasi minimum jika ini bisa salah hitung, tapi mari kita biarkan logika ini agar konsisten
            if (typeof voc.potongan === 'string' && voc.potongan.includes('%')) {
                const num = parseFloat(voc.potongan.replace('%', ''));
                currentHp = currentHp - (currentHp * num / 100);
            } else if (typeof voc.potongan === 'number') {
                currentHp = currentHp - voc.potongan;
            } else if (typeof voc.potongan === 'string' && !isNaN(Number(voc.potongan))) {
                currentHp = currentHp - Number(voc.potongan);
            }
          }
          
          if (currentHp < lowestHp) {
            lowestHp = currentHp;
            correspondingHn = hn;
          }
        }
      }

      if (lowestHp !== Infinity) {
         newObj.price = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(Math.round(lowestHp));
      }
      if (correspondingHn !== undefined && !isNaN(correspondingHn)) {
         // Set original price as long as correspondingHn > lowestHp
         if (correspondingHn > lowestHp) {
            newObj.originalPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(Math.round(correspondingHn));
         } else {
            delete newObj.originalPrice;
         }
      }
      
      let totalStok = 0;
      for (const v of newObj.varian) {
        if (v.stok !== undefined) { totalStok += parseInt(v.stok); }
        else if (v["Stok"] !== undefined) { totalStok += parseInt(v["Stok"]); }
      }
      newObj.stok = totalStok;
    }

    // Hitung harga terendah dari menu kuliner jika ada
    const hasSatuan = newObj.menu_satuan && Array.isArray(newObj.menu_satuan);
    const hasPaket = newObj.menu_paket && Array.isArray(newObj.menu_paket);
    if (hasSatuan || hasPaket) {
      let lowestHp = Infinity;
      let correspondingHn: number | undefined = undefined;

      const allMenus = [
        ...(hasSatuan ? newObj.menu_satuan : []),
        ...(hasPaket ? newObj.menu_paket : [])
      ];

      for (const m of allMenus) {
        let hp = m.harga_promo !== undefined ? Number(m.harga_promo) : (m.price !== undefined ? parseFloat(String(m.price).replace(/[^0-9.-]+/g,"")) : undefined);
        let hn = m.harga_normal !== undefined ? Number(m.harga_normal) : (m.originalPrice !== undefined ? parseFloat(String(m.originalPrice).replace(/[^0-9.-]+/g,"")) : undefined);
        
        if (hp === undefined || isNaN(hp)) hp = hn;

        if (hp !== undefined && !isNaN(hp)) {
          if (hp < lowestHp) {
             lowestHp = hp;
             correspondingHn = hn;
          }
        }
      }

      if (lowestHp !== Infinity) {
         newObj.price = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(Math.round(lowestHp));
         if (correspondingHn !== undefined && !isNaN(correspondingHn) && correspondingHn > lowestHp) {
            newObj.originalPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(Math.round(correspondingHn));
         } else {
            delete newObj.originalPrice;
         }
      }
    }

    // Hitung harga terendah dari kamar penginapan jika ada
    const hasKamar = newObj.kamar && Array.isArray(newObj.kamar);
    if (hasKamar) {
      let lowestHp = Infinity;
      let correspondingHn: number | undefined = undefined;

      newObj.kamar = newObj.kamar.map((k: any) => {
        const mappedKamar: any = mapObject(k);
        let hp = mappedKamar.harga_promo !== undefined ? Number(mappedKamar.harga_promo) : (mappedKamar.price !== undefined ? parseFloat(String(mappedKamar.price).replace(/[^0-9.-]+/g,"")) : undefined);
        let hn = mappedKamar.harga_normal !== undefined ? Number(mappedKamar.harga_normal) : undefined;
        
        if (hp === undefined || isNaN(hp)) hp = hn;

        if (hp !== undefined && !isNaN(hp)) {
          if (hp < lowestHp) {
             lowestHp = hp;
             correspondingHn = hn;
          }
        }
        return mappedKamar;
      });

      if (lowestHp !== Infinity) {
         newObj.price = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(Math.round(lowestHp));
         if (correspondingHn !== undefined && !isNaN(correspondingHn) && correspondingHn > lowestHp) {
            newObj.originalPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(Math.round(correspondingHn));
         } else {
            delete newObj.originalPrice; // Pastikan tidak ada string sisa
         }
      }
    }

    // Hitung harga terendah dari tiket acara jika ada
    const hasTiket = newObj.tiket && Array.isArray(newObj.tiket);
    if (hasTiket) {
      let lowestHp = Infinity;
      let correspondingHn: number | undefined = undefined;

      newObj.tiket = newObj.tiket.map((t: any) => {
        const mappedTiket: any = mapObject(t);
        let hp = mappedTiket.harga_promo !== undefined ? Number(mappedTiket.harga_promo) : undefined;
        let hn = mappedTiket.harga_normal !== undefined ? Number(mappedTiket.harga_normal) : undefined;
        
        if (hp === undefined || isNaN(hp)) hp = hn;

        if (hp !== undefined && !isNaN(hp)) {
          if (hp < lowestHp) {
             lowestHp = hp;
             correspondingHn = hn;
          }
        }
        return mappedTiket;
      });

      if (lowestHp !== Infinity) {
         newObj.price = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(Math.round(lowestHp));
         if (correspondingHn !== undefined && !isNaN(correspondingHn) && correspondingHn > lowestHp) {
            newObj.originalPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(Math.round(correspondingHn));
         } else {
            delete newObj.originalPrice; 
         }
      }
    }

    if (newObj.variants && Array.isArray(newObj.variants)) {
      newObj.variants = newObj.variants.map((v: any) => mapObject(v));
    }
    if (newObj.promoPenginapan && Array.isArray(newObj.promoPenginapan)) {
      newObj.promoPenginapan = newObj.promoPenginapan.map((p: any) => mapObject(p));
    }


    
    // Fallback memastikan mapping rating yang di atas masuk ke dictionary legacy
    if (newObj.rating !== undefined && !newObj.rating_en) {
    }

    return newObj as T;
  }
  return obj as T;
};

const API_BASE_URL = "https://web-app.purwakita-my-id.workers.dev";

export const fetchData = async <T>(url: string, localFallbackUrl?: string): Promise<T[]> => {
  try {
    // Arahkan otomatis ke Cloudflare jika URL berawalan /api/
    const fetchUrl = url.startsWith('/api/') ? `${API_BASE_URL}${url}` : url;
    
    let response;
    try {
      response = await fetch(fetchUrl);
    } catch (netErr) {
      response = { ok: false };
    }

    if (!response.ok) {
      if (localFallbackUrl) {
        console.warn(`⚠️ [API] ${fetchUrl} gagal/tidak tersedia. Fallback ke lokal...`);
        const fallbackResponse = await fetch(localFallbackUrl);
        if (!fallbackResponse.ok) throw new Error(`Fallback fetch failed`);
        console.log(`✅ [Data Fetch] Menggunakan data fallback lokal: ${localFallbackUrl}`);
        const fallbackData = await fallbackResponse.json();
        
        return mapObject<T[]>(fallbackData);
      }
      throw new Error(`Failed to fetch data from ${fetchUrl}`);
    }
    
    console.log(`✅ [Data Fetch] Berhasil menerima data dari API: ${fetchUrl}`);
    const data = await response.json();
    
    let extractedData = data;
    if (data && !Array.isArray(data) && Array.isArray(data.data)) {
        extractedData = data.data;
    }

    // Deduplicate by ID if array to prevent multiple seeding duplications
    let finalPayload = extractedData;
    if (Array.isArray(extractedData)) {
        const seen = new Set();
        finalPayload = extractedData.filter(item => {
            if (item && item.id) {
                if (seen.has(item.id)) return false;
                seen.add(item.id);
            }
            return true;
        });
    } else {
        // Fallback: If it's still not an array, convert to array or use []
        finalPayload = extractedData ? [extractedData] : [];
    }

    return mapObject<T[]>(finalPayload);

  } catch (error) {
    console.error(error);
    
    // Fallback sistem level paling akhir saat koneksi terputus total
    if (localFallbackUrl) {
        try {
          console.warn(`🔄 [Data Fetch] Memaksakan proses fallback karena error sistem: ${localFallbackUrl}`);
          const fbResponse = await fetch(localFallbackUrl);
          if (fbResponse.ok) return mapObject<T[]>(await fbResponse.json());
        } catch (e) {}
    }
    return [];
  }
};

export const fetchCategories = () => fetchData<any>('/data/kategori.json');
export const fetchBanners = () => fetchData<any>('/api/banner', '/data/banner.json');
export const fetchWisata = () => fetchData<any>('/api/wisata', '/data/wisata.json');
export const fetchKuliner = () => fetchData<any>('/api/kuliner', '/data/kuliner.json');
export const fetchPenginapan = () => fetchData<any>('/api/penginapan', '/data/penginapan.json');
export const fetchProduk = () => fetchData<any>('/api/produk', '/data/produk.json');
export const fetchBudaya = () => fetchData<any>('/api/budaya', '/data/budaya.json');
export const fetchLifestyle = () => fetchData<any>('/api/lifestyle', '/data/lifestyle.json');
export const fetchEvent = () => fetchData<any>('/api/event', '/data/event.json');
export const fetchKomunitas = () => fetchData<any>('/api/komunitas', '/data/komunitas.json');
export const fetchToko = () => fetchData<any>('/api/toko', '/data/toko.json');
export const fetchAkun = () => fetchData<any>('/api/akun', '/data/akun.json');
