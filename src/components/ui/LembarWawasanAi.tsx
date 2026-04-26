import { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Send } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { fetchWisata, fetchKuliner, fetchPenginapan } from '../../data/api';
import { useAi } from '../../contexts/AiContext';

export function LembarWawasanAi() {
  const location = useLocation();
  const navigate = useNavigate();
  const { insight, setInsight, isSheetOpen, setIsSheetOpen, isLiveMode } = useAi();
  
  // Backward compatibility for existing local states
  const [imgUrl, setImgUrl] = useState('');
  const [inputMessage, setInputMessage] = useState('');
  const [targetId, setTargetId] = useState<string | null>(null);

  useEffect(() => {
    if (isLiveMode) {
       if (isSheetOpen) setIsSheetOpen(false);
       return;
    }
  
    const checkStateAndFetchData = async () => {
      // Prioritize Context over History State if exists and not yet open
      const aiInsight = location.state?.aiInsight || insight;
      
      if (aiInsight && !isSheetOpen) {
        setInsight(aiInsight);
        setIsSheetOpen(true);
        
        // Extract place ID if any
        if (location.pathname.startsWith('/place/')) {
          const id = location.pathname.split('/place/')[1];
          setTargetId(id);
          
          try {
            // Fetch multiple datasets to find the image
            const [wisataData, kulinerData, penginapanData] = await Promise.all([
              fetchWisata(),
              fetchKuliner(),
              fetchPenginapan()
            ]);
            
            const allData = [...wisataData, ...kulinerData, ...penginapanData];
            const place = allData.find(item => item.id === id);
            
            if (place && place.image) {
              setImgUrl(place.image);
            }
          } catch (error) {
            console.error("Error fetching place image", error);
          }
        }
      }
    };
    
    checkStateAndFetchData();
  }, [location.state?.aiInsight, insight, isSheetOpen, location.pathname, setInsight, setIsSheetOpen]);

  const handleClose = () => {
    setIsSheetOpen(false);
    setTimeout(() => {
       setImgUrl('');
       setTargetId(null);
       setInsight('');
    }, 300);
    navigate(location.pathname, { replace: true, state: { ...location.state, aiInsight: undefined } });
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    const msg = inputMessage;
    setInputMessage('');
    handleClose();
    // Beri waktu animasi tertutup sebelum navigasi ke AI Chat
    setTimeout(() => {
      navigate('/ai', { state: { initialMessage: msg, contextParam: targetId } });
    }, 300);
  };

  if (isLiveMode) return null;

  return (
    <AnimatePresence>
      {isSheetOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 z-[100]"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-[101] max-h-[85vh] h-auto flex flex-col bg-white rounded-t-3xl shadow-2xl md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-xl md:bottom-8 md:rounded-3xl overflow-hidden border border-slate-200"
          >
            {/* Solid grabber handle for mobile */}
            <div className="w-full flex justify-center pt-3 pb-2 md:hidden bg-white shrink-0">
              <div className="w-12 h-1.5 bg-slate-300 rounded-full" />
            </div>

            {/* Solid Header with Image */}
            {imgUrl && (
              <div className="relative w-full h-48 shrink-0 bg-slate-100">
                <img src={imgUrl} alt="Destinasi" className="w-full h-full object-cover" />
                <button onClick={handleClose} className="absolute top-3 right-3 p-2 rounded-full bg-white text-slate-800 shadow-md hover:bg-slate-50 transition-colors z-10 border border-slate-200">
                   <X size={20} />
                 </button>
              </div>
            )}
            
            {/* Header without Image */}
            {!imgUrl && (
              <div className="flex justify-between items-center p-4 border-b border-slate-100 shrink-0 bg-white">
                 <div className="flex items-center gap-2 text-purwa-blue font-bold">
                    <Sparkles size={18} />
                    <span>Rekomendasi AI</span>
                 </div>
                 <button onClick={handleClose} className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
                   <X size={18} />
                 </button>
              </div>
            )}

            <div className={`p-5 md:p-6 flex-1 overflow-y-auto bg-white ${imgUrl ? '' : 'pt-4'}`}>
              {imgUrl && (
                <div className="flex items-center gap-2 text-purwa-blue font-bold mb-4">
                  <Sparkles size={18} />
                  <span className="text-slate-800">Rekomendasi AI</span>
                </div>
              )}

              <div className="prose prose-slate max-w-none prose-p:leading-relaxed text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200 font-medium">
                 <ReactMarkdown>{insight}</ReactMarkdown>
              </div>
            </div>
            
            {/* Input Chat Area inside bottom sheet - Solid Design */}
            <div className="p-4 border-t border-slate-100 bg-white shrink-0">
               <div className="relative flex items-center">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    placeholder="Tanya info lain tentang tempat ini..."
                    className="w-full bg-white border border-slate-300 rounded-full py-3 pl-5 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-purwa-blue/30"
                  />
                  <button 
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim()}
                    className="absolute right-1 text-white bg-purwa-blue p-2 rounded-full hover:bg-purwa-blue-dark disabled:opacity-50 disabled:bg-slate-300 transition-colors"
                  >
                     <Send size={16} className={inputMessage.trim() ? "ml-0.5" : ""} />
                  </button>
               </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
