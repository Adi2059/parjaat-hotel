import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ShieldCheck, Mail, Phone, ExternalLink } from 'lucide-react';

import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import RoyalSuites from './components/RoyalSuites';
import Facilities from './components/Facilities'; 
import LocalExperience from './components/LocalExperience'; // 👈 Added
import GalleryMosaic from './components/GalleryMosaic';   // 👈 Added
import Reviews from './components/Reviews';       
import FaqSection from './components/FaqSection';         // 👈 Added
import InquiryForm from './components/InquiryForm';
import MapEngine from './components/MapEngine';
import Chatbot from './components/Chatbot';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', text: 'Welcome to Parjaat Residency. I am your Royal AI Concierge. Would you like to check suite availability?' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isBookingDone, setIsBookingDone] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 2500); 
    return () => clearTimeout(timeout);
  }, []);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg = { id: messages.length + 1, sender: 'user', text: inputMessage };
    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');

    setTimeout(() => {
      let aiText = "Connecting you to our premium lounge registry desk...";
      if (inputMessage.toLowerCase().includes('book') || inputMessage.toLowerCase().includes('room')) {
        aiText = "Excellent choice. Type 'CONFIRM' to finalize your royal hold.";
      } else if (inputMessage.toLowerCase().includes('confirm')) {
        aiText = "Transaction authorized. Token generated safely under #PR-2026.";
        setIsBookingDone(true);
      }
      setMessages(prev => [...prev, { id: prev.length + 1, sender: 'ai', text: aiText }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#080f16] text-[#e2e8f0] font-sans selection:bg-[#c9a054] selection:text-white overflow-x-hidden relative">
      
      {/* 🔮 OVERLAY SLIDING PRELOADER (Zero-Flicker Curtain Engine) */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="preloader"
            initial={{ y: 0 }}
            exit={{ 
              y: "-100%",
              transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } 
            }}
            className="fixed inset-0 bg-[#080f16] z-[9999] flex flex-col justify-center items-center pointer-events-auto"
          >
            <motion.div
              initial={{ letterSpacing: "0.05em", opacity: 0, scale: 0.95 }}
              animate={{ letterSpacing: "0.35em", opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="text-center space-y-4"
            >
              <h2 className="font-serif text-3xl md:text-5xl text-white font-extralight tracking-widest uppercase">
                PARJAAT <span className="text-[#c9a054] italic font-normal">RESIDENCY</span>
              </h2>
              <motion.div 
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "70px", opacity: 0.6 }}
                transition={{ delay: 0.5, duration: 1, ease: "easeInOut" }}
                className="h-[1px] bg-[#c9a054] mx-auto"
              ></motion.div>
              <p className="text-[9px] uppercase tracking-[0.6em] text-[#c9a054]/80 font-mono font-semibold animate-pulse">
                ENGAGING SECURE CORE DATA NODE...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🚀 FIXED CONTINUOUS MAIN MAIN RENDER NODE */}
      <main className="w-full h-full min-h-screen block relative">
        <Navbar onOpenChat={() => setIsChatOpen(true)} />
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={loading ? {} : { opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full block"
        >
          <HeroSlider onOpenChat={() => setIsChatOpen(true)} />
        </motion.div>

        <RoyalSuites onOpenChat={() => setIsChatOpen(true)} />
        <Facilities /> 
        <LocalExperience /> {/* 👈 Integrated */}
        <GalleryMosaic />   {/* 👈 Integrated */}
        <Reviews />
        <FaqSection />      {/* 👈 Integrated */}
        <InquiryForm />
        <MapEngine />
        
        <Chatbot 
          isOpen={isChatOpen} 
          setIsOpen={setIsChatOpen} 
          messages={messages} 
          inputMessage={inputMessage} 
          setInputMessage={setInputMessage} 
          handleSendMessage={handleSendMessage} 
          isBookingDone={isBookingDone} 
        />
        
        <footer className="w-full bg-[#04090e] border-t border-slate-900 pt-20 pb-12 font-sans text-left text-xs text-slate-400">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            
            <div className="space-y-4">
              <h4 className="font-serif text-xl tracking-[0.2em] text-white uppercase font-light">
                PARJAAT <span className="text-[#c9a054] italic font-normal">RESIDENCY</span>
              </h4>
              <p className="text-slate-500 text-[11px] font-light leading-relaxed">
                Setting the global blueprint for sovereign Himalayan hospitality. Engineered with ultra-high fidelity systems and bespoke elite room structures.
              </p>
            </div>

            <div className="space-y-4">
              <h5 className="text-[#c9a054] uppercase tracking-widest font-mono font-bold text-[10px]">Sanctuary Sectors</h5>
              <ul className="space-y-2.5 font-light text-[11px]">
                <li><a href="#villas" className="hover:text-white transition-colors flex items-center gap-1">Royal Living Hubs <ExternalLink size={10} className="text-slate-600" /></a></li>
                <li><a href="#inquiry" className="hover:text-white transition-colors">Elite Inquiry Registry</a></li>
                <li><a href="#location-engine" className="hover:text-white transition-colors">Digital Location Node</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h5 className="text-[#c9a054] uppercase tracking-widest font-mono font-bold text-[10px]">Direct Coordinates</h5>
              <ul className="space-y-3 font-light text-[11px] text-slate-400">
                <li className="flex items-center gap-2">
                  <Phone size={12} className="text-[#c9a054]" /> <span>+91 70043 XXXXX</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={12} className="text-[#c9a054]" /> <span>concierge@parjaatresidency.com</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h5 className="text-[#c9a054] uppercase tracking-widest font-mono font-bold text-[10px]">Head Office Node</h5>
              <p className="font-mono text-[11px] text-slate-500 leading-relaxed flex gap-2">
                <MapPin size={14} className="text-[#c9a054] shrink-0 mt-0.5" />
                Hotel Parjaat Residency,<br />
                Tyagi Market, Prem Nagar,<br />
                Dehradun, UK 248007
              </p>
            </div>

          </div>

          <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-900/60 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-slate-600 font-light">
            <p>© 2026 Parjaat Luxury Group. All Rights Reserved.</p>
            <div className="flex items-center gap-4 font-mono text-[10px] text-slate-500">
              <span className="flex items-center gap-1"><ShieldCheck size={12} className="text-[#c9a054]" /> SSL Core Secured</span>
              <span>v4.0.2-Stable Build</span>
            </div>
          </div>
        </footer>
      </main>

    </div>
  );
}