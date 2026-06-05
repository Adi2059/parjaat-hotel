import React from 'react';
import { motion } from 'framer-motion';

const premiumRooms = [
  {
    title: "The Emperor Presidential Grid",
    price: "₹75,000",
    img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=800&auto=format&fit=crop",
    tag: "Elite Status",
    desc: "Integrated with intelligent custom atmospheric setups, private smart glass panels, and majestic design layouts."
  },
  {
    title: "Royal Crown Velvet Sanctuary",
    price: "₹52,000",
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800&auto=format&fit=crop",
    tag: "Ultra-Premium",
    desc: "Stunning wide configurations optimized with pure acoustic isolation layers and dynamic sensory dashboards."
  },
  {
    title: "Imperial Himalayan Heritage Suite",
    price: "₹45,000",
    img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800&auto=format&fit=crop",
    tag: "Legacy Choice",
    desc: "Handcrafted traditional woodwork blended with floor-to-ceiling retractable valley view panels."
  },
  {
    title: "Sovereign Shivalik Penthouse",
    price: "₹95,000",
    img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800&auto=format&fit=crop",
    tag: "Top Tier",
    desc: "Perched on the highest deck with a private heated infinity plunge pool and 360° unobstructed range views."
  },
  {
    title: "Vedic Luxury Wellness Villa",
    price: "₹65,000",
    img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
    tag: "Zen Retreat",
    desc: "Engineered for holistic rejuvenation, featuring automated aroma diffusers and a private meditation lawn."
  },
  {
    title: "The Regent Executive Suite",
    price: "₹38,000",
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=800&auto=format&fit=crop",
    tag: "Business Elite",
    desc: "Sleek thermodynamic workstation layout with zero-latency network hubs, optimized for high-net executives."
  }
];

export default function RoyalSuites({ onOpenChat }) {
  return (
    <section id="villas" className="max-w-7xl mx-auto px-6 py-24 text-left">
      <div className="flex flex-col space-y-3 mb-16 border-l-[3px] border-[#c9a054] pl-6">
        <span className="text-[#c9a054] uppercase tracking-[0.5em] text-[10px] font-bold">Bespoke Living Matrix</span>
        <h2 className="text-3xl md:text-5xl font-serif font-light tracking-tight text-white uppercase">
          Sovereign <span className="font-serif italic text-[#c9a054] normal-case">Suites & Villas</span>
        </h2>
      </div>

      {/* 🔮 Perfectly Balanced Grid: 3 columns on PC, 1 on Mobile */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {premiumRooms.map((room, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -8 }}
            className="bg-[#0d1721] border border-slate-800/80 p-6 space-y-5 rounded-sm relative overflow-hidden group shadow-2xl flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="h-56 rounded-sm relative overflow-hidden bg-black">
                <img src={room.img} className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-all duration-700" alt={room.title} />
                <div className="absolute top-3 right-3 bg-[#c9a054] text-[#0d1721] text-[8px] uppercase tracking-widest font-black px-2.5 py-1">
                  {room.tag}
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-lg uppercase tracking-wide text-white min-h-[56px] leading-snug">{room.title}</h3>
                <span className="text-[#c9a054] font-mono text-sm font-bold">{room.price} / Night</span>
                <p className="text-slate-400 text-[11px] font-light leading-relaxed">{room.desc}</p>
              </div>
            </div>
            
            <div className="pt-4 flex justify-between items-center border-t border-slate-800/80 text-[10px] font-mono tracking-widest text-[#c9a054] mt-4">
              <span>ESTATE MATRIX DECK</span>
              <span onClick={onOpenChat} className="underline cursor-pointer text-white hover:text-[#c9a054]">Book via AI</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}