import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Sparkles, ChevronRight, ChevronLeft } from 'lucide-react';

const premiumHotelSlides = [
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1920&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1920&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1920&auto=format&fit=crop"
];

export default function HeroSlider({ onOpenChat }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % premiumHotelSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-black text-left">
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={premiumHotelSlides[current]}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 0.5, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,15,22,0.1)_0%,rgba(8,15,22,1)_100%)] z-10"></div>
      </div>

      <button onClick={() => setCurrent((current - 1 + premiumHotelSlides.length) % premiumHotelSlides.length)} className="absolute left-6 z-30 text-white/40 hover:text-[#c9a054] transition-all p-2.5 bg-black/40 rounded-full backdrop-blur-md border border-white/10">
        <ChevronLeft size={20} />
      </button>
      <button onClick={() => setCurrent((current + 1) % premiumHotelSlides.length)} className="absolute right-6 z-30 text-white/40 hover:text-[#c9a054] transition-all p-2.5 bg-black/40 rounded-full backdrop-blur-md border border-white/10">
        <ChevronRight size={20} />
      </button>

      <div className="relative z-20 text-center space-y-8 max-w-5xl px-6">
        <div className="flex justify-center items-center gap-1.5 text-[#c9a054]">
          {[...Array(5)].map((_, i) => <Star key={i} size={15} fill="#c9a054" />)}
        </div>

        <h1 className="text-5xl md:text-8xl font-serif text-white uppercase font-extralight tracking-tight leading-none text-center">
          Beyond Hospitality. <br />
          <span className="font-serif italic text-[#c9a054] normal-case tracking-normal">A Pure Dynasty.</span>
        </h1>

        <p className="text-slate-200 font-light max-w-3xl mx-auto text-xs md:text-base tracking-wide leading-relaxed text-center drop-shadow-md">
          Perfected near the grand institutional corridors of Prem Nagar, Dehradun. Engineered with responsive glass-tier frameworks, automated environments, and computational 7-star hosting models.
        </p>

        <div className="pt-6 flex flex-wrap justify-center gap-4">
          <button onClick={onOpenChat} className="bg-[#c9a054] text-[#0d1721] px-8 py-4 text-xs uppercase tracking-[0.2em] font-black hover:bg-white transition-all duration-300 rounded-sm shadow-xl flex items-center gap-2">
            Launch AI Concierge <Sparkles size={14} />
          </button>
          <a href="#inquiry" className="border border-white/60 text-white backdrop-blur-sm px-8 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:border-[#c9a054] hover:text-[#c9a054] transition-all duration-300 rounded-sm">
            Instant Luxury Booking Form
          </a>
        </div>
      </div>
    </section>
  );
}