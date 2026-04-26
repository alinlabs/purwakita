import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, Radio, Sparkles, X, Bot } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useAi } from '../../contexts/AiContext';

export function TombolAiMengapung() {
  const { isLiveMode, isBotTalking, insight, setInsight } = useAi();
  const navigate = useNavigate();
  const location = useLocation();

  // Auto-close insight bubble after 8 seconds
  useEffect(() => {
    if (insight) {
      const timeout = setTimeout(() => {
        setInsight(null);
      }, 8000);
      return () => clearTimeout(timeout);
    }
  }, [insight, setInsight]);

  const isPlaceDetail = location.pathname.startsWith('/place/');
  // Show when Live Mode is active OR when we are on a page without bottom nav (like place details)
  const shouldShow = location.pathname !== '/ai' && (isLiveMode || isPlaceDetail);

  if (!shouldShow) return null;

  return (
    <div className="fixed bottom-24 right-4 z-[99] md:bottom-8 md:right-8 flex flex-col items-end">
      <AnimatePresence>
        {insight && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20, x: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20, x: 20 }}
            className="mb-4 w-64 md:w-80 bg-white border border-slate-200 rounded-3xl rounded-br-sm shadow-2xl p-4 text-slate-700 relative origin-bottom-right"
          >
            <button 
              onClick={(e) => { e.stopPropagation(); setInsight(null); }}
              className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-full p-1 transition-colors z-10"
            >
              <X size={14} />
            </button>
            <div className="flex items-center gap-2 font-bold text-purwa-blue mb-2 text-sm pr-6">
              <Sparkles size={14} /> Nara AI
            </div>
            <div className="prose prose-sm prose-p:leading-relaxed text-sm bg-slate-50 p-3 rounded-2xl border border-slate-100 line-clamp-6">
              <ReactMarkdown>{insight}</ReactMarkdown>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/ai')}
        className="w-14 h-14 rounded-full shadow-[0_8px_30px_rgba(34,197,94,0.3)] flex items-center justify-center group bg-gradient-to-tr from-purwa-green to-emerald-400 text-white border-2 border-emerald-300/30 relative"
      >
        {isLiveMode && (
          <>
            <motion.div
              animate={{
                scale: isBotTalking ? [1, 1.4, 1] : [1, 1.2, 1],
                opacity: isBotTalking ? [0.6, 0.8, 0.6] : [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: isBotTalking ? 0.8 : 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 bg-purwa-green rounded-full -z-10"
            />
            <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [1, 0.8, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white"
            />
          </>
        )}

        {isLiveMode ? (
          isBotTalking ? <Radio size={24} className="animate-pulse" /> : <Mic size={24} />
        ) : (
          <img src="/images/nara-ai-logo-icon-white.png" alt="Nara AI" className="w-7 h-7 object-contain ml-0.5" referrerPolicy="no-referrer" />
        )}
      </motion.button>
    </div>
  );
}
