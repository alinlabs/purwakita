import { Heart, MessageSquare, Share2, Calendar, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface Post {
  id: string;
  author: string;
  avatar: string;
  time: string;
  content: string;
  likes: number;
  comments: number;
  tag: string;
  image?: string;
  linkPreview?: { title: string; domain: string; image: string };
  eventDate?: string;
  location?: string;
  position?: string;
  company?: string;
  price?: string;
}

interface ThreadCardProps {
  post: Post;
  onClick: (post: Post) => void;
}

export function KartuUtas({ post, onClick }: ThreadCardProps) {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      onClick={() => onClick(post)}
      className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 cursor-pointer hover:shadow-md transition-shadow duration-300"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <img src={post.avatar} alt={post.author} className="w-10 h-10 rounded-full object-cover" />
          <div>
            <h4 className="font-bold text-sm text-slate-800">{post.author}</h4>
            <p className="text-[10px] text-slate-500">{post.time}</p>
          </div>
        </div>
        <span className={cn(
          "text-[10px] px-2.5 py-1 rounded-full font-bold",
          post.tag === 'Diskusi' ? "bg-blue-50 text-blue-600" :
          post.tag === 'Lowongan' ? "bg-orange-50 text-orange-600" :
          post.tag === 'Event' ? "bg-purple-50 text-purple-600" :
          "bg-emerald-50 text-emerald-600"
        )}>
          {post.tag}
        </span>
      </div>
      
      <p className="text-sm text-slate-700 mb-2 mt-1 leading-relaxed whitespace-pre-wrap">
        {post.content}
      </p>

      {post.linkPreview && (
        <a href="#" onClick={(e) => e.stopPropagation()} className="mb-4 mt-2 block border border-slate-100 rounded-xl overflow-hidden hover:shadow-sm transition-shadow group flex flex-col sm:flex-row bg-slate-50">
          <div className="w-full sm:w-32 h-32 sm:h-auto shrink-0 overflow-hidden">
            <img src={post.linkPreview.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Preview" />
          </div>
          <div className="p-3">
            <h5 className="font-bold text-sm text-slate-800 line-clamp-2">{post.linkPreview.title}</h5>
            <p className="text-xs text-slate-500 mt-1">{post.linkPreview.domain}</p>
          </div>
        </a>
      )}

      {post.eventDate && (
        <div className="mb-4 mt-2 flex flex-col sm:flex-row sm:items-center gap-3 p-3 bg-purple-50 text-purple-700 rounded-xl border border-purple-100">
          <div className="flex items-center gap-2">
            <Calendar size={18} className="shrink-0" />
            <span className="font-bold text-sm">{post.eventDate}</span>
          </div>
          {post.location && (
            <>
              <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-purple-300"></div>
              <span className="text-sm">{post.location}</span>
            </>
          )}
        </div>
      )}

      {post.company && post.position && (
        <div className="mb-4 mt-2 p-3 bg-orange-50 border border-orange-100 rounded-xl">
          <div className="flex items-center gap-2 font-bold text-orange-800 mb-1">
            <Briefcase size={16} className="shrink-0" /> 
            <span>{post.position}</span>
          </div>
          <div className="text-sm text-orange-600 pl-6">{post.company}</div>
        </div>
      )}

      {(post.price || post.image) && post.tag === 'Jual Beli' && (
        <div className="mb-4 mt-2">
          {post.price && (
            <div className="font-bold text-lg text-emerald-600 mb-2">
              {post.price}
            </div>
          )}
          {post.image && (
            <img src={post.image} className="rounded-xl border border-slate-100 w-full object-cover max-h-64" alt="Product" />
          )}
        </div>
      )}
      
      <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
        <button onClick={(e) => e.stopPropagation()} className="flex items-center gap-1.5 text-slate-500 hover:text-red-500 transition-colors">
          <Heart size={16} />
          <span className="text-xs font-medium">{post.likes}</span>
        </button>
        <button onClick={(e) => e.stopPropagation()} className="flex items-center gap-1.5 text-slate-500 hover:text-purwa-blue theme-purwakarta:hover:text-[#5C4D42] transition-colors">
          <MessageSquare size={16} />
          <span className="text-xs font-medium">{post.comments}</span>
        </button>
        <button onClick={(e) => e.stopPropagation()} className="flex items-center gap-1.5 text-slate-500 ml-auto hover:text-slate-800 transition-colors">
          <Share2 size={16} />
        </button>
      </div>
    </motion.div>
  );
}
