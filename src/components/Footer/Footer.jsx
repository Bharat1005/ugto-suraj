import React from 'react';
import RotatingBrandLogo from '../Common/RotatingBrandLogo';
import { brandInfo } from '../../data/navigationData';

export default function Footer({ onNavigate }) {
  const handleNav = (e, page, category = null) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page, category);
    } else {
      if (page === 'shop') {
        const url = category && category !== 'All Items'
          ? `/shop?category=${encodeURIComponent(category)}`
          : '/shop';
        window.history.pushState({}, '', url);
      } else if (page === 'story') {
        window.history.pushState({}, '', '/pages/about-us');
      } else if (page === 'contact') {
        window.history.pushState({}, '', '/pages/contact');
      }
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <footer className="relative bg-[#BF3B2C] text-white pt-20 sm:pt-24 pb-8 border-t border-white/10 select-none">

      {/* ======================================================== */}
      {/* SIGNATURE STRADDLE BRAND EMBLEM (Exact 50% Out, 50% In)  */}
      {/* Exactly 50% sits outside the footer, 50% inside the footer*/}
      {/* Aligned directly with Column 1 with ample text clearance  */}
      {/* ======================================================== */}
      <div className="absolute top-0 -translate-y-1/2 left-0 right-0 z-30 pointer-events-none">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#BF3B2C] p-2 flex items-center justify-center border-2 border-[#DEAF5D] shadow-xl pointer-events-auto transition-transform hover:scale-105">
            <RotatingBrandLogo
              className="w-16 h-16 sm:w-20 sm:h-20"
              speed="22s"
              rayColor="#F5EAD6"
              centerDiscColor="#BF3B2C"
              uColor="#FFFFFF"
            />
          </div>
        </div>
      </div>

      {/* Main Footer Content Container */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Five Column Layout Matching Reference Image */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-white/15">

          {/* Column 1: Brand Wordmark & Ethos (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-3.5 pt-2 sm:pt-3">
            <div>
              <span className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.16em] text-white block uppercase leading-none">
                UGTO SURAJ
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#F5EAD6]/80 uppercase block font-sans mt-1.5">
                ઊગતો સૂરજ • Men's Cultural Apparel
              </span>
            </div>

            <p className="text-xs text-white/80 leading-relaxed font-light max-w-sm">
              India's folk art, mythology and ancient heritage reborn as everyday heavyweight streetwear.
            </p>
            <p className="text-xs text-[#F5EAD6] font-serif italic">
              "Old art, new morning." (જૂની કળા, નવી સવાર)
            </p>
          </div>

          {/* Column 2: SHOP (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5EAD6]">
              SHOP
            </h4>
            <ul className="space-y-2 text-xs text-white/85 font-light">
              <li>
                <a
                  href="/shop"
                  onClick={(e) => handleNav(e, 'shop', 'All Items')}
                  className="hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  Discover Collections
                </a>
              </li>
              <li>
                <a
                  href="/shop?category=Oversized%20Tees"
                  onClick={(e) => handleNav(e, 'shop', 'Oversized Tees')}
                  className="hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  Oversized Streetwear
                </a>
              </li>
              <li>
                <a
                  href="/shop?category=Round%20Neck%20Tees"
                  onClick={(e) => handleNav(e, 'shop', 'Round Neck Tees')}
                  className="hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  Round Neck Classic
                </a>
              </li>
              <li>
                <a
                  href="/shop?category=Hoodies%20%26%20Sweatshirts"
                  onClick={(e) => handleNav(e, 'shop', 'Hoodies & Sweatshirts')}
                  className="hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  Hoodies & Fleece
                </a>
              </li>
              <li>
                <a
                  href="/shop"
                  onClick={(e) => handleNav(e, 'shop', 'All Items')}
                  className="hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  Shop All Collections
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: ABOUT (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5EAD6]">
              ABOUT
            </h4>
            <ul className="space-y-2 text-xs text-white/85 font-light">
              <li>
                <a
                  href="/pages/about-us"
                  onClick={(e) => handleNav(e, 'story')}
                  className="hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  Founder's Story
                </a>
              </li>
              <li>
                <a
                  href="/pages/about-us#philosophy"
                  onClick={(e) => handleNav(e, 'story')}
                  className="hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  The Craft & Artisans
                </a>
              </li>
              <li>
                <a
                  href="/pages/about-us#heritage"
                  onClick={(e) => handleNav(e, 'story')}
                  className="hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  Ajrakh & Warli Heritage
                </a>
              </li>
              <li>
                <a
                  href="/pages/contact"
                  onClick={(e) => handleNav(e, 'contact')}
                  className="hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="/pages/contact"
                  onClick={(e) => handleNav(e, 'contact')}
                  className="hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  Careers & Collaborations
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: NEED HELP? (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5EAD6]">
              NEED HELP?
            </h4>
            <ul className="space-y-2 text-xs text-white/85 font-light">
              <li>
                <a href="/pages/contact" onClick={(e) => handleNav(e, 'contact')} className="hover:text-white hover:underline transition-colors">
                  Shipping & Delivery
                </a>
              </li>
              <li>
                <a href="/pages/contact" onClick={(e) => handleNav(e, 'contact')} className="hover:text-white hover:underline transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="/pages/contact" onClick={(e) => handleNav(e, 'contact')} className="hover:text-white hover:underline transition-colors">
                  Returns & Exchange
                </a>
              </li>
              <li>
                <a href="/pages/contact" onClick={(e) => handleNav(e, 'contact')} className="hover:text-white hover:underline transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/pages/contact" onClick={(e) => handleNav(e, 'contact')} className="hover:text-white hover:underline transition-colors">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: STAY CONNECTED (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5EAD6]">
              STAY CONNECTED
            </h4>

            <div className="space-y-3 text-xs text-white/85 font-light leading-relaxed">
              <div>
                <span className="block text-white font-medium">For Product Queries & Support:</span>
                <a href="mailto:ugtosuraj@gmail.com" className="text-[#F5EAD6] hover:underline font-mono">ugtosuraj@gmail.com</a>
              </div>

              <div>
                <span className="block text-white font-medium">For Careers & Artisans:</span>
                <a href="mailto:ugtosuraj@gmail.com" className="text-[#F5EAD6] hover:underline font-mono">ugtosuraj@gmail.com</a>
              </div>
            </div>

            {/* Social Media Links (Facebook, Instagram, YouTube) */}
            <div className="flex items-center gap-3 pt-1">
              {/* Facebook */}
              <a
                href={brandInfo?.social?.facebook || "https://facebook.com"}
                target="_blank"
                rel="noreferrer"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white hover:text-[#BF3B2C] text-white flex items-center justify-center transition-all cursor-pointer"
                title="Facebook"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href={brandInfo?.social?.instagram || "https://instagram.com/ugtosuraj_official"}
                target="_blank"
                rel="noreferrer"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white hover:text-[#BF3B2C] text-white flex items-center justify-center transition-all cursor-pointer"
                title="Instagram @ugtosuraj_official"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white hover:text-[#BF3B2C] text-white flex items-center justify-center transition-all cursor-pointer"
                title="YouTube"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Brand Legal Notice */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-white/70 text-[11px] gap-3">
          <p>© {new Date().getFullYear()} UGTO SURAJ · BAVN Enterprises. All Rights Reserved.</p>
          <div className="flex gap-4 text-white/80">
            <a href="/pages/contact" onClick={(e) => handleNav(e, 'contact')} className="hover:text-white transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="/pages/contact" onClick={(e) => handleNav(e, 'contact')} className="hover:text-white transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="/pages/contact" onClick={(e) => handleNav(e, 'contact')} className="hover:text-white transition-colors">Shipping & Returns</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
