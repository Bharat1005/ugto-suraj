import React from 'react';
import { saleData } from '../../data/navigationData';

export default function MegaMenuSale({ onClose, onNavigate }) {
  const banners = saleData?.banners || [];

  const handleOfferClick = (e) => {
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
      <div className="max-w-[1440px] mx-auto px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {banners.map((item, idx) => (
            <div
              key={idx}
              className="relative p-6 rounded-sm overflow-hidden border border-[#BF3B2C]/20 bg-gradient-to-br from-[#FAF4EB] via-white to-[#F5EAD6] flex flex-col justify-between"
            >
              <div>
                <span className="inline-block bg-[#BF3B2C] text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 mb-3">
                  {item.discount}
                </span>
                <h4 className="text-base sm:text-lg font-serif font-bold text-neutral-900 tracking-wide">
                  {item.title}
                </h4>
                <p className="text-xs text-neutral-600 mt-1.5">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-neutral-200/60 pt-4">
                <div className="text-[11px] text-neutral-500 font-mono">
                  USE CODE: <span className="font-bold text-neutral-800">{item.code}</span>
                </div>
                <button
                  onClick={handleOfferClick}
                  className="text-xs font-bold uppercase tracking-wider text-[#BF3B2C] hover:text-[#992E22] flex items-center gap-1 group cursor-pointer"
                >
                  Shop Offer <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
