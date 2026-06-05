import React from 'react';
import { Star, Quote } from 'lucide-react';

const eliteReviews = [
  { name: "Sovereign Lord Alexander", role: "Global High-Net Equity Investor", text: "The computational room profiles and direct secure automation models surpassed my experiences at Taj London. A true state structure tailored for monarchs." },
  { name: "Dr. Riddhima Sharma", role: "Acoustic System Architect", text: "The complete thermodynamic isolation blocks in the Crown Sanctuary are engineering masterpieces. Flawless luxury layout fused perfectly with location metrics." },
  { name: "H.R.H Prince Vikramaditya", role: "Royal Legacy Trustee", text: "Parjaat Residency defines the next generation of absolute elite sanctuaries. The AI Concierge handled my itinerary changes with flawless computational elegance." }
];

export default function Reviews() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 text-left">
      <div className="flex flex-col space-y-3 mb-16 border-l-[3px] border-[#c9a054] pl-6">
        <span className="text-[#c9a054] uppercase tracking-[0.5em] text-[10px] font-bold">Verified Testimonials</span>
        <h2 className="text-3xl md:text-5xl font-serif font-light tracking-tight text-white uppercase">
          The Monarch <span className="font-serif italic text-[#c9a054] normal-case">Appraisals</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {eliteReviews.map((rev, idx) => (
          <div key={idx} className="bg-gradient-to-b from-[#0d1721] to-[#0a1017] border-l-[2px] border-r border-y border-slate-800 border-l-[#c9a054] p-8 rounded-sm relative flex flex-col justify-between shadow-xl backdrop-blur-md hover:border-[#c9a054]/30 transition-all duration-500">
            <Quote size={32} className="absolute top-6 right-6 text-[#c9a054]/5 pointer-events-none" />
            <div className="space-y-4">
              <div className="flex items-center gap-0.5 text-[#c9a054]">
                {[...Array(5)].map((_, i) => <Star key={i} size={11} fill="#c9a054" className="stroke-[1.5]" />)}
              </div>
              <p className="text-slate-300 text-xs italic font-light leading-relaxed">"{rev.text}"</p>
            </div>
            <div className="pt-5 border-t border-slate-900 mt-6">
              <h5 className="font-serif text-sm uppercase tracking-wider text-white font-medium">{rev.name}</h5>
              <p className="text-[9px] tracking-widest uppercase text-[#c9a054]/80 font-mono mt-1 font-semibold">{rev.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}