import { Bot, Loader2, Mic, Send } from 'lucide-react';

interface ChatInputBarProps {
  input: string;
  setInput: (val: string) => void;
  isLoading: boolean;
  isListeningText: boolean;
  handleSend: (input: string) => void;
  handleKeyDown: (e: any) => void;
  toggleListening: () => void;
}

export function BilahInputChat({
  input, setInput, isLoading, isListeningText, handleSend, handleKeyDown, toggleListening
}: ChatInputBarProps) {
  return (
    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-50 via-slate-50 to-transparent">
      <div className="max-w-3xl mx-auto relative shadow-lg rounded-2xl">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isListeningText ? "Mendengarkan..." : "Ketik pesan..."}
          className={`w-full bg-white border border-slate-200 rounded-2xl py-3 pl-4 pr-20 text-sm outline-none focus:outline-none focus:ring-0 resize-none min-h-[48px] overflow-y-auto hide-scrollbar ${
            isListeningText ? 'border-purwa-green/50 bg-purwa-green/5' : 'focus:border-purwa-green'
          }`}
          rows={1}
          disabled={isLoading}
        />
        <div className="absolute right-2 bottom-2 flex items-center gap-1">
          <button
            onClick={toggleListening}
            className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
              isListeningText 
                ? 'bg-red-500 text-white animate-pulse' 
                : 'text-slate-400 hover:text-purwa-green hover:bg-purwa-green/10'
            }`}
          >
            <Mic size={16} />
          </button>
          <button 
            id="ai-send-btn"
            onClick={() => handleSend(input)}
            disabled={!input.trim() || isLoading}
            className="w-8 h-8 bg-purwa-green text-white rounded-xl flex items-center justify-center disabled:opacity-50 disabled:bg-slate-300 transition-colors"
          >
            <Send size={16} className={input.trim() && !isLoading ? 'ml-0.5' : ''} />
          </button>
        </div>
      </div>
    </div>
  );
}
