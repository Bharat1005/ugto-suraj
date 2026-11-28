import React from 'react';
import { indianArtData } from '../../data/navigationData';

export default function MegaMenuCrafts({ onClose, onNavigate }) {
  const handleArtClick = (e, artTitle) => {
    e.preventDefault();
    onClose();
    if (onNavigate) {
      onNavigate('shop');
    }
  };

  return (
    <div 
      className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-neutral-100 z-50 animate-fadeIn"
      onMouseLeave={onClose}
    >
      <div className="max-w-[1440px] mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#BF3B2C] font-semibold">
              India's Timeless Art Traditions on Wearable Canvases
            </h3>
            <p className="text-neutral-500 text-xs mt-0.5">
              Ancient geometric constellations, Sanskrit scriptures, and folk storytelling translated into men's T-shirt designs
            </p>
          </div>
          <button 
            onClick={(e) => handleArtClick(e, "All")}
            className="text-xs font-semibold text-neutral-800 hover:text-[#BF3B2C] underline underline-offset-4 tracking-wider uppercase transition-colors cursor-pointer"
          >
            Explore All Collections &rarr;
          </button>
        </div>

        {/* 6 Cards Grid matching user screenshot */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {indianArtData.map((art) => (
            <div
              key={art.id}
              onClick={(e) => handleArtClick(e, art.title)}
              className="group relative h-72 sm:h-80 overflow-hidden rounded-sm bg-neutral-100 block shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
            >
              <img
                src={art.image}
                alt={art.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              
              {/* Subtle top light gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

              {/* Hover color accent border */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#BF3B2C] transition-colors duration-300 pointer-events-none" />

              {/* Bottom Title Overlay matching screenshot */}
              <div className="absolute bottom-0 left-0 right-0 p-3.5 text-center flex flex-col items-center justify-end">
                <span className="text-white text-[11px] sm:text-xs font-bold tracking-[0.12em] uppercase leading-tight font-sans drop-shadow-md">
                  {art.title}
                </span>
                <span className="text-[10px] text-neutral-300 mt-1 line-clamp-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {art.subtitle}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
