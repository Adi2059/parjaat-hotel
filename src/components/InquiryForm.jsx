import React, { useState } from 'react';
import { Calendar, User, Sparkles } from 'lucide-react';

export default function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="inquiry" className="max-w-4xl mx-auto px-6 py-16 text-left">
      <div className="bg-[#0d1721] border border-[#c9a054]/30 p-8 md:p-12 rounded-sm shadow-2xl relative">
        <div className="absolute top-0 right-12 transform -translate-y-1/2 bg-[#c9a054] text-[#0d1721] text-[9px] font-mono tracking-widest font-black uppercase px-4 py-1.5 rounded-sm">
          Secured Protocol Node
        </div>
        
        <h3 className="font-serif text-3xl text-white uppercase tracking-wide mb-2">
          Elite Suite <span className="font-serif italic text-[#c9a054] normal-case">Inquiry Registry</span>
        </h3>
        <p className="text-slate-400 text-xs font-light mb-8 max-w-xl">
          Submit your coordinates below. Our high-frequency hospitality desk will initialize contact via telephone or encrypted channel inside 15 computational minutes.
        </p>

        {submitted ? (
          <div className="p-6 bg-[#16222f] border border-[#c9a054]/50 rounded-sm text-center text-sm text-[#c9a054] font-mono">
            ✨ INQUIRY DISPATCHED: Priority slot token locked under registry index #PR-2026.
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-white">
            <div className="flex flex-col gap-2">
              <label className="uppercase tracking-widest text-slate-400 font-bold text-[10px]">Imperial Sovereign Name</label>
              <div className="relative">
                <input required type="text" placeholder="e.g. Dilkhush Kumar" className="w-full bg-[#16222f] border border-slate-800 rounded-sm p-3.5 focus:outline-none focus:border-[#c9a054] pl-10" />
                <User size={14} className="absolute left-3.5 top-4 text-slate-500" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="uppercase tracking-widest text-slate-400 font-bold text-[10px]">Secure Direct Contact</label>
              <div className="relative">
                <input required type="tel" placeholder="+91 XXXXX XXXXX" className="w-full bg-[#16222f] border border-slate-800 rounded-sm p-3.5 focus:outline-none focus:border-[#c9a054] pl-10" />
                <span className="absolute left-3.5 top-3.5 text-xs text-slate-500 font-bold font-mono">📞</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="uppercase tracking-widest text-slate-400 font-bold text-[10px]">Arrival Matrix Date</label>
              <div className="relative">
                <input required type="date" className="w-full bg-[#16222f] border border-slate-800 rounded-sm p-3.5 focus:outline-none focus:border-[#c9a054] pl-10 text-slate-400" />
                <Calendar size={14} className="absolute left-3.5 top-4 text-slate-500" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="uppercase tracking-widest text-slate-400 font-bold text-[10px]">Select Target Sanctuary Hub</label>
              <select className="w-full bg-[#16222f] border border-slate-800 rounded-sm p-3.5 focus:outline-none focus:border-[#c9a054] text-slate-400">
                <option>The Emperor Presidential Grid</option>
                <option>Royal Crown Velvet Sanctuary</option>
              </select>
            </div>

            <button type="submit" className="md:col-span-2 mt-4 bg-[#c9a054] text-[#0d1721] p-4 text-xs uppercase tracking-[0.2em] font-black hover:bg-white transition-all duration-300 flex justify-center items-center gap-2">
              Transmit Encrypted Registry Request <Sparkles size={14} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}