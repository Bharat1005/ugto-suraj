import React, { useState } from 'react';
import { X, ChevronDown, ChevronRight, Search, Heart, ShoppingBag } from 'lucide-react';
import { indianArtData, storyData, shopData, newLaunchData } from '../../data/navigationData';

export default function MobileMenu({
  isOpen,
  onClose,
  onOpenSearch,
  onOpenCart,
  cartCount,
  wishlistCount,
  selectedCountry,
  onOpenCountryModal,
  onNavigate
}) {
  const [openSection, setOpenSection] = useState(null);

  if (!isOpen) return null;

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const handleMobileNav = (category = "All Items") => {
    onClose();
    if (onNavigate) {
      onNavigate('shop', category);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden bg-black/60 backdrop-blur-xs animate-fadeIn">
      {/* Drawer content */}
      <div className="w-[85%] max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between animate-slideRight overflow-y-auto">

        {/* Top Header */}
        <div>
          <div className="p-4 flex items-center justify-between border-b border-neutral-100 bg-[#FAF4EB]/50">
            <div className="flex items-center gap-2.5">
              <img
                src="/brand-logo.svg"
                alt="UGTO SURAJ Logo"
                className="w-10 h-10 object-contain"
              />
              <div>
                <span 
                  style={{ fontFamily: "'Google Sans', 'Baloo Bhai 2', sans-serif" }}
                  className="text-base font-bold tracking-[0.14em] text-[#BF3B2C] uppercase block leading-none"
                >
                  UGTO SURAJ
                </span>
                <span 
                  style={{ fontFamily: "'Google Sans', 'Baloo Bhai 2', sans-serif" }}
                  className="text-[9.5px] text-neutral-500 tracking-wider block mt-0.5"
                >
                  Old art, new morning.
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-neutral-500 hover:text-black hover:bg-neutral-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search Trigger Button inside Drawer */}
          <div className="p-3.5 border-b border-neutral-100">
            <button
              onClick={() => {
                onClose();
                onOpenSearch();
              }}
              className="w-full flex items-center gap-2.5 bg-neutral-100 hover:bg-neutral-200/70 text-neutral-500 text-xs px-3.5 py-2.5 rounded-sm transition-colors text-left"
            >
              <Search className="w-4 h-4 text-neutral-400" />
              <span>Search Folk art, Mythology, T-shirts...</span>
            </button>
          </div>

          {/* Navigation Accordion List */}
          <div className="p-2 divide-y divide-neutral-100 text-xs font-semibold tracking-[0.08em] uppercase">

            {/* OUR COLLECTION (Direct Link - No Accordion/Mega Menu) */}
            <div>
              <button
                onClick={() => handleMobileNav("All Items")}
                className="w-full flex items-center justify-between py-3 px-3 hover:text-[#BF3B2C] text-neutral-900 font-bold"
              >
                <span>Our Collection</span>
                <ChevronRight className="w-4 h-4 text-neutral-400" />
              </button>
            </div>

            {/* INDIAN ART / THREE WORLDS */}
            <div>
              <button
                onClick={() => toggleSection('crafts')}
                className="w-full flex items-center justify-between py-3 px-3 hover:text-[#BF3B2C] text-neutral-900"
              >
                <span>Indian Artforms</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'crafts' ? 'rotate-180 text-[#BF3B2C]' : 'text-neutral-400'}`} />
              </button>
              {openSection === 'crafts' && (
                <div className="pl-6 pr-3 pb-3 space-y-2 bg-[#FAF4EB]/30 pt-1 text-[11px] normal-case font-normal text-neutral-700">
                  {indianArtData.map((art) => (
                    <button
                      key={art.id}
                      onClick={() => handleMobileNav("All Items")}
                      className="flex items-center justify-between py-1 hover:text-[#BF3B2C] text-left w-full cursor-pointer"
                    >
                      <span>{art.title}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* OUR STORY */}
            <div>
              <button
                onClick={() => toggleSection('story')}
                className="w-full flex items-center justify-between py-3 px-3 hover:text-[#BF3B2C] text-neutral-900"
              >
                <span>Our Story</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'story' ? 'rotate-180 text-[#BF3B2C]' : 'text-neutral-400'}`} />
              </button>
              {openSection === 'story' && (
                <div className="pl-6 pr-3 pb-3 space-y-2 bg-[#FAF4EB]/30 pt-1 text-[11px] normal-case font-normal text-neutral-700">
                  {storyData.links.map((link, idx) => (
                    <a
                      key={idx}
                      href={link.href}
                      onClick={(e) => {
                        onClose();
                        if (link.href.startsWith('/pages/about-us')) {
                          e.preventDefault();
                          if (onNavigate) onNavigate('story');
                        } else if (link.href.startsWith('/pages/contact')) {
                          e.preventDefault();
                          if (onNavigate) onNavigate('contact');
                        }
                      }}
                      className="block py-1 hover:text-[#BF3B2C] cursor-pointer"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Bottom Drawer Actions */}
        <div className="p-4 border-t border-neutral-100 bg-[#FAF4EB]/40 space-y-3">
          {/* Quick link: Wishlist */}
          <div>
            <button
              onClick={() => {
                onClose();
                if (onNavigate) onNavigate('wishlist');
              }}
              className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-white border border-neutral-200 rounded-sm hover:border-[#BF3B2C] text-neutral-700 cursor-pointer text-xs"
            >
              <Heart className="w-3.5 h-3.5 text-[#BF3B2C]" />
              <span>My Wishlist ({wishlistCount})</span>
            </button>
          </div>

          <div className="pt-2 text-center text-[10px] text-neutral-400">
            UGTO SURAJ • Old art, new morning.
          </div>
        </div>

      </div>

      {/* Outside click to close */}
      <div className="flex-1" onClick={onClose} />
    </div>
  );
}
