import React, { useState, useEffect } from 'react';
import { Mail, MapPin, Phone, MessageSquare } from 'lucide-react';

export default function Footer() {
  // Enquiry Form Component Local Reactive States
  const [formData, setFormData] = useState({ name: '', email: '', mobile: '', captchaAnswer: '' });
  const [captchaNum, setCaptchaNum] = useState({ a: 8, b: 3 });
  const [statusMessage, setStatusMessage] = useState({ text: '', type: '' });

  // Captcha Generator Function
  const generateRandomCaptcha = () => {
    const num1 = Math.floor(Math.random() * 9) + 1;
    const num2 = Math.floor(Math.random() * 9) + 1;
    setCaptchaNum({ a: num1, b: num2 });
    setFormData((prev) => ({ ...prev, captchaAnswer: '' }));
  };

  // Run dynamic generation once on system load
  useEffect(() => {
    generateRandomCaptcha();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmission = (e) => {
    e.preventDefault();
    const expectedSum = captchaNum.a + captchaNum.b;

    if (parseInt(formData.captchaAnswer, 10) !== expectedSum) {
      setStatusMessage({ text: "Incorrect Captcha Calculation. Try again.", type: "error" });
      generateRandomCaptcha();
      return;
    }

    // Success Logic Simulation
    setStatusMessage({ text: "Thank you! Your royal inquiry has been recorded.", type: "success" });
    setFormData({ name: '', email: '', mobile: '', captchaAnswer: '' });
    generateRandomCaptcha();
  };

  return (
    <footer className="bg-[#1e293b] text-slate-300 pt-16 pb-8 px-6 md:px-16 relative z-20 border-t border-slate-800 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
        
        {/* BLOCK 1: BRAND IDENTITY MANIFESTO (3 Columns) */}
        <div className="md:col-span-3 flex flex-col items-start text-left space-y-4">
          <div className="flex flex-col">
            <h3 className="font-serif text-xl md:text-2xl tracking-[0.2em] text-white font-bold leading-none">
              AAR RESORT
            </h3>
            <span className="text-[8px] tracking-[0.3em] text-[#d98a6c] font-black uppercase mt-1.5 block">
              & SPA • PONDHA
            </span>
          </div>
          <p className="text-xs text-slate-400 font-light leading-relaxed">
            AAR Resort & Spa, Pondha, Uttarakhand is a Luxurious Resort with one of its kind environment arrangement and a perfect setup to rejuvenate your body, mind and soul.
          </p>
        </div>

        {/* BLOCK 2: NAVIGATION CHANNELS LINKS (2 Columns) */}
        <div className="md:col-span-2 flex flex-col items-start text-left space-y-4 md:pl-4">
          <h4 className="text-white text-xs font-bold uppercase tracking-widest border-b border-[#d98a6c] pb-1">
            Links
          </h4>
          <ul className="space-y-2.5 text-xs font-light text-slate-400">
            <li><a href="#" className="hover:text-[#d98a6c] transition-colors">The Resort</a></li>
            <li><a href="#suites" className="hover:text-[#d98a6c] transition-colors">Accommodation</a></li>
            <li><a href="#" className="hover:text-[#d98a6c] transition-colors">Experience</a></li>
            <li><a href="#" className="hover:text-[#d98a6c] transition-colors">Meeting & Events</a></li>
          </ul>
        </div>

        {/* BLOCK 3: EXPLICIT CORPORATE CONTACT MATRICES (3 Columns) */}
        <div className="md:col-span-3 flex flex-col items-start text-left space-y-4">
          <h4 className="text-white text-xs font-bold uppercase tracking-widest border-b border-[#d98a6c] pb-1">
            Contact Us
          </h4>
          <ul className="space-y-4 text-xs font-light w-full text-slate-400">
            <li className="flex items-start gap-2.5">
              <MapPin size={15} className="text-[#d98a6c] shrink-0 mt-0.5" />
              <span>
                Pondha Road, Near Dehradun Hills,<br />
                Pondha, Uttarakhand
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={14} className="text-[#d98a6c] shrink-0" />
              <div className="flex flex-col">
                <a href="tel:+919997038038" className="hover:text-white">Tel. : +91-9997038038</a>
                <a href="tel:+919997038048" className="hover:text-white mt-0.5">Mob. : +91-9997038048</a>
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={14} className="text-[#d98a6c] shrink-0" />
              <a href="mailto:marketing.avatara@gmail.com" className="hover:text-white break-all">
                info@aarhotels.com
              </a>
            </li>
          </ul>
        </div>

        {/* BLOCK 4: STAY IN TOUCH - ADVANCED ENQUIRY ENGINE (4 Columns) */}
        <div className="md:col-span-4 flex flex-col items-start text-left space-y-4">
          <h4 className="text-white text-xs font-bold uppercase tracking-widest border-b border-[#d98a6c] pb-1">
            Stay In Touch
          </h4>
          
          <form onSubmit={handleFormSubmission} className="w-full space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Name" 
                required
                className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#d98a6c]"
              />
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Email" 
                required
                className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#d98a6c]"
              />
            </div>
            
            <input 
              type="tel" 
              name="mobile"
              value={formData.mobile}
              onChange={handleInputChange}
              placeholder="Mobile" 
              required
              className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#d98a6c]"
            />

            {/* Live Captcha Processing Engine */}
            <div className="flex items-center gap-3">
              <div className="bg-slate-900 border border-slate-700 px-3 py-1.5 rounded text-xs text-slate-300 font-mono tracking-wider select-none">
                {captchaNum.a} + {captchaNum.b} =
              </div>
              <input 
                type="number" 
                name="captchaAnswer"
                value={formData.captchaAnswer}
                onChange={handleInputChange}
                placeholder="?" 
                required
                className="w-16 bg-slate-800 border border-slate-700 rounded p-2 text-xs text-white text-center focus:outline-none focus:border-[#d98a6c] font-mono"
              />
              <button 
                type="submit"
                className="flex-1 bg-slate-950 hover:bg-[#d98a6c] text-white hover:text-slate-950 border border-slate-700 hover:border-transparent font-medium tracking-widest text-[10px] uppercase p-2 rounded transition-all duration-300"
              >
                Submit
              </button>
            </div>

            {/* Dynamic Real-Time Feedback Alerts Area */}
            {statusMessage.text && (
              <p className={`text-[11px] font-medium pt-1 ${statusMessage.type === 'success' ? 'text-emerald-400' : 'text-rose-400'}`}>
                {statusMessage.text}
              </p>
            )}
          </form>
        </div>

      </div>

      {/* FOOTER CORE BASE MATTE LAYER */}
      <div className="max-w-7xl mx-auto pt-6 text-center">
        <p className="text-[10px] uppercase tracking-widest text-slate-500">
          Copyright © 2026 AAR Resort & Spa. Developed in Line with Premium 20x Luxury Standard Frameworks.
        </p>
      </div>
    </footer>
  );
}