import React from 'react';
import { shopData } from '../../data/navigationData';

export default function MegaMenuShop({ onClose, onNavigate }) {
  const featured = shopData?.featured || shopData?.featuredCard || {
    title: "SURYA MANDALA SOLAR DISC",
    subtitle: "The Rising Sun Oversized Tee in Pure Combed Cotton",
    image: "/hero-fashion.jpg",
    link: "#shop",
    buttonText: "SHOP NOW"
  };

  const categories = shopData?.categories || [];

  const handleCategoryClick = (e, rawName) => {
    e.preventDefault();
    onClose();
    let category = "All Items";
    const lower = (rawName || "").toLowerCase();
    if (lower.includes("round neck")) category = "Round Neck Tees";
    else if (lower.includes("oversized")) category = "Oversized Tees";
    else if (lower.includes("hoodie") || lower.includes("sweatshirt")) category = "Hoodies & Sweatshirts";
    else if (lower.includes("cargo") || lower.includes("pant")) category = "Bottomwear & Cargos";
    else if (lower.includes("folk") || lower.includes("warli") || lower.includes("lippan")) category = "Folk Art & Village Communities";
    else if (lower.includes("myth") || lower.includes("epic") || lower.includes("ramayana")) category = "Mythology & Vedic Legends";
    else if (lower.includes("temple") || lower.includes("heritage")) category = "Indian Heritage & Royal Motifs";
    
    if (onNavigate) {
      onNavigate('shop', category);
    }
  };

  return (
    <div 
      className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-neutral-100 z-50 animate-fadeIn"
      onMouseLeave={onClose}
    >
      <div className="max-w-[1440px] mx-auto px-8 py-8">
        <div className="grid grid-cols-12 gap-8 items-start">
          
          {/* Columns 1, 2, 3: Clean, Curated 3-Column Layout with generous spacing */}
          <div className="col-span-12 lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8 pr-4">
            {categories.map((cat, idx) => (
              <div key={idx} className="space-y-3.5">
                <h4 className="text-[11px] font-bold tracking-[0.16em] uppercase text-neutral-900 border-b border-neutral-100 pb-2">
                  {cat.title}
                </h4>
                <ul className="space-y-2.5">
                  {(cat.items || []).map((item, itemIdx) => (
                    <li key={itemIdx}>
                      <button
                        onClick={(e) => handleCategoryClick(e, item.name)}
                        className="text-xs text-neutral-600 hover:text-[#BF3B2C] hover:translate-x-1 transition-all flex items-center justify-between group py-0.5 w-full text-left cursor-pointer"
                      >
                        <span className="truncate pr-2 font-medium">{item.name}</span>
                        {item.badge && (
                          <span className={`text-[8.5px] uppercase px-1.5 py-0.5 rounded font-semibold tracking-wider whitespace-nowrap flex-shrink-0 ${
                            item.badge === 'Signature' || item.badge === 'Bestseller' 
                              ? 'bg-[#BF3B2C]/10 text-[#BF3B2C]' 
                              : 'bg-amber-100 text-amber-800'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Featured Showcase Card with Official Lookbook */}
          <div className="col-span-12 lg:col-span-4 pl-4 border-l border-neutral-100">
            <div className="relative h-72 rounded-sm overflow-hidden group shadow-md bg-neutral-900">
              <img
                src={featured.image || "/hero-fashion.jpg"}
                alt={featured.title || "Surya Mandala"}
                className="w-full h-full object-cover object-top opacity-85 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#DEAF5D] font-semibold block mb-1">
                  Brand Collection
                </span>
                <h4 className="text-base font-serif font-bold tracking-wide">
                  {featured.title}
                </h4>
                <p className="text-xs text-neutral-300 mt-1 mb-3">
                  {featured.subtitle}
                </p>
                <button
                  onClick={(e) => handleCategoryClick(e, "Oversized Tees")}
                  className="inline-block text-[11px] font-semibold tracking-widest uppercase bg-[#DEAF5D] text-neutral-900 px-4 py-2 hover:bg-[#c99b45] transition-colors rounded-none shadow cursor-pointer"
                >
                  {featured.buttonText || "SHOP NOW"} &rarr;
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
