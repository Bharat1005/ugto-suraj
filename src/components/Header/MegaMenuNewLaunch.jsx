import React from 'react';
import { newLaunchData } from '../../data/navigationData';

export default function MegaMenuNewLaunch({ onClose, onNavigate }) {
  const items = newLaunchData?.items || [];
  const tagline = newLaunchData?.tagline || "WINTER 2026 DROPS";

  const handleLinkClick = (e) => {
    e.preventDefault();
    onClose();
    if (onNavigate) onNavigate('shop');
  };

  return (
    <div 
      className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-neutral-100 z-50 animate-fadeIn"
      onMouseLeave={onClose}
    >
      <div className="max-w-[1440px] mx-auto px-8 py-8">
        <div className="flex items-center justify-between mb-5 border-b border-neutral-100 pb-3">
          <div>
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#BF3B2C] font-bold">
              {tagline}
            </span>
            <h3 className="text-base font-serif font-semibold text-neutral-900">
              Fresh Artisanal Drops & Season Arrivals
            </h3>
          </div>
          <a
            href="#shop"
            onClick={handleLinkClick}
            className="text-xs font-semibold text-neutral-800 hover:text-[#BF3B2C] underline underline-offset-4 tracking-wider uppercase transition-colors cursor-pointer"
          >
            View All New In &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {items.map((item, idx) => (
            <a
              key={idx}
              href="#shop"
              onClick={handleLinkClick}
              className="group relative h-[380px] sm:h-[420px] rounded-sm overflow-hidden bg-neutral-100 block shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
            >
              <img
                src={item.image || "/hero-fashion.jpg"}
                alt={item.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#BF3B2C] transition-colors duration-300 pointer-events-none" />

              <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
                <span className="text-white text-xs sm:text-sm font-bold tracking-[0.14em] uppercase block font-sans drop-shadow">
                  {item.title}
                </span>
                <p className="text-[11px] text-neutral-300 mt-1 line-clamp-1">
                  {item.subtitle}
                </p>
                <span className="inline-block text-[10px] uppercase font-semibold text-[#F5EAD6] tracking-widest mt-2 underline underline-offset-2">
                  Shop Now
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
