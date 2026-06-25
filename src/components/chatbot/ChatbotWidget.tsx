import { MessageSquare, X, Bot, Send } from 'lucide-react';
import { useChatbot } from '../../hooks/useChatbot';

export default function ChatbotWidget() {
  const { isChatOpen, setIsChatOpen, chatMessages, chatInput, setChatInput, isTyping, handleSendMessage } = useChatbot();

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {isChatOpen && (
        <div className="w-80 sm:w-96 bg-zinc-900 border border-white/15 rounded-2xl shadow-2xl overflow-hidden mb-4 animate-in slide-in-from-bottom-5 flex flex-col h-[450px]">
          <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-sm font-bold text-white uppercase">JoyAI Assistant</div>
                <div className="text-[10px] text-pink-200">System Online</div>
              </div>
            </div>
            <button onClick={() => setIsChatOpen(false)} className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-sm bg-black/40">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-3 rounded-xl max-w-[80%] leading-relaxed ${
                  msg.role === 'user' ? 'bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-pink-100 border border-pink-500/30' : 'bg-zinc-800 text-slate-200 border border-white/5'
                }`}>{msg.text}</div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-zinc-800 text-slate-400 p-4 rounded-xl border border-white/5 flex gap-1.5 items-center">
                  <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                  <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSendMessage} className="p-4 bg-zinc-950 border-t border-white/10 flex gap-2">
            <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask about pricing or hooks..."
              className="flex-1 bg-zinc-900 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pink-500 placeholder:text-slate-500" />
            <button type="submit"
              className="p-2.5 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg text-white hover:opacity-90 transition-all duration-300 hover:scale-105 active:scale-95">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      <button onClick={() => setIsChatOpen(!isChatOpen)}
        className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 hover:shadow-pink-500/50 relative group">
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
        <MessageSquare className="w-7 h-7 text-white relative z-10" />
      </button>
    </div>
  );
}
