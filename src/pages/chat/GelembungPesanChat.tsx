import { Bot, User } from 'lucide-react';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { Message } from '../../contexts/AiContext';

export function GelembungPesanChat({ msg }: { msg: Message }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 max-w-[85%] md:max-w-[70%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
    >
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1 ${
        msg.role === 'user' ? 'bg-slate-200 text-slate-600' : 'bg-purwa-blue text-white'
      }`}>
        {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
      </div>
      <div className={`p-3 md:p-4 rounded-2xl flex-1 ${
        msg.role === 'user' 
          ? 'bg-purwa-green text-white rounded-tr-sm' 
          : 'bg-white border border-slate-100 shadow-sm text-slate-700 rounded-tl-sm'
      }`}>
        {msg.role === 'user' ? (
          <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.text}</p>
        ) : (
          <div className="text-sm prose prose-sm max-w-none prose-p:leading-relaxed prose-a:text-purwa-blue">
            <ReactMarkdown>{msg.text}</ReactMarkdown>
          </div>
        )}
      </div>
    </motion.div>
  );
}
