import React, { useState, useEffect } from 'react';
import AnnouncementBar from './AnnouncementBar';
import Navbar from './Navbar';
import MobileMenu from './MobileMenu';
import SearchModal from './SearchModal';
import CartDrawer from './CartDrawer';
import CountrySelectorModal from './CountrySelectorModal';
import { countries } from '../../data/navigationData';

export default function Header({
  cartItems = [],
  isCartOpen = false,
  setIsCartOpen,
  onUpdateQty,
  onRemoveItem,
  onNavigate,
  currentView = 'home',
  wishlistIds = [],
  onSelectProduct
}) {
  const [selectedCountry, setSelectedCountry] = useState(countries[0]); // Default India
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCountryModalOpen, setIsCountryModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const wishlistCount = wishlistIds.length;

  return (
    <header className="fixed top-0 left-0 w-full z-40 transition-all duration-300">
      {/* 1. Golden Announcement Top Bar */}
      <AnnouncementBar onNavigate={onNavigate} />

      {/* 2. Main Navigation Bar with Logo, Links & Icons */}
      <Navbar
        selectedCountry={selectedCountry}
        onOpenCountryModal={() => setIsCountryModalOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen && setIsCartOpen(true)}
        cartCount={cartItems.reduce((acc, i) => acc + i.qty, 0)}
        wishlistCount={wishlistCount}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        isScrolled={isScrolled}
        onNavigate={onNavigate}
        currentView={currentView}
      />

      {/* 3. Mobile Responsive Drawer Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen && setIsCartOpen(true)}
        cartCount={cartItems.reduce((acc, i) => acc + i.qty, 0)}
        wishlistCount={wishlistCount}
        selectedCountry={selectedCountry}
        onOpenCountryModal={() => setIsCountryModalOpen(true)}
        onNavigate={onNavigate}
      />

      {/* 4. Interactive Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={onNavigate}
        onSelectProduct={onSelectProduct}
      />

      {/* 5. Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen && setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={onUpdateQty}
        onRemoveItem={onRemoveItem}
      />

      {/* 6. Region / Currency Picker Modal */}
      <CountrySelectorModal
        isOpen={isCountryModalOpen}
        onClose={() => setIsCountryModalOpen(false)}
        selectedCountry={selectedCountry}
        onSelectCountry={setSelectedCountry}
      />
    </header>
  );
}
