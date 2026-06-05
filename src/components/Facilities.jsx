import React from 'react';
import { ShieldCheck, Coffee, Wifi, Sparkles, Utensils, KeyRound } from 'lucide-react';

const amenityList = [
  { icon: <Coffee size={24} />, title: "Michelin Sommelier Bar", desc: "Curated world-class vintage roasts and molecular gastronomy items active 24/7." },
  { icon: <ShieldCheck size={24} />, title: "Quantum Security Matrix", desc: "Biometric card locks and completely automated thermal threat analysis frameworks." },
  { icon: <Sparkles size={24} />, title: "Thermodynamic Wellness Spa", desc: "Soothe your senses in customized low-gravity oxygenation relaxation capsules." },
  { icon: <Utensils size={24} />, title: "Private Suite Butler Hub", desc: "A personalized elite concierge assigned to track and execute your custom plans instantly." },
  { icon: <Wifi size={24} />, title: "High-Frequency Gigabit Grid", desc: "Unrestricted, completely secure high-speed internet pipeline coverage globally." },
  { icon: <KeyRound size={24} />, title: "VIP Heliport Access Link", desc: "Exclusive touch-and-go charter landing priority clearings optimized for private flights." }
];

export default function Facilities() {
  return (
    <section className="bg-[#0b131b] w-full py-24 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6 text-left">
        <div className="flex flex-col space-y-3 mb-16 border-l-[3px] border-[#c9a054] pl-6">
          <span className="text-[#c9a054] uppercase tracking-[0.5em] text-[10px] font-bold">Unmatched Offerings</span>
          <h2 className="text-3xl md:text-5xl font-serif font-light tracking-tight text-white uppercase">
            Imperial <span className="font-serif italic text-[#c9a054] normal-case">Facilities & Comforts</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {amenityList.map((item, idx) => (
            <div key={idx} className="bg-[#0d1721] border border-slate-800/40 p-6 rounded-sm space-y-4 hover:border-[#c9a054]/30 transition-all duration-300">
              <div className="text-[#c9a054] bg-[#c9a054]/5 w-fit p-3 rounded-sm border border-[#c9a054]/20">
                {item.icon}
              </div>
              <div className="space-y-1.5">
                <h4 className="font-serif text-lg uppercase tracking-wide text-white">{item.title}</h4>
                <p className="text-slate-400 text-xs font-light leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}