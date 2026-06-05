import React from 'react';
import { motion } from 'framer-motion';

export default function Navbar({ onOpenChat }) {
  return (
    <header className="w-full border-b border-[#c9a054]/20 sticky top-0 z-50 backdrop-blur-xl bg-[#0d1721]/90 shadow-2xl">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center text-left">
        <div className="flex flex-col">
          <span className="font-serif text-2xl md:text-3xl tracking-[0.25em] text-white uppercase font-light">
            PARJAAT <span className="text-[#c9a054] italic font-normal">RESIDENCY</span>
          </span>
          <span className="text-[9px] uppercase tracking-[0.5em] text-slate-400 font-semibold mt-0.5">
            The Sovereign Himalayan Sanctuary
          </span>
        </div>
        
        <nav className="hidden md:flex space-x-8 text-xs uppercase tracking-[0.2em] text-slate-300 font-medium">
          <a href="#villas" className="hover:text-[#c9a054] transition-all duration-300 hover:tracking-widest">Royal Suites</a>
          <a href="#inquiry" className="hover:text-[#c9a054] transition-all duration-300 hover:tracking-widest">Elite Inquiry</a>
          <a href="#location-engine" className="hover:text-[#c9a054] transition-all duration-300 hover:tracking-widest">Digital Pin</a>
        </nav>

        <motion.button 
          whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(201, 160, 84, 0.6)" }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenChat}
          className="bg-[#c9a054] text-[#0d1721] px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] font-extrabold rounded-sm transition-all"
        >
          Instant AI Booking
        </motion.button>
      </div>
    </header>
  );
}