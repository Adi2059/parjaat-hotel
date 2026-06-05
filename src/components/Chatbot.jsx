import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Sparkles, Send, CheckCircle } from 'lucide-react';

export default function Chatbot({ isOpen, setIsOpen, messages, inputMessage, setInputMessage, handleSendMessage, isBookingDone }) {
  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setIsOpen(!isOpen)} className="bg-[#c9a054] text-[#0d1721] p-4 rounded-full shadow-2xl flex items-center justify-center border border-white/20">
          {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: 100, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 100, scale: 0.9 }} className="fixed bottom-24 right-6 w-[360px] md:w-[400px] h-[500px] bg-[#0d1721] border border-[#c9a054]/40 rounded-sm shadow-2xl z-50 flex flex-col overflow-hidden backdrop-blur-xl">
            <div className="bg-[#0a1118] p-4 border-b border-[#c9a054]/20 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs uppercase tracking-widest font-serif font-bold text-white">PARJAAT AI CONCIERGE</span>
              </div>
              <Sparkles size={14} className="text-[#c9a054]" />
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 text-left text-xs font-light">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-sm leading-relaxed ${msg.sender === 'user' ? 'bg-[#c9a054] text-[#0d1721] font-medium' : 'bg-[#16222f] border border-slate-800 text-slate-300'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isBookingDone && (
                <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="p-3 bg-emerald-950/40 border border-emerald-500/40 rounded-sm flex items-center gap-2 text-emerald-400 font-mono text-[11px]">
                  <CheckCircle size={14} /> SYSTEM: Booking Lock Token Finalized.
                </motion.div>
              )}
            </div>

            <form onSubmit={handleSendMessage} className="p-3 bg-[#0a1118] border-t border-slate-800 flex gap-2">
              <input type="text" value={inputMessage} onChange={(e) => setInputMessage(e.target.value)} placeholder="Type 'Book Suite' or 'Confirm'..." className="flex-1 bg-[#16222f] border border-slate-700/60 rounded-sm px-3 py-2 text-xs focus:outline-none focus:border-[#c9a054] text-white" />
              <button type="submit" className="bg-[#c9a054] text-[#0d1721] px-3 py-2 rounded-sm hover:bg-white transition-all"><Send size={14} /></button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}