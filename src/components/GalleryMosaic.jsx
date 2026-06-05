import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Layers } from 'lucide-react';

const mosaicPhotos = [
  { 
    url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=800&auto=format&fit=crop", 
    label: "Imperial Azure Pool Deck", 
    category: "Aquatic Hub",
    span: "md:col-span-2 md:row-span-2 h-[350px] md:h-full" 
  },
  { 
    url: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop", 
    label: "Thermodynamic Wellness Spa", 
    category: "Wellness Deck",
    span: "md:col-span-2 md:row-span-1 h-[220px] md:h-full" 
  },
  { 
    url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop", 
    label: "Michelin Gastronomy Dining", 
    category: "Culinary Core",
    span: "md:col-span-2 md:row-span-1 h-[220px] md:h-full" 
  },
  { 
    url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop", 
    label: "Night Architectural Facade", 
    category: "Exterior Node",
    span: "md:col-span-4 md:row-span-1 h-[250px] md:h-[280px]" 
  }
];

export default function GalleryMosaic() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 text-left">
      <div className="flex flex-col space-y-3 mb-16 border-l-[3px] border-[#c9a054] pl-6">
        <span className="text-[#c9a054] uppercase tracking-[0.5em] text-[10px] font-bold">Visual Blueprints</span>
        <h2 className="text-3xl md:text-5xl font-serif font-light tracking-tight text-white uppercase">
          The Architectural <span className="font-serif italic text-[#c9a054] normal-case">Mosaic</span>
        </h2>
      </div>

      {/* 🔮 Perfectly Balanced Full Grid Matrix Box Setup */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-auto md:h-[700px]">
        {mosaicPhotos.map((photo, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
            className={`${photo.span} relative overflow-hidden group border border-slate-800/60 rounded-sm bg-[#0d1721] shadow-2xl cursor-pointer`}
          >
            <div className="absolute inset-0 border border-transparent group-hover:border-[#c9a054]/40 transition-colors duration-500 z-30 pointer-events-none"></div>

            <img 
              src={photo.url} 
              className="w-full h-full object-cover opacity-50 group-hover:scale-105 group-hover:opacity-75 transition-all duration-700 ease-[0.25,1,0.5,1]" 
              alt={photo.label} 
            />

            <div className="absolute bottom-4 left-4 z-20 group-hover:opacity-0 transition-opacity duration-350 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500 flex items-center gap-1">
              <Layers size={10} /> {photo.category}
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-[#080f16]/95 via-[#080f16]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-6 flex flex-col justify-end z-20">
              <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out space-y-1">
                <span className="text-[9px] font-mono tracking-widest text-[#c9a054] uppercase font-bold flex items-center gap-1">
                  <Eye size={10} /> Live Asset Node Matrix
                </span>
                <h4 className="font-serif text-xl text-white uppercase tracking-wider leading-tight">{photo.label}</h4>
                <p className="text-slate-400 text-[10px] font-light uppercase tracking-widest font-mono">{photo.category}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}