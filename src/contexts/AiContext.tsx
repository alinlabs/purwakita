import React, { createContext, useContext, useState, ReactNode, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { GoogleGenAI, Modality, Type, LiveServerMessage } from '@google/genai';
import { base64ToFloat32, float32ToBase64 } from '../lib/liveHelpers';

export type Message = {
  id: string;
  role: 'user' | 'model';
  text: string;
};

interface AiContextType {
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  isLiveMode: boolean; // Indicates if Voice AI WebSockets is active
  startLiveSession: () => Promise<void>;
  stopLiveSession: () => void;
  insight: string | null;
  setInsight: (val: string | null) => void;
  isSheetOpen: boolean;
  setIsSheetOpen: (val: boolean) => void;
  isBotTalking: boolean;
}

const AiContext = createContext<AiContextType | undefined>(undefined);

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export function AiProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLiveMode, setLiveMode] = useState(false);
  const [insight, setInsight] = useState<string | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isBotTalking, setIsBotTalking] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // Gemini Live references
  const sessionPromiseRef = useRef<any>(null);
  const audioInputCtxRef = useRef<AudioContext | null>(null);
  const audioOutputCtxRef = useRef<AudioContext | null>(null);
  const inputProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const nextPlayTimeRef = useRef<number>(0);

  // Send textual navigation context to AI if live mode is active
  useEffect(() => {
    if (isLiveMode && sessionPromiseRef.current) {
      const ignoredPaths = ['/ai', '/login', '/register'];
      if (!ignoredPaths.includes(location.pathname)) {
        sessionPromiseRef.current.then((session: any) => {
          session.sendRealtimeInput([{ text: `[System Info] Pengguna sedang menavigasi ke halaman: ${location.pathname}` }]);
        });
      }
    }
  }, [location.pathname, isLiveMode]);

  const scheduleAudioChunk = (float32Data: Float32Array) => {
    if (!audioOutputCtxRef.current) return;
    const ctx = audioOutputCtxRef.current;
    
    // Gemini Live outputs 24kHz audio
    const buffer = ctx.createBuffer(1, float32Data.length, 24000);
    buffer.getChannelData(0).set(float32Data);
    
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    
    const currentTime = ctx.currentTime;
    if (nextPlayTimeRef.current < currentTime) {
      nextPlayTimeRef.current = currentTime;
    }
    
    source.start(nextPlayTimeRef.current);
    nextPlayTimeRef.current += buffer.duration;
    
    setIsBotTalking(true);
    source.onended = () => {
       // Estimate if we are done playing
       if (ctx.currentTime >= nextPlayTimeRef.current - 0.1) {
          setIsBotTalking(false);
       }
    };
  };

  const startLiveSession = async () => {
    try {
      // 1. Setup Input Audio (Mic) - Gemini needs 16kHz
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      const inputCtx = new window.AudioContext({ sampleRate: 16000 });
      audioInputCtxRef.current = inputCtx;
      
      const source = inputCtx.createMediaStreamSource(stream);
      // Deprecated but works simply inline
      const processor = inputCtx.createScriptProcessor(4096, 1, 1);
      inputProcessorRef.current = processor;
      
      source.connect(processor);
      processor.connect(inputCtx.destination);
      
      // 2. Setup Output Audio
      audioOutputCtxRef.current = new window.AudioContext({ sampleRate: 24000 });
      nextPlayTimeRef.current = 0;

      // 3. Define the open_page tool
      const openPageDeclaration = {
          name: "open_page",
          description: "Membuka navigasi website spesifik saat pengguna meminta rekomendasi wisata/kuliner atau melihat detail tempat. Harus dipanggil jika user minta rekomendasi spesifik.",
          parameters: {
            type: Type.OBJECT,
            properties: {
              path: {
                type: Type.STRING,
                description: "Path atau route absolute. Contoh: '/wisata/sri-baduga-purwakarta-w1' untuk tempat spesifik, atau '/wisata' untuk daftar wisata."
              },
              ai_insight: {
                type: Type.STRING,
                description: "Penjelasan atau alasan rekomendasi yang menarik tentang tempat tersebut untuk ditampilkan di popup (insight)."
              }
            },
            required: ["path", "ai_insight"]
          }
      };

      // 4. Connect to Gemini Live
      const sessionPromise = ai.live.connect({
        model: "gemini-3.1-flash-live-preview",
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: "Anda adalah asisten AI suara resmi dari App PURWAKITA. Pahami instruksi suara, ngobrol ramah dan santai dengan bahasa Indonesia layaknya pemandu wisata lokal. Jika user meminta/mencari sebuah tempat spesifik (misal Gunung Parang), Anda bisa panggil tool open_page untuk membukakan halaman tersebut tanpa perlu diucapkan secara kaku. Temani mereka saat menavigasi aplikasi.",
          tools: [{ functionDeclarations: [openPageDeclaration] }]
        },
        callbacks: {
          onopen: () => {
            setLiveMode(true);
            setMessages([{ id: Date.now().toString(), role: 'model', text: '*(Voice AI Terhubung. Mendengarkan...)*' }]);
            
            // Trigger automatic greeting from AI
            sessionPromise.then((session: any) => {
               const prompt = "Halo Nara, ini pertama kali saya membuka sesi obrolan. Tolong katakan secara otomatis dengan suara langsung tanpa teks pengantar: 'Halo! Selamat datang di Nara AI by Purwakita. Ada yang bisa dibantu untuk jalan-jalan atau kulineran hari ini?' dengan hangat dan ceria.";
               if (typeof session.send === 'function') {
                 try {
                   session.send({ clientContent: { turns: [{ role: 'user', parts: [{ text: prompt }] }], turnComplete: true } });
                 } catch (e) {
                   try { session.send(prompt); } catch (err) { console.log(err); }
                 }
               } else if (typeof session.sendRealtimeInput === 'function') {
                 try {
                   session.sendRealtimeInput([{ text: prompt }]);
                 } catch (e) {
                   try {
                     session.sendRealtimeInput({ text: prompt });
                   } catch (err) {
                     console.log("Could not send initial text prompt.");
                   }
                 }
               }
            });
            
            // Start capturing and sending Audio
            processor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const base64 = float32ToBase64(inputData);
              sessionPromise.then((session: any) => {
                if (typeof session.send === 'function') {
                  session.send({ realtimeInput: { mediaChunks: [{ mimeType: 'audio/pcm;rate=16000', data: base64 }] } });
                } else if (typeof session.sendRealtimeInput === 'function') {
                  session.sendRealtimeInput({ audio: { data: base64, mimeType: 'audio/pcm;rate=16000' } });
                }
              });
            };
          },
          onmessage: async (message: LiveServerMessage) => {
             // Handle Interruption
             if (message.serverContent?.interrupted) {
                if (audioOutputCtxRef.current) {
                   audioOutputCtxRef.current.close();
                   audioOutputCtxRef.current = new window.AudioContext({ sampleRate: 24000 });
                   nextPlayTimeRef.current = 0;
                   setIsBotTalking(false);
                }
             }

             // Handle Audio Output
             const parts = message.serverContent?.modelTurn?.parts;
             if (parts && parts.length > 0) {
                 const base64Audio = parts[0]?.inlineData?.data;
                 if (base64Audio) {
                     const float32 = base64ToFloat32(base64Audio);
                     scheduleAudioChunk(float32);
                 }
             }

             // Handle Tool Call (open_page Navigation)
             if (message.toolCall) {
                const calls = message.toolCall.functionCalls;
                if (calls) {
                  calls.forEach((call: any) => {
                     if (call.name === 'open_page') {
                        const { path, ai_insight } = call.args;
                        if (ai_insight) {
                           setInsight(ai_insight);
                           setIsSheetOpen(false); // Disable bottom sheet for Live Voice Bubble
                        }
                        navigate(path);
                        
                        // Reply to tool call
                        sessionPromiseRef.current?.then((session: any) => {
                           session.sendToolResponse({
                              functionResponses: [{
                                 name: call.name,
                                 id: call.id,
                                 response: { result: "Sukses navigasi ke halaman: " + path }
                              }]
                           });
                        });
                     }
                  });
                }
             }
          },
          onclose: () => {
             stopLiveSession();
          },
          onerror: (err) => {
             console.error("Live API Error:", err);
             stopLiveSession();
          }
        }
      });

      sessionPromiseRef.current = sessionPromise;

    } catch (e) {
      console.error("Failed to start Live API", e);
      setLiveMode(false);
    }
  };

  const stopLiveSession = () => {
    setLiveMode(false);
    setIsBotTalking(false);
    if (inputProcessorRef.current) {
        inputProcessorRef.current.disconnect();
        inputProcessorRef.current.onaudioprocess = null;
        inputProcessorRef.current = null;
    }
    if (audioInputCtxRef.current) {
        audioInputCtxRef.current.close();
        audioInputCtxRef.current = null;
    }
    if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
        mediaStreamRef.current = null;
    }
    if (audioOutputCtxRef.current) {
        audioOutputCtxRef.current.close();
        audioOutputCtxRef.current = null;
    }
    sessionPromiseRef.current = null;
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
       stopLiveSession();
    };
  }, []);

  return (
    <AiContext.Provider value={{
      messages, setMessages,
      isLiveMode, startLiveSession, stopLiveSession,
      insight, setInsight,
      isSheetOpen, setIsSheetOpen,
      isBotTalking
    }}>
      {children}
    </AiContext.Provider>
  );
}

export function useAi() {
  const context = useContext(AiContext);
  if (!context) {
    throw new Error('useAi must be used within an AiProvider');
  }
  return context;
}
