import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Loader2, Mic, Activity, Square, MicOff } from 'lucide-react';
import { GoogleGenAI, Type } from '@google/genai';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAi, Message } from '../../contexts/AiContext';

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

import { GelembungPesanChat } from './GelembungPesanChat';
import { BilahInputChat } from './BilahInputChat';

export default function ChatAi() {
  const navigate = useNavigate();
  const location = useLocation();
  const { messages, setMessages, isLiveMode, startLiveSession, stopLiveSession, isBotTalking } = useAi();
  
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListeningText, setIsListeningText] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  
  // Splash State
  const [showSplash, setShowSplash] = useState(true);
  
  // Tab State: 'voice' | 'text'
  const [activeTab, setActiveTab] = useState<'voice'|'text'>('voice');
  
  // Ref to track auto-send
  const hasTriggeredInitialMessage = useRef(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Check if there's an initialMessage from navigation state
    if (location.state?.initialMessage && !hasTriggeredInitialMessage.current) {
      setActiveTab('text');
      const msg = location.state.initialMessage;
      const contextP = location.state.contextParam;
      
      // Clear the state so it doesn't trigger again on reload
      navigate(location.pathname, { replace: true, state: { ...location.state, initialMessage: undefined, contextParam: undefined } });
      
      hasTriggeredInitialMessage.current = true;
      setInput(msg);
      
      // Send the request automatically
      setTimeout(() => {
        if (contextP) {
          handleSend(`${msg}\n\n[System Info: Pengguna sedang menanyakan tentang destinasi dengan ID: ${contextP}]`);
        } else {
          handleSend(msg);
        }
      }, 100);
    }
  }, [location, navigate]);

  useEffect(() => {
    // Check for speech recognition support (Text Fallback)
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false; // Stop after a single sentence/pause
        recognition.interimResults = true; // Show interim text
        recognition.lang = 'id-ID';

        recognition.onresult = (event: any) => {
          let currentTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript;
          }
          setInput(currentTranscript);
        };

        recognition.onerror = (event: any) => {
          console.error("Speech recognition error:", event.error);
          setIsListeningText(false);
        };

        recognition.onend = () => {
          setIsListeningText(false);
        };

        recognitionRef.current = recognition;
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  const toggleListening = () => {
    if (isListeningText) {
      recognitionRef.current?.stop();
      setIsListeningText(false);
    } else {
      if (recognitionRef.current) {
        setInput('');
        recognitionRef.current.start();
        setIsListeningText(true);
      } else {
        alert("Mikrofon tidak didukung di peramban (browser) ini.");
      }
    }
  };

  const handleSend = async (overrideInput?: string) => {
    const isEvent = overrideInput && typeof overrideInput !== 'string';
    const actualOverride = isEvent ? undefined : overrideInput;
    const textToSend = actualOverride || input;
    
    if (!textToSend.trim() || isLoading) return;

    // Remove the system info bracket text for UI if it exists so user doesn't see it (for display only)
    const displayText = textToSend.replace(/\n\n\[System Info:.*?\]/, '');
    
    const userMessage: Message = { id: Date.now().toString(), role: 'user', text: displayText };
    setMessages(prev => [...prev, userMessage]);
    
    if (!actualOverride || actualOverride === input || actualOverride.includes(input)) {
        setInput('');
    }
    setIsLoading(true);

    try {
      const systemInstruction = `Anda adalah asisten virtual resmi untuk aplikasi PURWAKITA... (Sama seperti sebelumnya)`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: textToSend,
        config: {
          systemInstruction,
          tools: [{
            functionDeclarations: [
              {
                name: 'open_page',
                description: "Buka halaman tertentu secara langsung...",
                parameters: {
                  type: Type.OBJECT,
                  properties: {
                    path: { type: Type.STRING },
                    message: { type: Type.STRING },
                    ai_insight: { type: Type.STRING }
                  },
                  required: ["path", "message", "ai_insight"]
                }
              }
            ]
          }]
        }
      });

      const functionCall = response.functionCalls?.[0];

      if (functionCall && functionCall.name === 'open_page') {
        const args = functionCall.args as any;
        const msgText = args.message || "Membuka halaman untuk Anda...";
        
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'model',
          text: msgText
        }]);

        setTimeout(() => {
          navigate(args.path, { state: { aiInsight: args.ai_insight } });
        }, 1500);

      } else {
        const modelMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'model',
          text: response.text || 'Maaf, saya tidak dapat memproses permintaan Anda saat ini.'
        };
        setMessages(prev => [...prev, modelMessage]);
      }
    } catch (error) {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: 'Maaf, terjadi kesalahan saat menghubungi server AI. Silakan coba lagi nanti.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  };

  const hasAutoStartedRef = useRef(false);
  useEffect(() => {
    if (!showSplash && activeTab === 'voice' && !isLiveMode && !hasAutoStartedRef.current) {
      hasAutoStartedRef.current = true;
      startLiveSession().catch(() => {
        // Silently handle if user rejects mic or other error on auto-start
      });
    }
  }, [activeTab, isLiveMode, startLiveSession, showSplash]);

  useEffect(() => {
    // Only play on initial mount
    const audio = new Audio('/music/welcoming-naraai.mp3');
    audio.play().catch((e) => console.log('Autoplay might be blocked by browser:', e));

    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3500);

    return () => {
      clearTimeout(timer);
      audio.pause();
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-purwa-blue to-[#1A365D] text-white overflow-hidden w-full h-[100dvh]"
            style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
          >
            {/* Background elements */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-30" />
            
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
              className="relative z-10 flex flex-col items-center"
            >
              <div className="w-24 h-24 bg-white/10 rounded-[2rem] backdrop-blur-md flex items-center justify-center mb-6 shadow-2xl border border-white/20">
                <img src="/images/nara-ai-logo-icon-white.png" alt="Nara AI" className="w-12 h-12 object-contain drop-shadow-lg" referrerPolicy="no-referrer" />
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight drop-shadow-lg">
                Nara AI
              </h1>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="text-center"
              >
                <p className="text-xl md:text-2xl font-medium text-white/90 drop-shadow-md">
                  Eksplorasi Dunia
                </p>
                <p className="text-lg md:text-xl text-purwa-green font-semibold mt-1">
                  Bersama Nara Ai
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`flex flex-col h-[calc(100dvh-64px)] w-full relative transition-colors duration-700 overflow-hidden ${activeTab === 'voice' ? 'bg-[#2D1F16]' : 'bg-slate-50'}`}>
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        <div className={`rounded-full p-1 shadow-sm border flex gap-1 backdrop-blur-md transition-colors duration-500 ${activeTab === 'voice' ? 'bg-white/10 border-white/10' : 'bg-white border-slate-200'}`}>
          <button
            onClick={() => setActiveTab('voice')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeTab === 'voice' ? 'bg-[#D4A373] text-slate-900 shadow-[0_0_15px_rgba(212,163,115,0.4)]' : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            Voice AI
          </button>
          <button
             onClick={() => {
               if (isLiveMode) stopLiveSession();
               setActiveTab('text');
             }}
             className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
               activeTab === 'text' ? 'bg-purwa-green text-white shadow' : (activeTab === 'voice' ? 'text-white/60 hover:bg-white/10' : 'text-slate-500 hover:bg-slate-100')
             }`}
           >
             Text Chat
           </button>
        </div>
      </div>

      {activeTab === 'voice' ? (
        <div className="flex-1 flex flex-col items-center justify-between p-6 pt-24 pb-12 relative overflow-hidden bg-[#2D1F16] text-white">
           {/* Sophisticated Brown Background Accents */}
           <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik02MCAwaC0xVjYwaDFWMHptLTYwIDYwaDYwdjFIMHYtMXoiIGZpbGw9IiNGRkZGRkYiIGZpbGwtb3BhY2l0eT0iMC4wMiIvPjwvZz48L3N2Zz4=')] opacity-50 pointer-events-none" />
           <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#D4A373]/5 rounded-full blur-[100px] pointer-events-none" />
           <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#FAEDCD]/5 rounded-full blur-[100px] pointer-events-none" />

           {/* Voice Orb Area - Takes up remaining space gracefully */}
           <div className="relative flex-1 flex flex-col items-center justify-center w-full z-10">
              <AnimatePresence>
                {isLiveMode && (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className="absolute inset-0 m-auto bg-[#D4A373]/10 rounded-full blur-3xl pointer-events-none"
                    style={{ width: '280px', height: '280px' }}
                  />
                )}
              </AnimatePresence>
              
              <div className="relative w-56 h-56 flex flex-col items-center justify-center">
                 {isLiveMode ? (
                   <div className="relative flex items-center justify-center w-full h-full">
                     {/* Outer pulsing ring 1 */}
                     <motion.div 
                       className="absolute inset-0 rounded-full border border-[#D4A373]/20"
                       animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0, 0.3] }}
                       transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                     />
                     {/* Outer pulsing ring 2 */}
                     <motion.div 
                       className="absolute inset-6 rounded-full border border-[#D4A373]/30"
                       animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0, 0.5] }}
                       transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                     />
                     
                     {/* Center Blob / Wave Core */}
                     <motion.div
                       animate={isBotTalking ? {
                         scale: [1, 1.08, 1],
                         boxShadow: [
                           "0 0 20px rgba(212,163,115,0.2)",
                           "0 0 60px rgba(212,163,115,0.5)",
                           "0 0 20px rgba(212,163,115,0.2)"
                         ]
                       } : {
                         scale: [1, 1.02, 1],
                         boxShadow: [
                           "0 0 10px rgba(212,163,115,0.1)",
                           "0 0 30px rgba(212,163,115,0.3)",
                           "0 0 10px rgba(212,163,115,0.1)"
                         ]
                       }}
                       transition={{
                         duration: isBotTalking ? 0.8 : 2,
                         repeat: Infinity,
                         ease: "easeInOut"
                       }}
                       className="w-36 h-36 border border-[#D4A373]/40 bg-[#3B2A1E] rounded-full flex items-center justify-center relative z-10 overflow-hidden shadow-[inset_0_-4px_10px_rgba(0,0,0,0.3)]"
                     >
                       {/* Audio Wave Bars */}
                       <div className="flex items-center justify-center gap-[4px] h-20 w-full px-4">
                         {[
                           { hTalking: ["25%", "55%", "25%"], hListening: ["20%", "30%", "20%"], delay: 0 },
                           { hTalking: ["20%", "75%", "35%", "90%", "20%"], hListening: ["25%", "45%", "25%"], delay: 0.1 },
                           { hTalking: ["40%", "100%", "60%", "95%", "40%"], hListening: ["40%", "60%", "40%"], delay: 0.2 },
                           { hTalking: ["55%", "95%", "25%", "85%", "55%"], hListening: ["50%", "75%", "50%"], delay: 0.3 },
                           { hTalking: ["35%", "100%", "45%", "100%", "35%"], hListening: ["40%", "60%", "40%"], delay: 0.4 },
                           { hTalking: ["25%", "65%", "35%", "85%", "25%"], hListening: ["25%", "45%", "25%"], delay: 0.5 },
                           { hTalking: ["35%", "55%", "35%"], hListening: ["20%", "30%", "20%"], delay: 0.6 },
                         ].map((wave, i) => (
                           <motion.div
                             key={i}
                             className="w-[4px] bg-white rounded-full opacity-90"
                             animate={{
                               height: isBotTalking ? wave.hTalking : wave.hListening
                             }}
                             transition={{
                               duration: isBotTalking ? 0.6 : 1.5,
                               repeat: Infinity,
                               delay: wave.delay,
                               ease: "easeInOut"
                             }}
                           />
                         ))}
                       </div>
                     </motion.div>
                   </div>
                 ) : (
                   <div className="relative w-full h-full rounded-full border border-[#D4A373]/20 bg-[#3B2A1E]/50 flex flex-col items-center justify-center text-[#D4A373]/50 shadow-inner backdrop-blur-md">
                      <MicOff size={40} className="mb-2 opacity-60" />
                   </div>
                 )}
              </div>
           </div>

           {/* Texts & Controls Bottom Section */}
           <div className="text-center z-10 max-w-sm mt-4 w-full">
             <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-[#D4A373] mb-3 tracking-tight">Nara AI Voice</h2>
             <p className="text-sm text-white/60 mb-8 px-4 font-medium leading-relaxed min-h-[40px]">
               {isLiveMode 
                 ? (isBotTalking ? "Nara sedang merespons..." : "Sedang mendengarkan instruksi Anda...")
                 : "Obrolan suara dijeda. Ketuk untuk melanjutkan percakapan cerdas dengan Nara."}
             </p>

             <button
                onClick={isLiveMode ? stopLiveSession : startLiveSession}
                className={`w-full max-w-[280px] py-4 rounded-full font-bold shadow-2xl transition-all flex items-center justify-center gap-3 mx-auto backdrop-blur-md border ${
                  isLiveMode 
                    ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20 border-red-500/30' 
                    : 'bg-[#D4A373]/10 text-[#D4A373] border-[#D4A373]/30 hover:bg-[#D4A373]/20 hover:border-[#D4A373]/50 hover:shadow-[0_0_20px_rgba(212,163,115,0.15)] hover:-translate-y-1'
                }`}
             >
                {isLiveMode ? (
                  <>
                    <Square size={20} className="fill-current" />
                    Jeda Sesi Suara
                  </>
                ) : (
                  <>
                    <Mic size={22} className="animate-pulse" />
                    Mulai Obrolan Suara
                  </>
                )}
             </button>
           </div>
           
           {/* Removed Voice Event Log Preview */}
        </div>
      ) : (
        <>
          {/* Chat Area (Text Fallback) */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6 ai-chat-area pb-20 md:pb-24 pt-20">
            {messages.length === 0 && (
               <div className="flex flex-col items-center justify-center h-full text-slate-400 text-sm">
                 Belum ada pesan teks. Mulai obrolan sekarang!
               </div>
            )}
            {messages.map((msg: Message) => (
              <GelembungPesanChat key={msg.id} msg={msg} />
            ))}
            {isLoading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3 max-w-[85%] md:max-w-[70%]"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purwa-blue text-white flex items-center justify-center mt-1">
                  <Bot size={16} />
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm rounded-tl-sm text-slate-500 text-sm flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin" />
                  Mencari informasi...
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area (Text Fallback) */}
          <BilahInputChat 
            input={input} 
            setInput={setInput} 
            isLoading={isLoading} 
            isListeningText={isListeningText} 
            handleSend={handleSend} 
            handleKeyDown={handleKeyDown} 
            toggleListening={toggleListening} 
          />
        </>
      )}
    </div>
    </>
  );
}
