import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ShieldQuestion } from 'lucide-react';

const faqData = [
  { q: "What are the automated standard check-in hours?", a: "Sovereign gate check-in protocol starts at 14:00 hours. Early matrix entry is subject to cloud room synchronization clearance options." },
  { q: "What is the security hold cancellation layout?", a: "Cancellations made inside a 48-hour envelope before transit deployment receive full token restoration with zero systemic charge deductions." },
  { q: "Is the secure vehicle parking structure covered?", a: "Yes, our computational multi-tier basement configuration provides full automated camera tracking networks and isolated luxury spatial configurations." },
  { q: "How does the digital AI Concierge concierge system execute requests?", a: "The Chatbot dashboard connects inputs directly to physical suite butler hubs inside a 15-minute response matrix, minimizing standard latency completely." }
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="bg-[#0b131b] w-full py-24 border-t border-slate-900 text-left">
      {/* 🚀 Expanded grid parameters to maximize container balance */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col space-y-3 mb-16 border-l-[3px] border-[#c9a054] pl-6">
          <span className="text-[#c9a054] uppercase tracking-[0.5em] text-[10px] font-bold">Clear Guidance Rules</span>
          <h2 className="text-3xl md:text-5xl font-serif font-light tracking-tight text-white uppercase">
            Operational <span className="font-serif italic text-[#c9a054] normal-case">Protocols</span>
          </h2>
        </div>

        {/* 🔮 Perfectly Left-aligned Wide Block Configuration */}
        <div className="space-y-4 w-full">
          {faqData.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div key={idx} className="border border-slate-800/80 bg-[#0d1721] rounded-sm overflow-hidden transition-all duration-300 w-full">
                <button 
                  onClick={() => setActiveIndex(isOpen ? null : idx)}
                  className="w-full p-6 flex justify-between items-center text-left gap-4 hover:bg-slate-900/40 transition-colors cursor-pointer"
                >
                  <span className="font-serif text-sm md:text-base uppercase text-slate-200 tracking-wide flex items-center gap-3">
                    <ShieldQuestion size={16} className="text-[#c9a054]/60 shrink-0" /> {faq.q}
                  </span>
                  <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }} className="shrink-0">
                    <ChevronDown size={16} className="text-[#c9a054]" />
                  </motion.div>
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-1 text-slate-400 font-light text-xs md:text-sm leading-relaxed border-t border-slate-900/60 font-sans">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}