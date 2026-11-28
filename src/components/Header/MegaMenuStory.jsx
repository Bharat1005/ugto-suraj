import React from 'react';
import { storyData } from '../../data/navigationData';

export default function MegaMenuStory({ onClose, onNavigate }) {
  const handleLinkClick = (e, href) => {
    e.preventDefault();
    onClose();

    if (href.startsWith('/pages/about-us') || href.startsWith('/story') || href.startsWith('#our-story')) {
      if (onNavigate) {
        onNavigate('story');
      }
      const hash = href.includes('#') ? href.split('#')[1] : null;
      if (hash) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (href.startsWith('/pages/contact') || href.startsWith('/contact') || href.startsWith('#contact')) {
      if (onNavigate) {
        onNavigate('contact');
      }
    } else if (href.startsWith('/shop') || href.startsWith('#shop')) {
      if (onNavigate) {
        onNavigate('shop');
      }
    } else if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = href;
    }
  };

  return (
    <div 
      className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-neutral-100 z-50 animate-fadeIn"
      onMouseLeave={onClose}
    >
      <div className="max-w-[1440px] mx-auto px-8 sm:px-10 py-9">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Clean, Uncluttered Vertical List matching Farida Gupta reference image */}
          <div className="col-span-12 lg:col-span-3">
            <ul className="space-y-4">
              {storyData.links.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-sm font-normal text-neutral-800 hover:text-[#BF3B2C] transition-colors block py-0.5"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: 3 Horizontal Cards matching Farida Gupta reference image */}
          <div className="col-span-12 lg:col-span-9">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {storyData.cards.map((card) => (
                <a
                  key={card.id}
                  href={card.link}
                  onClick={(e) => handleLinkClick(e, card.link)}
                  className="group relative h-56 sm:h-60 rounded-none overflow-hidden bg-neutral-100 block shadow-xs hover:shadow-md transition-all duration-300"
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  
                  {/* Subtle dark bottom gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                  {/* Centered Bottom Label matching reference screenshot */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
                    <span className="text-white text-xs sm:text-[13px] font-bold tracking-[0.16em] uppercase block font-sans drop-shadow-md">
                      {card.title}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
