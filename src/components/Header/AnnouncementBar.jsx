import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { announcements } from '../../data/navigationData';

export default function AnnouncementBar({ onNavigate }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = announcements[currentIndex];

  const handleClick = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('shop');
    } else {
      window.history.pushState({}, '', '/shop');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <div className="bg-[#DEAF5D] text-[#1E1E1E] text-xs font-medium py-2 px-4 transition-colors duration-300 border-b border-[#cca04d]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left Arrow for manual slide */}
        <button
          onClick={() => setCurrentIndex((prev) => (prev - 1 + announcements.length) % announcements.length)}
          className="p-1 hover:bg-black/10 rounded-full transition-colors hidden sm:flex items-center justify-center text-neutral-800 cursor-pointer"
          aria-label="Previous announcement"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        {/* Center Text with Live highlight */}
        <div className="flex-1 text-center truncate px-2">
          <a
            href="/shop"
            onClick={handleClick}
            className="inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity tracking-wide font-medium cursor-pointer"
          >
            <span>{current.text}</span>
            <span className="font-bold underline underline-offset-2 decoration-1 text-neutral-900 tracking-wider">
              {current.highlight}
            </span>
          </a>
        </div>

        {/* Right Arrow for manual slide */}
        <button
          onClick={() => setCurrentIndex((prev) => (prev + 1) % announcements.length)}
          className="p-1 hover:bg-black/10 rounded-full transition-colors hidden sm:flex items-center justify-center text-neutral-800"
          aria-label="Next announcement"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
