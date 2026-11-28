import React, { useState } from 'react';
import { 
  Heart, 
  ShoppingBag, 
  Trash2, 
  ArrowRight, 
  Sparkles, 
  Check, 
  ExternalLink,
  ShieldCheck,
  RotateCcw,
  Plus
} from 'lucide-react';
import InnerPageBanner from '../Common/InnerPageBanner';
import { productsData } from '../../data/productsData';

export default function WishlistPage({
  wishlistIds = [],
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  onNavigateHome,
  onNavigateShop
}) {
  const [selectedSizes, setSelectedSizes] = useState({});
  const [sizeErrors, setSizeErrors] = useState({});
  const [addedItemIds, setAddedItemIds] = useState([]);

  // Resolve product objects from wishlist IDs
  const wishlistedProducts = productsData.filter((p) => wishlistIds.includes(p.id));

  const handleSizeSelect = (productId, size) => {
    setSelectedSizes(prev => ({ ...prev, [productId]: size }));
    if (sizeErrors[productId]) {
      setSizeErrors(prev => ({ ...prev, [productId]: null }));
    }
  };

  const handleMoveToCart = (product) => {
    const size = selectedSizes[product.id] || "M"; // default to M if unselected
    if (onAddToCart) {
      onAddToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        size: size,
        image: product.frontImage,
        qty: 1
      });
      // Visual feedback
      setAddedItemIds(prev => [...prev, product.id]);
      setTimeout(() => {
        setAddedItemIds(prev => prev.filter(id => id !== product.id));
      }, 2000);
    }
  };

  const handleMoveAllToCart = () => {
    if (!onAddToCart) return;
    wishlistedProducts.forEach((product) => {
      const size = selectedSizes[product.id] || "M";
      onAddToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        size: size,
        image: product.frontImage,
        qty: 1
      });
    });
  };

  return (
    <div className="bg-[#FCFAF7] min-h-screen pt-24 sm:pt-28 pb-24 text-neutral-800">

      {/* 0. Top Banner */}
      <InnerPageBanner
        title="My Wishlist"
        description="Your curated vault of Indian cultural streetwear, sacred geometry, and archival oversized silhouettes."
        image="/hero-fashion.jpg"
        alt="Ugto Suraj Wishlist"
      />

      {/* Breadcrumb Navigation Bar */}
      <div className="border-b border-neutral-200/80 bg-white shadow-xs">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <nav className="flex items-center gap-2 text-xs text-neutral-500">
            <button 
              onClick={onNavigateHome} 
              className="hover:text-[#BF3B2C] transition-colors cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-neutral-400">Pages</span>
            <span>/</span>
            <span className="text-neutral-900 font-semibold">Wishlist</span>
          </nav>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#BF3B2C] hidden sm:block">
            {wishlistedProducts.length} {wishlistedProducts.length === 1 ? 'Design' : 'Designs'} Curated · જૂની કળા, નવી સવાર
          </span>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-14">

        {/* Wishlist Header & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="font-serif text-2xl sm:text-3xl text-neutral-900 font-medium">
                Saved Items
              </h1>
              <span className="text-xs bg-[#FAF4EB] text-[#BF3B2C] border border-[#DEAF5D]/40 px-2.5 py-0.5 font-bold rounded-full">
                {wishlistedProducts.length}
              </span>
            </div>
            <p className="text-xs text-neutral-500 mt-1">
              Items saved in your wishlist remain available across sessions.
            </p>
          </div>

          {wishlistedProducts.length > 0 && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onNavigateShop}
                className="inline-flex items-center gap-2 bg-[#BF3B2C] hover:bg-[#992E22] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 transition-colors cursor-pointer shadow-xs"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>Explore Full Vault</span>
              </button>
            </div>
          )}
        </div>

        {/* EMPTY STATE */}
        {wishlistedProducts.length === 0 ? (
          <div className="text-center py-24 sm:py-32 max-w-md mx-auto">
            <div className="w-20 h-20 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-[#BF3B2C] mx-auto mb-6 shadow-sm">
              <Heart className="w-9 h-9 stroke-[1.2]" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-neutral-900 mb-2">
              Your Wishlist is Empty
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed mb-8">
              You haven't saved any cultural streetwear designs yet. Explore our oversized tees, Ajrakh block prints, and mythological legends.
            </p>
            <button
              type="button"
              onClick={onNavigateShop}
              className="inline-flex items-center gap-2 bg-[#BF3B2C] hover:bg-[#992E22] text-white text-xs font-bold uppercase tracking-widest px-8 py-3.5 transition-colors cursor-pointer shadow-sm"
            >
              <span>Explore Collections</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (

          /* PRODUCTS GRID */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 mt-8">
            {wishlistedProducts.map((product) => {
              const currentSize = selectedSizes[product.id] || "M";
              const isAdded = addedItemIds.includes(product.id);

              return (
                <div
                  key={product.id}
                  className="group bg-white border border-neutral-200/90 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 relative"
                >
                  {/* Top Image Container */}
                  <div className="relative aspect-3/4 overflow-hidden bg-neutral-100">
                    <img
                      src={product.frontImage}
                      alt={product.name}
                      onClick={() => onSelectProduct && onSelectProduct(product)}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 cursor-pointer"
                      loading="lazy"
                    />

                    {/* Remove from Wishlist (Trash / Heart Icon) */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-neutral-500 hover:text-red-600 shadow-sm flex items-center justify-center transition-colors cursor-pointer z-10"
                      title="Remove from Wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    {/* Theme World Tag */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1">
                      {product.bestseller && (
                        <span className="bg-black/90 text-white text-[9px] font-bold uppercase tracking-widest px-2 py-0.5">
                          BESTSELLER
                        </span>
                      )}
                      <span className="bg-[#BF3B2C] text-white text-[9px] font-bold uppercase tracking-widest px-2 py-0.5">
                        {product.discount || 'DROP'}
                      </span>
                    </div>

                    {/* Gradient shade */}
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Body Content */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#BF3B2C] block font-semibold">
                        {product.themeWorld}
                      </span>
                      <h3 
                        onClick={() => onSelectProduct && onSelectProduct(product)}
                        className="font-serif text-sm sm:text-base font-normal text-neutral-900 group-hover:text-[#BF3B2C] transition-colors cursor-pointer line-clamp-1"
                      >
                        {product.name}
                      </h3>
                      <p className="text-[11px] text-neutral-500 line-clamp-1 font-light">
                        {product.craft}
                      </p>
                    </div>

                    {/* Sizing & Quick Move to Bag */}
                    <div className="space-y-2.5 pt-3 border-t border-neutral-100">
                      <div>
                        <div className="flex items-center justify-between text-[11px] text-neutral-600 mb-1.5 font-medium">
                          <span>Select Size:</span>
                          <span className="font-mono text-[#BF3B2C]">{currentSize}</span>
                        </div>
                        <div className="grid grid-cols-5 gap-1.5">
                          {["S", "M", "L", "XL", "XXL"].map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => handleSizeSelect(product.id, sz)}
                              className={`py-1 text-[11px] font-mono font-medium border transition-colors cursor-pointer ${
                                currentSize === sz
                                  ? 'border-[#BF3B2C] bg-[#BF3B2C] text-white'
                                  : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                              }`}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* View Artwork & Reserve Early Access */}
                      <button
                        type="button"
                        onClick={() => onSelectProduct && onSelectProduct(product)}
                        className="w-full py-2.5 px-4 text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-xs bg-[#1E1E1E] hover:bg-[#BF3B2C] text-white"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                        <span>View & Reserve Access</span>
                      </button>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* Guarantees Strip */}
        <div className="mt-20 pt-10 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center text-xs text-neutral-600">
          <div className="space-y-1">
            <span className="font-bold text-neutral-900 block uppercase tracking-wider text-[11px]">100% Pure Combed Cotton</span>
            <p className="font-light">Zero synthetics, bio-washed with high-density archival prints.</p>
          </div>
          <div className="space-y-1">
            <span className="font-bold text-neutral-900 block uppercase tracking-wider text-[11px]">Pan-India Express Delivery</span>
            <p className="font-light">Dispatched within 24-48 hours with direct door tracking.</p>
          </div>
          <div className="space-y-1">
            <span className="font-bold text-neutral-900 block uppercase tracking-wider text-[11px]">7-Day Sizing Guarantee</span>
            <p className="font-light">Hassle-free exchanges on all unworn streetwear garments.</p>
          </div>
        </div>

      </div>

    </div>
  );
}
