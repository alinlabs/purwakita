import { useWishlist } from '../../contexts/KonteksDaftarKeinginan';
import { fetchWisata, fetchKuliner, fetchProduk, fetchPenginapan, fetchEvent, fetchBudaya, fetchToko } from '../../data/api';
import { Card } from '../../components/ui/Card';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function DaftarKeinginan() {
  const { wishlist } = useWishlist();
  const [wishlistItems, setWishlistItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const [places, kuliner, products, accomm, events, budaya, toko] = await Promise.all([
        fetchWisata(), fetchKuliner(), fetchProduk(), fetchPenginapan(), fetchEvent(), fetchBudaya(), fetchToko()
      ]);
      const allItems = [...places, ...kuliner, ...products, ...accomm, ...events, ...budaya, ...toko];
      setWishlistItems(allItems.filter(item => wishlist.includes(item.id)));
      setLoading(false);
    };
    loadData();
  }, [wishlist]);

  if (loading) {
    return (
      <div className="flex flex-col h-full bg-slate-50 p-4 md:p-8 items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purwa-green"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-50 p-4 md:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">DaftarKeinginan Saya</h2>
        <p className="text-slate-500 text-sm mt-1">Tempat dan produk favorit Anda</p>
      </div>

      {wishlistItems.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-5">
          {wishlistItems.map((item) => {
            const isKulinerOrPenginapan = item.id.startsWith('k') || item.id.startsWith('a');
            return (
              <Card 
                key={item.id}
                id={item.id}
                username={item.username || item.tokoUsername}
                name={item.nama || item.name || item.title}
                image={item.image || (item.gambar && item.gambar[0]) || item.sampul}
                rating={(item as any).rating || 0}
                reviews={!isKulinerOrPenginapan ? ((item as any).reviews || (item as any).sold || 0) : undefined}
                location={!isKulinerOrPenginapan ? ((item as any).location || (item as any).shop || 'Purwakarta') : undefined}
                price={item.price}
                originalPrice={item.originalPrice}
                category={!isKulinerOrPenginapan ? ((item as any).category || 'Produk') : undefined}
                orientation={isKulinerOrPenginapan ? "overlay" : "vertical"}
              />
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center flex-1 py-20">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4">
            <Heart size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-700 mb-2">Belum ada wishlist</h3>
          <p className="text-slate-500 text-center max-w-xs mb-6 text-sm">
            Anda belum menambahkan tempat atau produk apapun ke dalam wishlist.
          </p>
          <Link to="/wisata" className="px-6 py-2.5 bg-purwa-green text-white rounded-full font-medium hover:bg-purwa-green-dark transition-colors">
            Mulai Eksplorasi
          </Link>
        </div>
      )}
    </div>
  );
}
