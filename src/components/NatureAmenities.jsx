import React from 'react';
import { Car, Utensils, Award, Shield, Wifi, Clock } from 'lucide-react';

const iconsGrid = [
  { icon: <Car size={24} />, title: "Valet Parking" },
  { icon: <Utensils size={24} />, title: "Shahi Restaurants" },
  { icon: <Award size={24} />, title: "Palace Event Halls" },
  { icon: <Shield size={24} />, title: "Travel Concierge" },
  { icon: <Wifi size={24} />, title: "Free Mesh Wi-Fi" },
  { icon: <Clock size={24} />, title: "24-hour Royal Butler Service" }
];

export default function NatureAmenities() {
  return (
    <section className="w-full bg-[#f4f6f4]/40 border-y border-slate-200/40 py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-serif text-slate-800 font-bold tracking-tight">Highlights</h2>
          <div className="w-12 h-[1px] bg-[#d98a6c] mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-y-12 gap-x-6">
          {iconsGrid.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center space-y-4 group">
              <div className="text-slate-700 group-hover:text-[#d98a6c] transition-colors duration-300">{item.icon}</div>
              <span className="text-slate-700 font-medium text-xs md:text-sm tracking-wide">{item.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}