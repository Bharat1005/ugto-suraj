import React, { useState } from 'react';
import { Search, Heart, User, ShoppingBag, Menu, ChevronDown } from 'lucide-react';
import MegaMenuCrafts from './MegaMenuCrafts';
import MegaMenuStory from './MegaMenuStory';
import MegaMenuShop from './MegaMenuShop';
import MegaMenuNewLaunch from './MegaMenuNewLaunch';

export default function Navbar({
  selectedCountry,
  onOpenCountryModal,
  onOpenSearch,
  onOpenCart,
  cartCount,
  wishlistCount,
  onOpenMobileMenu,
  isScrolled = false,
  onNavigate,
  currentView = 'home'
}) {
  const [activeMenu, setActiveMenu] = useState(null);

  const handleMouseEnter = (menuName) => {
    setActiveMenu(menuName);
  };

  const handleMouseLeave = () => {
    setActiveMenu(null);
  };

  // When overlaying video on home: transparent with white text, unless scrolled or menu is hovered or viewing shop/product
  const isSolid = isScrolled || activeMenu !== null || currentView !== 'home';

  return (
    <nav
      className={`relative transition-all duration-300 z-40 ${isSolid
        ? 'bg-white shadow-md border-b border-neutral-100'
        : 'bg-gradient-to-b from-black/85 via-black/45 to-transparent border-transparent'
        }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* LEFT: Mobile Menu Button + UGTO SURAJ Brand Logo */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Mobile Hamburger (visible < 1024px) */}
            <button
              onClick={onOpenMobileMenu}
              className={`lg:hidden p-2 focus:outline-none transition-colors ${isSolid ? 'text-neutral-800 hover:text-black' : 'text-white hover:text-neutral-200'
                }`}
              aria-label="Open mobile menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* UGTO SURAJ Brand Logo with User's SVG */}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate('home');
              }}
              className="flex items-center gap-3.5 group focus:outline-none py-1 cursor-pointer"
              title="UGTO SURAJ — Old art, new morning."
            >
              <div className="relative flex items-center justify-center">
                <img
                  src="/brand-logo.svg"
                  alt="UGTO SURAJ Emblem"
                  className="h-13 sm:h-14 md:h-15 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col">
                <span
                  style={{ fontFamily: "'Google Sans', 'Baloo Bhai 2', sans-serif" }}
                  className={`text-xl sm:text-2xl font-bold tracking-[0.14em] uppercase leading-none transition-colors ${isSolid ? 'text-[#BF3B2C]' : 'text-white drop-shadow'
                    }`}
                >
                  UGTO SURAJ
                </span>
                <span
                  style={{ fontFamily: "'Google Sans', 'Baloo Bhai 2', sans-serif" }}
                  className={`text-[9px] sm:text-[10px] tracking-[0.24em] uppercase mt-1 font-medium ${isSolid ? 'text-neutral-500' : 'text-neutral-200'
                    }`}
                >
                  Old art, new morning.
                </span>
              </div>
            </a>
          </div>

          {/* CENTER: Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8 h-full">

            {/* 1. OUR COLLECTION (Direct Link - No Mega Menu) */}
            <div className="h-full flex items-center relative">
              <button
                onClick={() => {
                  handleMouseLeave();
                  if (onNavigate) onNavigate('shop', 'All Items');
                }}
                className={`text-[12px] font-semibold tracking-[0.12em] uppercase transition-colors h-full flex items-center relative py-6 cursor-pointer ${isSolid
                  ? currentView === 'shop' ? 'text-[#BF3B2C] font-bold' : 'text-neutral-700 hover:text-[#BF3B2C]'
                  : 'text-white/95 hover:text-white drop-shadow-sm'
                  }`}
              >
                <span>OUR COLLECTION</span>
                {currentView === 'shop' && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#BF3B2C] animate-expandWidth" />
                )}
              </button>
            </div>

            {/* 2. INDIAN ART (6-card visual grid) */}
            <div
              className="h-full flex items-center relative"
              onMouseEnter={() => handleMouseEnter('crafts')}
            >
              <button
                onClick={() => {
                  handleMouseLeave();
                  if (onNavigate) onNavigate('shop', 'Folk Art & Village Communities');
                }}
                className={`text-[12px] font-semibold tracking-[0.12em] uppercase transition-colors h-full flex items-center relative py-6 cursor-pointer ${isSolid
                  ? activeMenu === 'crafts' ? 'text-black font-bold' : 'text-neutral-700 hover:text-black'
                  : 'text-white/95 hover:text-white drop-shadow-sm'
                  }`}
              >
                <span>INDIAN ART</span>
                {activeMenu === 'crafts' && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#BF3B2C] animate-expandWidth" />
                )}
              </button>
            </div>

            {/* 4. OUR STORY (Brochure Chapters & Founder's Story) */}
            <div
              className="h-full flex items-center relative"
              onMouseEnter={() => handleMouseEnter('story')}
            >
              <button
                onClick={() => {
                  handleMouseLeave();
                  if (onNavigate) onNavigate('story');
                }}
                className={`text-[12px] font-semibold tracking-[0.12em] uppercase transition-colors h-full flex items-center relative py-6 cursor-pointer ${isSolid
                  ? activeMenu === 'story' || currentView === 'story' ? 'text-[#BF3B2C] font-bold' : 'text-neutral-700 hover:text-black'
                  : currentView === 'story' ? 'text-amber-300 font-bold' : 'text-white/95 hover:text-white drop-shadow-sm'
                  }`}
              >
                <span>OUR STORY</span>
                {(activeMenu === 'story' || currentView === 'story') && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#BF3B2C] animate-expandWidth" />
                )}
              </button>
            </div>

          </div>

          {/* RIGHT: Quick Action Icons */}
          <div className="flex items-center space-x-3 sm:space-x-5">

            {/* Wishlist (Heart Icon) */}
            <button
              onClick={() => {
                if (onNavigate) onNavigate('wishlist');
              }}
              className={`relative p-2 transition-colors cursor-pointer ${isSolid ? 'text-neutral-700 hover:text-[#BF3B2C]' : 'text-white hover:text-neutral-200'
                }`}
              title="View Wishlist"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5 stroke-[1.5]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#BF3B2C] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Search (Magnifying Glass Icon) */}
            <button
              onClick={onOpenSearch}
              className={`p-2 transition-colors cursor-pointer ${isSolid ? 'text-neutral-700 hover:text-black' : 'text-white hover:text-neutral-200'
                }`}
              title="Search"
              aria-label="Search"
            >
              <Search className="w-5 h-5 stroke-[1.5]" />
            </button>

          </div>

        </div>
      </div>

      {/* RENDER ACTIVE MEGA MENUS */}
      {activeMenu === 'crafts' && <MegaMenuCrafts onClose={handleMouseLeave} onNavigate={onNavigate} />}
      {activeMenu === 'story' && <MegaMenuStory onClose={handleMouseLeave} onNavigate={onNavigate} />}
      {activeMenu === 'shop' && <MegaMenuShop onClose={handleMouseLeave} onNavigate={onNavigate} />}
      {activeMenu === 'newLaunch' && <MegaMenuNewLaunch onClose={handleMouseLeave} onNavigate={onNavigate} />}
    </nav>
  );
}
