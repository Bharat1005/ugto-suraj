import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Search, X, TrendingUp, ArrowRight, Sparkles, ShoppingBag } from 'lucide-react';
import { productsData } from '../../data/productsData';

export default function SearchModal({ isOpen, onClose, onNavigate, onSelectProduct }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  // Live real-time search matches
  const liveResults = useMemo(() => {
    if (!query || !query.trim()) return [];
    const q = query.toLowerCase().trim();
    return productsData.filter((item) => {
      const matchName = item.name && item.name.toLowerCase().includes(q);
      const matchCraft = item.craft && item.craft.toLowerCase().includes(q);
      const matchWorld = item.world && item.world.toLowerCase().includes(q);
      const matchCategory = item.category && item.category.toLowerCase().includes(q);
      const matchQuote = item.story?.quote && item.story.quote.toLowerCase().includes(q);
      return matchName || matchCraft || matchWorld || matchCategory || matchQuote;
    });
  }, [query]);

  if (!isOpen) return null;

  const popularSearches = [
    'Oversized Streetwear Tees',
    'Mandala & Ajrakh Heritage',
    'Ramayana Epic Archer',
    'Warli Folk Art',
    'Royal Mayura Peacock',
    'Surya Mandala Solar Disc'
  ];

  const handleSearchSubmit = (searchTerm) => {
    const term = searchTerm || query;
    if (!term || !term.trim()) return;
    onClose();
    if (onNavigate) {
      onNavigate('shop', 'All Items', term.trim());
    } else {
      window.history.pushState({}, '', `/shop?q=${encodeURIComponent(term.trim())}`);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const handleProductClick = (product) => {
    onClose();
    if (onSelectProduct) {
      onSelectProduct(product);
    } else if (onNavigate) {
      onNavigate('product', product);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-start bg-black/70 backdrop-blur-xs animate-fadeIn">
      {/* Search Container */}
      <div className="w-full bg-white border-b border-neutral-200 shadow-2xl pt-6 pb-8 px-4 sm:px-8 max-h-[85vh] overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          
          {/* Header Row */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-400">
              Search UGTO SURAJ Cultural Collections
            </span>
            <button
              onClick={onClose}
              className="p-1.5 text-neutral-500 hover:text-black rounded-full hover:bg-neutral-100 transition-colors cursor-pointer"
              title="Close Search (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search Input Box with Submit Action */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSearchSubmit(query);
            }}
            className="relative flex items-center border-b-2 border-neutral-800 focus-within:border-[#BF3B2C] transition-colors pb-2"
          >
            <Search className="w-5 h-5 text-neutral-400 mr-3 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by Artform, Silhouette, or Legend (e.g. Mandala, Warli, Ramayana)..."
              className="w-full bg-transparent text-sm sm:text-base text-neutral-900 placeholder-neutral-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs text-neutral-400 hover:text-neutral-700 px-2 cursor-pointer shrink-0"
              >
                Clear
              </button>
            )}
            <button
              type="submit"
              className="ml-2 bg-[#BF3B2C] hover:bg-[#992E22] text-white text-xs font-bold uppercase tracking-wider px-4 py-2 transition-colors cursor-pointer shrink-0"
            >
              Search
            </button>
          </form>

          {/* Trending searches pills (Shown when query is empty or minimal) */}
          {!query && (
            <div className="mt-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                <TrendingUp className="w-3.5 h-3.5 text-[#BF3B2C]" />
                <span>Trending Searches</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSearchSubmit(term)}
                    className="text-xs px-3.5 py-1.5 rounded-full border border-neutral-200 hover:border-[#BF3B2C] hover:bg-[#FAF4EB] text-neutral-700 hover:text-[#BF3B2C] transition-all cursor-pointer font-sans"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* LIVE SEARCH RESULTS PREVIEW */}
          {query.trim() && (
            <div className="mt-6 pt-5 border-t border-neutral-100">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-neutral-600">
                  {liveResults.length} {liveResults.length === 1 ? 'result' : 'results'} found for "<strong className="text-neutral-900 font-semibold">{query}</strong>"
                </span>
                {liveResults.length > 0 && (
                  <button
                    type="button"
                    onClick={() => handleSearchSubmit(query)}
                    className="text-xs font-semibold text-[#BF3B2C] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>View all in shop</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {liveResults.length === 0 ? (
                <div className="py-8 text-center text-neutral-500 space-y-2">
                  <p className="text-sm">No cultural garments matched "{query}".</p>
                  <p className="text-xs text-neutral-400">Try searching for "Mandala", "Warli", "Oversized", "Ajrakh", or "Ramayana".</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {liveResults.slice(0, 6).map((product) => (
                    <div
                      key={product.id}
                      onClick={() => handleProductClick(product)}
                      className="group p-2.5 bg-[#FCFAF7] hover:bg-[#FAF4EB] border border-neutral-200/80 hover:border-[#BF3B2C]/50 transition-all flex items-center gap-3 cursor-pointer"
                    >
                      <img
                        src={product.frontImage}
                        alt={product.name}
                        className="w-14 h-18 object-cover rounded-none shrink-0 bg-neutral-200"
                        loading="lazy"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#BF3B2C] block font-semibold truncate">
                          {product.themeWorld}
                        </span>
                        <h4 className="text-xs font-serif font-medium text-neutral-900 group-hover:text-[#BF3B2C] transition-colors truncate">
                          {product.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] font-mono uppercase text-[#BF3B2C] font-semibold">
                            Opening Soon
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#BF3B2C] group-hover:translate-x-0.5 transition-all shrink-0 mr-1" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      {/* Outside click to close */}
      <div className="flex-1" onClick={onClose} />
    </div>
  );
}
