import React, { useState, useMemo, useEffect } from 'react';
import {
  Filter,
  ChevronDown,
  SlidersHorizontal,
  X,
  RotateCw,
  Check,
  Sparkles,
  Eye,
  ArrowRight,
  Star,
  ShoppingBag,
  ExternalLink,
  Grid3X3,
  Flame,
  Shirt,
  Heart,
  Search,
  Bell
} from 'lucide-react';
import { productsData, shopFilterCategories, shopFilterWorlds, shopSizes } from '../../data/productsData';
import InnerPageBanner from '../Common/InnerPageBanner';
import NotifyMeModal from '../Common/NotifyMeModal';

export default function ShopPage({
  initialCategory = "All Items",
  initialSearchQuery = "",
  onSelectProduct,
  onAddToCart,
  onNavigateHome,
  onNavigate,
  wishlistIds = [],
  onToggleWishlist
}) {
  const [notifyProduct, setNotifyProduct] = useState(null);
  // Filter States
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || "All Items");
  const [selectedWorld, setSelectedWorld] = useState("All Worlds");
  const [selectedSize, setSelectedSize] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery || "");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Synchronize category and search query from props
  useEffect(() => {
    if (initialCategory) {
      if (shopFilterWorlds.includes(initialCategory)) {
        setSelectedWorld(initialCategory);
        setSelectedCategory("All Items");
      } else {
        setSelectedCategory(initialCategory);
      }
    }
  }, [initialCategory]);

  useEffect(() => {
    if (initialSearchQuery !== undefined) {
      setSearchQuery(initialSearchQuery);
    }
  }, [initialSearchQuery]);

  // Card-specific interactive states
  const [cardImageAngle, setCardImageAngle] = useState({}); // { [productId]: 'front' | 'back' | 'side' }
  const [quickAddProductId, setQuickAddProductId] = useState(null);
  const [selectedQuickAddSize, setSelectedQuickAddSize] = useState({});

  // Category change with URL synchronization
  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (typeof window !== 'undefined') {
      const url = cat === "All Items" ? "/shop" : `/shop?category=${encodeURIComponent(cat)}`;
      window.history.pushState({}, '', url);
    }
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return productsData.filter((item) => {
      // Category / World / Drop Filter
      if (selectedCategory && selectedCategory !== "All Items") {
        if (selectedCategory === "New Drops") {
          const isDrop = item.badge && (item.badge.includes("Drop") || item.badge.includes("Release") || item.badge.includes("Bestseller"));
          if (!isDrop) return false;
        } else if (selectedCategory === "Sale" || selectedCategory === "Offers") {
          if (!item.discount) return false;
        } else if (shopFilterWorlds.includes(selectedCategory)) {
          if (item.world !== selectedCategory) return false;
        } else {
          if (item.category !== selectedCategory) return false;
        }
      }

      // World Filter
      if (selectedWorld && selectedWorld !== "All Worlds") {
        if (item.world !== selectedWorld) return false;
      }

      // Size Filter
      if (selectedSize && selectedSize !== "") {
        if (!item.sizes || !item.sizes.includes(selectedSize)) return false;
      }

      // Search Query Filter
      if (searchQuery && searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase().trim();
        const matchName = item.name && item.name.toLowerCase().includes(q);
        const matchCraft = item.craft && item.craft.toLowerCase().includes(q);
        const matchWorld = item.world && item.world.toLowerCase().includes(q);
        const matchCategory = item.category && item.category.toLowerCase().includes(q);
        const matchQuote = item.story?.quote && item.story.quote.toLowerCase().includes(q);
        if (!matchName && !matchCraft && !matchWorld && !matchCategory && !matchQuote) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      if (sortBy === 'newest') return b.id - a.id;
      return 0; // default featured
    });
  }, [selectedCategory, selectedWorld, selectedSize, sortBy, searchQuery]);

  // Reset all filters
  const handleResetFilters = () => {
    setSelectedCategory("All Items");
    setSelectedWorld("All Worlds");
    setSelectedSize("");
    setSortBy("featured");
    setSearchQuery("");
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/shop');
    }
  };

  const hasActiveFilters = selectedCategory !== "All Items" ||
    selectedWorld !== "All Worlds" ||
    selectedSize !== "" ||
    (searchQuery && searchQuery.trim() !== "");

  // Toggle image angle on card
  const handleToggleAngle = (e, productId, angle) => {
    e.stopPropagation();
    setCardImageAngle(prev => ({ ...prev, [productId]: angle }));
  };

  // Quick Add to Bag handler
  const handleQuickAdd = (e, product) => {
    e.stopPropagation();
    const size = selectedQuickAddSize[product.id] || "L";
    onAddToCart({
      id: product.id,
      name: product.name,
      craft: product.craft,
      price: product.price,
      size: size,
      qty: 1,
      image: product.frontImage
    });
    setQuickAddProductId(null);
  };

  return (
    <div className="bg-[#FAF4EB]/30 min-h-screen pt-24 sm:pt-28 pb-24">

      {/* 0. INNER SPLIT BANNER (Authentic Brand Logo Red #BF3B2C + Cultural Photoshoot) */}
      <InnerPageBanner category={selectedCategory} />

      {/* MAIN BODY: SIDEBAR + PRODUCT GRID */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:mt-8">

        {/* Mobile Filter Toggle (Visible only on mobile devices where sidebar is hidden) */}
        <div className="lg:hidden mb-4 flex items-center justify-between">
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold bg-white border border-neutral-300 rounded-md shadow-xs text-neutral-800 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#BF3B2C]" />
            <span>Filters</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-[#BF3B2C]" />
            )}
          </button>
        </div>

        {/* Active Search Notification Banner */}
        {searchQuery && (
          <div className="mt-4 p-3.5 bg-[#FAF4EB] border border-[#DEAF5D]/60 rounded-sm flex items-center justify-between animate-fadeIn">
            <div className="flex items-center gap-2.5 text-xs text-neutral-800">
              <Search className="w-4 h-4 text-[#BF3B2C] shrink-0" />
              <span>
                Showing results for "<strong className="text-neutral-900 font-semibold">{searchQuery}</strong>"
                <span className="text-neutral-500 ml-1.5">({filteredProducts.length} items found)</span>
              </span>
            </div>
            <button
              onClick={() => {
                setSearchQuery('');
                const url = selectedCategory === 'All Items' ? '/shop' : `/shop?category=${encodeURIComponent(selectedCategory)}`;
                window.history.pushState({}, '', url);
              }}
              className="text-xs font-bold text-[#BF3B2C] hover:underline cursor-pointer ml-3 shrink-0"
            >
              Clear Search (×)
            </button>
          </div>
        )}

        {/* Grid Layout: Desktop Sidebar (Left) + Product Cards Grid (Right) */}
        <div className="flex gap-8 mt-8">

          {/* DESKTOP FILTER SIDEBAR */}
          <aside className="hidden lg:block w-64 shrink-0 space-y-6">
            <div className="bg-white p-5 rounded-sm border border-neutral-200/90 shadow-xs space-y-6">

              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                <span className="font-serif text-sm font-bold tracking-wider text-neutral-900 uppercase">
                  Refine Collection
                </span>
                {hasActiveFilters && (
                  <button
                    onClick={handleResetFilters}
                    className="text-[11px] font-bold text-[#BF3B2C] hover:underline cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* 1. Category Switcher in Sidebar */}
              <div>
                <label className="text-xs font-bold tracking-wider text-neutral-800 uppercase block mb-3">
                  Silhouettes
                </label>
                <div className="space-y-1.5">
                  {shopFilterCategories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleCategoryChange(cat)}
                      className={`w-full text-left text-xs py-1.5 px-2 rounded flex items-center justify-between transition-colors cursor-pointer ${selectedCategory === cat
                        ? 'bg-neutral-900 text-white font-bold'
                        : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                        }`}
                    >
                      <span className="truncate">{cat}</span>
                      {selectedCategory === cat && <Check className="w-3.5 h-3.5 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. The Three Worlds Filter */}
              <div className="pt-4 border-t border-neutral-100">
                <label className="text-xs font-bold tracking-wider text-neutral-800 uppercase block mb-3">
                  Design Worlds
                </label>
                <div className="space-y-1.5">
                  {shopFilterWorlds.map((world) => (
                    <button
                      key={world}
                      onClick={() => setSelectedWorld(world)}
                      className={`w-full text-left text-xs py-1.5 px-2 rounded flex items-center justify-between transition-colors cursor-pointer ${selectedWorld === world
                        ? 'bg-[#FAF4EB] text-[#BF3B2C] font-bold'
                        : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                        }`}
                    >
                      <span className="truncate">{world}</span>
                      {selectedWorld === world && <Check className="w-3.5 h-3.5 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Size Filter */}
              <div className="pt-4 border-t border-neutral-100">
                <label className="text-xs font-bold tracking-wider text-neutral-800 uppercase block mb-3">
                  Select Size
                </label>
                <div className="grid grid-cols-5 gap-1.5">
                  {shopSizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(selectedSize === sz ? "" : sz)}
                      className={`text-xs py-2 text-center rounded font-semibold transition-all border cursor-pointer ${selectedSize === sz
                        ? 'bg-neutral-900 text-white border-neutral-900 shadow-xs'
                        : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
                        }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* 4. Brand Guarantee Callout */}
              <div className="pt-4 border-t border-neutral-100 bg-[#FAF4EB]/60 -mx-5 -mb-5 p-4 rounded-b-sm border-t">
                <div className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-[#DEAF5D]/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#DEAF5D]" />
                  </div>
                  <div className="text-[11px] leading-relaxed text-neutral-700">
                    <strong className="block text-neutral-900 font-semibold mb-0.5">Everyday Streetwear</strong>
                    100% pure combed cotton, high-density screen print, pre-shrunk for effortless daily wear.
                  </div>
                </div>
              </div>

            </div>
          </aside>

          {/* PRODUCT CARDS GRID */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded p-12 text-center border border-neutral-200">
                <p className="text-neutral-500 text-sm mb-4">No artworks match your selected filters in "{selectedCategory}".</p>
                <button
                  onClick={handleResetFilters}
                  className="text-xs uppercase font-bold tracking-wider bg-neutral-900 text-white px-5 py-2.5 rounded hover:bg-black transition-colors cursor-pointer"
                >
                  View All Collections
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const currentAngle = cardImageAngle[product.id] || 'front';

                  // Pick image based on angle toggle
                  let displayImage = product.frontImage;
                  if (currentAngle === 'back') displayImage = product.backImage;
                  if (currentAngle === 'side' && product.sideImage) displayImage = product.sideImage;
                  if (currentAngle === 'walk' && product.backWalkImage) displayImage = product.backWalkImage;

                  const hasBack = !!product.backImage;
                  const hasSide = !!product.sideImage;
                  const hasWalk = !!product.backWalkImage;

                  return (
                    <div
                      key={product.id}
                      onClick={() => onSelectProduct(product)}
                      className="group bg-white border border-neutral-200/90 rounded-sm overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg hover:border-neutral-300 cursor-pointer relative"
                    >
                      {/* Top Visual Badges */}
                      <div className="absolute top-3 left-3 z-20 flex flex-col gap-1 items-start">
                        {product.badge && (
                          <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 bg-black/90 text-white rounded-xs backdrop-blur-xs">
                            {product.badge}
                          </span>
                        )}
                        <span className="text-[9px] font-bold tracking-wider uppercase px-1.5 py-0.5 bg-[#FAF4EB] text-[#BF3B2C] border border-[#DEAF5D]/50 rounded-xs">
                          {product.world.split('&')[0]}
                        </span>
                      </div>

                      {/* Top Right Wishlist Toggle Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onToggleWishlist) onToggleWishlist(product.id);
                        }}
                        className={`absolute top-3 right-3 z-30 w-8 h-8 rounded-full shadow-sm flex items-center justify-center transition-all cursor-pointer ${wishlistIds.includes(product.id)
                          ? 'bg-[#BF3B2C] text-white shadow-md'
                          : 'bg-white/90 hover:bg-white text-neutral-500 hover:text-[#BF3B2C]'
                          }`}
                        title={wishlistIds.includes(product.id) ? "Remove from Wishlist" : "Save to Wishlist"}
                      >
                        <Heart className={`w-4 h-4 ${wishlistIds.includes(product.id) ? 'fill-current' : ''}`} />
                      </button>

                      {/* Image Viewer with Smooth Hover Crossfade to Back/Secondary Image */}
                      <div className="relative aspect-[4/5] bg-[#FBF9F5] overflow-hidden">
                        {/* Primary Front Image */}
                        <img
                          src={product.frontImage}
                          alt={product.name}
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                          loading="lazy"
                          decoding="async"
                        />

                        {/* Secondary Back Image on Hover */}
                        {product.backImage && (
                          <img
                            src={product.backImage}
                            alt={`${product.name} - Back View`}
                            className="absolute inset-0 w-full h-full object-cover object-top opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out scale-100 group-hover:scale-105 pointer-events-none"
                            loading="lazy"
                            decoding="async"
                          />
                        )}
                      </div>

                      {/* Card Content */}
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          {/* Rating and Reviews */}
                          <div className="flex items-center justify-between text-[11px] text-neutral-500 mb-1">
                            <span className="font-mono text-[10px] tracking-wider text-neutral-400">{product.code}</span>
                            <div className="flex items-center gap-1 text-amber-600 font-semibold">
                              <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                              <span>{product.rating}</span>
                              <span className="text-neutral-400">({product.reviewCount})</span>
                            </div>
                          </div>

                          {/* Product Title */}
                          <h3 className="font-serif text-sm font-bold text-neutral-900 group-hover:text-[#BF3B2C] transition-colors leading-snug">
                            {product.name}
                          </h3>

                          {/* Craft & Placements Subtitle */}
                          <p className="text-[11px] text-neutral-500 mt-1 line-clamp-1">
                            {product.craft}
                          </p>

                          {/* Tone / Colorway */}
                          {product.color && (
                            <div className="mt-2 text-[10.5px] text-neutral-500 font-mono flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-[#BF3B2C] shrink-0" />
                              <span className="truncate">{product.color}</span>
                            </div>
                          )}
                        </div>

                        {/* Bottom Row: Quick Notify Me & Single Product View Action */}
                        <div className="pt-3 mt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setNotifyProduct(product);
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF4EB] hover:bg-[#BF3B2C] text-[#BF3B2C] hover:text-white border border-[#BF3B2C]/40 text-[10px] font-bold uppercase tracking-wider rounded-xs transition-colors cursor-pointer"
                            title={`Notify me when ${product.name} becomes available`}
                          >
                            <Bell className="w-3 h-3" />
                            <span>Notify Me</span>
                          </button>

                          <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wider uppercase text-neutral-800 group-hover:text-[#BF3B2C] transition-colors">
                            <span>Details</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Mobile Filters Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end">
          <div className="bg-white w-full max-w-xs h-full p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                <span className="font-serif text-base font-bold text-neutral-900">Filter Collections</span>
                <button onClick={() => setIsMobileFilterOpen(false)} className="cursor-pointer">
                  <X className="w-5 h-5 text-neutral-600" />
                </button>
              </div>

              {/* Silhouettes */}
              <div className="mt-6">
                <label className="text-xs font-bold tracking-wider text-neutral-800 uppercase block mb-3">
                  Silhouettes
                </label>
                <div className="space-y-1.5">
                  {shopFilterCategories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleCategoryChange(cat)}
                      className={`w-full text-left text-xs py-2 px-3 rounded flex items-center justify-between cursor-pointer ${selectedCategory === cat
                        ? 'bg-neutral-900 text-white font-bold'
                        : 'text-neutral-700'
                        }`}
                    >
                      <span>{cat}</span>
                      {selectedCategory === cat && <Check className="w-4 h-4" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Worlds */}
              <div className="mt-6 pt-4 border-t border-neutral-100">
                <label className="text-xs font-bold tracking-wider text-neutral-800 uppercase block mb-3">
                  Design Worlds
                </label>
                <div className="space-y-1.5">
                  {shopFilterWorlds.map((world) => (
                    <button
                      key={world}
                      onClick={() => setSelectedWorld(world)}
                      className={`w-full text-left text-xs py-2 px-3 rounded flex items-center justify-between cursor-pointer ${selectedWorld === world
                        ? 'bg-[#FAF4EB] text-[#BF3B2C] font-bold'
                        : 'text-neutral-700'
                        }`}
                    >
                      <span>{world}</span>
                      {selectedWorld === world && <Check className="w-4 h-4" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mt-6 pt-4 border-t border-neutral-100">
                <label className="text-xs font-bold tracking-wider text-neutral-800 uppercase block mb-3">
                  Size
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {shopSizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(selectedSize === sz ? "" : sz)}
                      className={`text-xs py-2 text-center rounded font-semibold border cursor-pointer ${selectedSize === sz
                        ? 'bg-neutral-900 text-white border-neutral-900'
                        : 'bg-white text-neutral-700 border-neutral-200'
                        }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-neutral-200 flex gap-3">
              <button
                onClick={handleResetFilters}
                className="flex-1 py-2.5 text-xs font-bold border border-neutral-300 rounded text-neutral-800 cursor-pointer"
              >
                Reset
              </button>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-1 py-2.5 text-xs font-bold bg-[#BF3B2C] text-white rounded cursor-pointer"
              >
                Apply ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notify Me Modal for Direct Shop Page Reservation */}
      {notifyProduct && (
        <NotifyMeModal
          isOpen={!!notifyProduct}
          onClose={() => setNotifyProduct(null)}
          product={notifyProduct}
          selectedSize="L"
        />
      )}

    </div>
  );
}
