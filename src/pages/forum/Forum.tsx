import { useState, useEffect } from 'react';
import { fetchKomunitas } from '../../data/api';
import { MessageSquare, Heart, Share2, PenSquare, Search, Filter, MessageCircle, Briefcase, Calendar, ShoppingBag, X, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { useTheme } from '../../contexts/ThemeContext';
import { useSearchParams } from 'react-router-dom';

import { BilahFilter } from './BilahFilter';
import { KartuUtas } from './KartuUtas';

export default function Community() {
  const [communityPosts, setCommunityPosts] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [postType, setPostType] = useState('Diskusi');
  const [selectedPost, setSelectedPost] = useState<any | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const activeFilter = searchParams.get('filter') || '';
  const { theme } = useTheme();

  // Global Body Scroll Lock for Forum Modals
  useEffect(() => {
    if (isCreateOpen || selectedPost) {
      document.documentElement.classList.add('no-scroll');
    } else {
      document.documentElement.classList.remove('no-scroll');
    }
    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, [isCreateOpen, selectedPost]);

  useEffect(() => {
    fetchKomunitas().then(setCommunityPosts);
  }, []);

  const safePosts = communityPosts.map(post => {
    const isMismatched = !post.author && (post.nama || post.name);
    let avatarUrl = post.avatar;
    if (!avatarUrl && post.image) {
       avatarUrl = Array.isArray(post.image) ? post.image[0] : post.image;
    } else if (!avatarUrl && post.gambar) {
       avatarUrl = Array.isArray(post.gambar) ? post.gambar[0] : post.gambar;
    } else if (!avatarUrl) {
       avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(post.author || post.nama || 'User')}&background=random`;
    }

    return {
      ...post,
      author: post.author || post.name || post.nama || post.judul || 'Pengguna Anonim',
      content: post.content || post.description || post.deskripsi || post.tentang || 'Tidak ada konten.',
      tag: post.tag || post.category || post.kategori || 'Diskusi',
      avatar: avatarUrl,
      time: post.time || 'Baru saja',
      likes: post.likes || 0,
      comments: post.comments || 0,
    };
  });

  const filteredPosts = safePosts.filter(post => {
    const matchesSearch = post.author.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tag.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = activeFilter === '' || post.tag === activeFilter;
    
    return matchesSearch && matchesFilter;
  });

  const filterOptions = [
    { label: 'Diskusi', icon: MessageCircle, color: 'bg-blue-100 text-blue-600', active: 'bg-blue-600 text-white' },
    { label: 'Lowongan', icon: Briefcase, color: 'bg-orange-100 text-orange-600', active: 'bg-orange-600 text-white' },
    { label: 'Acara', icon: Calendar, color: 'bg-purple-100 text-purple-600', active: 'bg-purple-600 text-white' },
    { label: 'Jual Beli', icon: ShoppingBag, color: 'bg-emerald-100 text-emerald-600', active: 'bg-emerald-600 text-white' }
  ];

  const handleFilterClick = (label: string) => {
    const isActive = activeFilter === label;
    const newFilter = isActive ? '' : label;
    
    if (newFilter) {
      searchParams.set('filter', newFilter);
    } else {
      searchParams.delete('filter');
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
      <BilahFilter 
        showFilters={showFilters}
        setShowFilters={setShowFilters}
        activeFilter={activeFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        setIsCreateOpen={setIsCreateOpen}
        filterOptions={filterOptions}
        handleFilterClick={handleFilterClick}
        theme={theme}
      />

      <div className="p-4 md:p-8 flex flex-col gap-4 md:max-w-3xl md:mx-auto w-full mb-8">
        {/* Wide Action Button */}
        <button 
          onClick={() => setIsCreateOpen(true)}
          className="w-full bg-white border border-slate-200 text-purwa-blue theme-purwakarta:text-[#5C4D42] font-bold py-3.5 px-4 rounded-xl shadow-sm flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors duration-300 mb-2"
        >
          <PenSquare size={20} />
          Buat Postingan
        </button>

        <AnimatePresence mode="popLayout">
          {filteredPosts.map((post) => (
            <KartuUtas 
              key={post.id} 
              post={post} 
              onClick={setSelectedPost} 
            />
          ))}
          
          {filteredPosts.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-12 text-center flex flex-col items-center"
            >
              <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Search className="text-slate-400" size={24} />
              </div>
              <h3 className="font-medium text-slate-900 mb-1">Topik tidak ditemukan</h3>
              <p className="text-sm text-slate-500 max-w-sm">
                Tidak ada postingan yang sesuai dengan filter atau kata kunci pencarian Anda.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Create Post Modal / Bottom Sheet */}
      <AnimatePresence>
        {isCreateOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setIsCreateOpen(false)}
              className="fixed inset-0 z-[60] bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 40 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-0 bottom-0 md:inset-x-auto md:bottom-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-full md:w-[500px] z-[70] bg-white rounded-t-3xl md:rounded-2xl p-5 md:p-6 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden"
            >
              <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3 shrink-0">
                <h3 className="font-bold text-lg text-slate-800">Buat Postingan</h3>
                <button 
                  onClick={() => setIsCreateOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex gap-3 mb-4 shrink-0">
                <img src="https://i.pravatar.cc/150?u=user" className="w-10 h-10 rounded-full object-cover shrink-0 border border-slate-100" alt="Avatar" />
                <div className="flex-1">
                  <h4 className="font-bold text-sm text-slate-800">Ahmad Fauzi</h4>
                  <select 
                    value={postType}
                    onChange={(e) => setPostType(e.target.value)}
                    className="mt-1 text-xs bg-slate-100 border-none rounded-full px-3 py-1.5 outline-none text-slate-700 font-medium cursor-pointer focus:ring-2 focus:ring-purwa-blue/30"
                  >
                    <option value="Diskusi">Diskusi</option>
                    <option value="Lowongan">Lowongan</option>
                    <option value="Acara">Acara</option>
                    <option value="Jual Beli">Jual Beli</option>
                  </select>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto hide-scrollbar space-y-4 pb-4">
                {postType === 'Lowongan' && (
                  <div className="space-y-3">
                    <input type="text" placeholder="Posisi Pekerjaan" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purwa-blue/30 focus:ring-2 focus:ring-purwa-blue/10 transition-all font-medium" />
                    <input type="text" placeholder="Nama Perusahaan" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purwa-blue/30 focus:ring-2 focus:ring-purwa-blue/10 transition-all font-medium" />
                    <input type="text" placeholder="Gaji (Opsional)" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purwa-blue/30 focus:ring-2 focus:ring-purwa-blue/10 transition-all font-medium" />
                  </div>
                )}
                
                {postType === 'Acara' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                       <input type="date" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purwa-blue/30 focus:ring-2 focus:ring-purwa-blue/10 transition-all font-medium text-slate-600" />
                       <input type="text" placeholder="Lokasi" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purwa-blue/30 focus:ring-2 focus:ring-purwa-blue/10 transition-all font-medium" />
                    </div>
                    <input type="text" placeholder="Pengisi Acara / Pembicara" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purwa-blue/30 focus:ring-2 focus:ring-purwa-blue/10 transition-all font-medium" />
                  </div>
                )}
                
                {postType === 'Jual Beli' && (
                  <div className="space-y-3">
                    <input type="text" placeholder="Nama Produk" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purwa-blue/30 focus:ring-2 focus:ring-purwa-blue/10 transition-all font-medium" />
                    <input type="text" placeholder="Harga Produk (Rp)" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purwa-blue/30 focus:ring-2 focus:ring-purwa-blue/10 transition-all font-medium" />
                  </div>
                )}

                <textarea 
                  className={cn(
                    "w-full bg-transparent resize-none border-none outline-none text-slate-800 placeholder:text-slate-400 text-sm md:text-base leading-relaxed",
                    postType === 'Diskusi' ? "min-h-[120px]" : "min-h-[80px]"
                  )}
                  placeholder={
                    postType === 'Lowongan' ? "Deskripsi persyaratan, tugas, dan detail lainnya..." :
                    postType === 'Acara' ? "Deskripsi detail acara..." : 
                    postType === 'Jual Beli' ? "Deskripsi detail produk dan kondisi barang..." :
                    "Apa yang ingin Anda bagikan ke forum?"
                  }
                ></textarea>
              </div>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 shrink-0">
                <div className="flex items-center gap-2">
                  <button className="w-9 h-9 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-purwa-blue theme-purwakarta:text-[#5C4D42] transition-colors">
                    <ImageIcon size={18} />
                  </button>
                  <button className="w-9 h-9 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-500 transition-colors">
                    <Calendar size={18} />
                  </button>
                </div>
                <button 
                  onClick={() => setIsCreateOpen(false)}
                  className="bg-purwa-blue theme-purwakarta:bg-[#5C4D42] hover:opacity-90 text-white font-bold py-2.5 px-6 rounded-full text-sm transition-opacity shadow-sm"
                >
                  Kirim Postingan
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Post Detail Modal / Bottom Sheet */}
      <AnimatePresence>
        {selectedPost && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setSelectedPost(null)}
              className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 40 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-0 bottom-0 md:inset-x-auto md:bottom-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-full md:w-[600px] z-[70] bg-white rounded-t-3xl md:rounded-2xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden"
            >
              <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-white/95 backdrop-blur-sm sticky top-0 z-10 shrink-0">
                <div className="flex items-center gap-3">
                  <img src={selectedPost.avatar} alt={selectedPost.author} className="w-10 h-10 md:w-11 md:h-11 rounded-full object-cover shrink-0" />
                  <div>
                    <h4 className="font-bold text-sm md:text-base text-slate-800 leading-tight mb-0.5">{selectedPost.author}</h4>
                    <p className="text-[10px] md:text-[11px] text-slate-500">{selectedPost.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "text-[9px] md:text-[10px] px-2 md:px-2.5 py-1 rounded-full font-bold whitespace-nowrap",
                    selectedPost.tag === 'Diskusi' ? "bg-blue-50 text-blue-600" :
                    selectedPost.tag === 'Lowongan' ? "bg-orange-50 text-orange-600" :
                    selectedPost.tag === 'Acara' || selectedPost.tag === 'Event' ? "bg-purple-50 text-purple-600" :
                    "bg-emerald-50 text-emerald-600"
                  )}>
                    {selectedPost.tag === 'Event' ? 'Acara' : selectedPost.tag}
                  </span>
                  <button 
                    onClick={() => setSelectedPost(null)}
                    className="w-8 h-8 shrink-0 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="p-4 md:p-6 overflow-y-auto hide-scrollbar flex-1 pb-20 md:pb-6">
                <p className="text-base text-slate-700 mb-4 leading-relaxed whitespace-pre-wrap">
                  {selectedPost.content}
                </p>

                {selectedPost.linkPreview && (
                  <a href="#" className="mb-4 block border border-slate-100 rounded-xl overflow-hidden hover:shadow-sm transition-shadow group bg-slate-50">
                    <div className="w-full h-48 overflow-hidden">
                      <img src={selectedPost.linkPreview.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Preview" />
                    </div>
                    <div className="p-4">
                      <h5 className="font-bold text-base text-slate-800 line-clamp-2">{selectedPost.linkPreview.title}</h5>
                      <p className="text-sm text-slate-500 mt-1">{selectedPost.linkPreview.domain}</p>
                    </div>
                  </a>
                )}

                {selectedPost.eventDate && (
                  <div className="mb-4 flex items-center gap-3 p-4 bg-purple-50 text-purple-700 rounded-xl border border-purple-100">
                    <div className="flex items-center gap-2">
                      <Calendar size={20} className="shrink-0" />
                      <span className="font-bold text-sm">{selectedPost.eventDate}</span>
                    </div>
                    {selectedPost.location && (
                      <>
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-300"></div>
                        <span className="text-sm">{selectedPost.location}</span>
                      </>
                    )}
                  </div>
                )}

                {selectedPost.company && selectedPost.position && (
                  <div className="mb-4 p-4 bg-orange-50 border border-orange-100 rounded-xl">
                    <div className="flex items-center gap-2 font-bold text-orange-800 mb-1">
                      <Briefcase size={18} className="shrink-0" /> 
                      <span className="text-base">{selectedPost.position}</span>
                    </div>
                    <div className="text-sm text-orange-600 pl-7">{selectedPost.company}</div>
                  </div>
                )}

                {(selectedPost.price || selectedPost.image) && selectedPost.tag === 'Jual Beli' && (
                  <div className="mb-4">
                    {selectedPost.price && (
                      <div className="font-bold text-xl text-emerald-600 mb-3">
                        {selectedPost.price}
                      </div>
                    )}
                    {selectedPost.image && (
                      <img src={selectedPost.image} className="rounded-xl border border-slate-100 w-full object-cover max-h-80" alt="Product" />
                    )}
                  </div>
                )}

                <div className="flex items-center gap-6 py-4 border-y border-slate-100 my-6">
                  <button className="flex items-center gap-2 text-slate-500 hover:text-red-500 transition-colors group">
                    <Heart size={20} className="group-hover:fill-red-500" />
                    <span className="text-sm font-medium">{selectedPost.likes} Suka</span>
                  </button>
                  <button className="flex items-center gap-2 text-slate-500 transition-colors">
                    <MessageSquare size={20} />
                    <span className="text-sm font-medium">{selectedPost.comments} Komentar</span>
                  </button>
                  <button className="flex items-center gap-2 text-slate-500 ml-auto hover:text-slate-800 transition-colors">
                    <Share2 size={20} />
                  </button>
                </div>

                <div className="mt-6">
                  <h4 className="font-bold text-slate-800 mb-4">Komentar Terbaru</h4>
                  <div className="space-y-4">
                    {[1, 2].map((_, i) => (
                      <div key={i} className="flex gap-3">
                        <img src={`https://i.pravatar.cc/150?img=${i + 15}`} alt="User" className="w-8 h-8 rounded-full object-cover shrink-0" />
                        <div className="flex-1 bg-slate-50 p-3 rounded-xl rounded-tl-none">
                          <h5 className="font-bold text-xs text-slate-800 mb-1">User {i + 1}</h5>
                          <p className="text-sm text-slate-700">Terima kasih atas informasinya! Sangat bermanfaat untuk komunitas.</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Comment Input */}
              <div className="absolute md:relative bottom-0 inset-x-0 p-4 border-t border-slate-100 bg-white">
                <div className="flex items-center gap-3">
                  <input type="text" placeholder="Tulis komentar..." className="flex-1 bg-slate-100 border-none rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purwa-blue/30" />
                  <button className="w-9 h-9 shrink-0 rounded-full bg-purwa-blue text-white flex items-center justify-center theme-purwakarta:bg-[#5C4D42]">
                    <span className="material-icons text-sm font-bold rotate-90 transform translate-x-0.5">^</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
