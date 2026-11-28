import React, { useState, useRef } from 'react';
import { ArrowRight, ShieldCheck, Leaf, Award, Check, Shirt, X, Play, Pause, Volume2, VolumeX, Sparkles, Compass, HeartHandshake, Eye, RotateCw, Layers, ExternalLink } from 'lucide-react';
import { threeWorldsData } from '../../data/navigationData';
import { productsData } from '../../data/productsData';
import { submitLeadToGoogleSheets } from '../../utils/googleSheetsService';

export default function HeroSection({ onAddToCart, onSelectProduct, onNavigate }) {
  // Video and Slide State matching the user reference screenshot
  const [currentSlide, setCurrentSlide] = useState(0); // 0 = Video, 1 = Lookbook
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  // Interactive Modals
  const [isJourneyDrawerOpen, setIsJourneyDrawerOpen] = useState(false);
  const [vipEmail, setVipEmail] = useState('');
  const [vipSuccess, setVipSuccess] = useState(false);

  // Toggle Video Play/Pause
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // 4 Brand Categories matching User Reference Image
  const brandCategories = [
    {
      id: 1,
      title: "SHOP ROUND NECK TEES",
      category: "Round Neck Tees",
      image: "/products/t1-model-front-focus.jpg"
    },
    {
      id: 2,
      title: "SHOP POLO T-SHIRTS",
      category: "Round Neck Tees",
      image: "/products/surya-mandala-focus.jpg"
    },
    {
      id: 3,
      title: "SHOP HOODIES & SWEATSHIRTS",
      category: "Hoodies & Sweatshirts",
      image: "/products/t1-model-back-focus.jpg"
    },
    {
      id: 4,
      title: "SHOP BOTTOMWEAR & CARGOS",
      category: "Bottomwear & Cargos",
      image: "/products/t1-model-side-focus.jpg"
    }
  ];

  // REAL AUTHENTIC BRAND ARTWORKS with official model photoshoot (Full Face & Full T-Shirt Focus)
  const products = productsData;

  const handleVipSubmit = async (e) => {
    e.preventDefault();
    if (vipEmail) {
      setVipSuccess(true);
      try {
        await submitLeadToGoogleSheets({
          leadType: "VIP Inner Circle Newsletter",
          productName: "Heritage Drop VIP Waitlist",
          name: "VIP Subscriber",
          phone: "N/A",
          email: vipEmail.trim(),
          message: "Subscribed to VIP early drop alerts & private previews",
          pageName: "Home Page (VIP Inner Circle)",
          pageUrl: typeof window !== 'undefined' ? window.location.href : '',
          sourcePage: typeof window !== 'undefined' ? window.location.pathname : '/'
        });
      } catch (err) {
        console.warn('VIP lead submission warning:', err);
      }
      setTimeout(() => {
        setVipSuccess(false);
        setVipEmail('');
      }, 4000);
    }
  };

  return (
    <div className="bg-white">
      {/* 1. CINEMATIC VIDEO HERO SECTION (1080p Real Photoshoot Loop) */}
      <section className="relative w-full h-[92vh] min-h-[600px] max-h-[960px] overflow-hidden bg-black flex items-center justify-center">

        {/* Background Slide 0: Real Cinematic Shoot Video */}
        {currentSlide === 0 ? (
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            <video
              ref={videoRef}
              src="/hero-video.mp4"
              autoPlay
              loop
              muted={isMuted}
              playsInline
              className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.03]"
            />
            {/* Cinematic Film Vignette & Shadow Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/45 pointer-events-none" />
          </div>
        ) : (
          /* Background Slide 1: Editorial Model Lookbook Image */
          <div className="absolute inset-0 w-full h-full overflow-hidden animate-fadeIn">
            <img
              src="/hero-fashion.jpg"
              alt="UGTO SURAJ Editorial Lookbook"
              className="w-full h-full object-cover object-top filter brightness-[0.82]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/50 pointer-events-none" />
          </div>
        )}

        {/* Center Content Box */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white mt-16 sm:mt-24">

          {/* Category Tag from Official Brochure */}
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.28em] text-[#DEAF5D] block mb-3 drop-shadow">
            OLD ART, NEW MORNING • જૂની કળા, નવી સવાર
          </span>

          {/* Large Luxury Serif Title from Brochure */}
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal tracking-wide text-white drop-shadow-md leading-tight mb-4 uppercase">
            A New Day For India's Stories.
          </h1>

          {/* Subtitle from Official Brochure */}
          <p className="text-xs sm:text-sm md:text-base text-neutral-200 font-sans tracking-wide max-w-xl mx-auto mb-8 drop-shadow leading-relaxed">
            Folk art, mythology and timeless Indian design, reborn as everyday streetwear.
          </p>

          {/* Golden Rectangle "EXPLORE THE COLLECTION" Button */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onNavigate && onNavigate('shop')}
              className="inline-block bg-[#DEAF5D] hover:bg-[#c99b45] text-neutral-900 text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] px-8 py-3.5 rounded-none shadow-md transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              EXPLORE THE COLLECTION
            </button>
            <button
              onClick={() => setIsJourneyDrawerOpen(true)}
              className="inline-block border border-white/70 hover:border-white text-white text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] px-8 py-3.5 rounded-none backdrop-blur-xs transition-all hover:bg-white/10 cursor-pointer"
            >
              OUR STORY &rarr;
            </button>
          </div>
        </div>

        {/* Bottom Right Slide Indicators & Play/Pause Controls */}
        <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 z-20 flex items-center space-x-3 bg-black/40 backdrop-blur-xs px-3 py-1.5 rounded-full border border-white/20">
          <button
            onClick={() => setCurrentSlide(0)}
            className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${currentSlide === 0 ? 'bg-white scale-110 ring-2 ring-white/50' : 'bg-white/40 hover:bg-white/70'
              }`}
            title="Cinematic Reel Video"
            aria-label="Video Slide"
          />

          <button
            onClick={() => setCurrentSlide(1)}
            className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${currentSlide === 1 ? 'bg-white scale-110 ring-2 ring-white/50' : 'bg-white/40 hover:bg-white/70'
              }`}
            title="Editorial Photo Shoot"
            aria-label="Editorial Photo Slide"
          />

          <span className="w-[1px] h-3 bg-white/30" />

          {currentSlide === 0 && (
            <button
              onClick={togglePlay}
              className="text-white/80 hover:text-white p-0.5 transition-colors cursor-pointer"
              title={isPlaying ? "Pause Video" : "Play Video"}
              aria-label="Toggle Play Pause"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
          )}

          {currentSlide === 0 && (
            <button
              onClick={toggleSound}
              className="text-white/80 hover:text-white p-0.5 transition-colors cursor-pointer"
              title={isMuted ? "Unmute Audio" : "Mute Audio"}
              aria-label="Toggle Sound"
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>

      </section>

      {/* 2. Intro Strip (Official Brochure Page 3) */}
      <section className="py-6 bg-[#FAF4EB] border-b border-[#DEAF5D]/30 text-center px-4">
        <p className="text-xs sm:text-sm font-medium text-neutral-800 max-w-3xl mx-auto leading-relaxed">
          <strong className="text-[#BF3B2C] font-serif">Ugto Suraj means "the rising sun."</strong> We're bringing India's oldest art, stories and symbols back into everyday life, one design at a time.
        </p>
      </section>

      {/* 3. FEATURED COLLECTION (Authentic Cultural Design Drops - Immediately Below Hero) */}
      <section id="collection" className="py-16 sm:py-20 bg-white border-b border-neutral-100 scroll-mt-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#BF3B2C]">
                Wear A Story · Collection 2026
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-medium text-neutral-900 mt-1">
                Authentic Cultural Design Drops
              </h2>
            </div>
            <span className="text-xs text-neutral-500 font-mono">
              Original High-Density Screen Prints • 100% Pure Combed Cotton
            </span>
          </div>

          {/* 4 Core Brand Drops with Smooth Hover Crossfade to Back/Secondary Image */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <div
                key={p.id}
                onClick={() => onSelectProduct && onSelectProduct(p)}
                className="group flex flex-col bg-white border border-neutral-200/80 rounded-sm overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer"
              >
                {/* Image Stage with Hover Crossfade */}
                <div className="relative aspect-[3/4] bg-[#FBF9F5] overflow-hidden">
                  {/* Primary Front Image */}
                  <img
                    src={p.frontImage}
                    alt={p.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Secondary Back Image Revealed on Hover */}
                  {p.backImage && (
                    <img
                      src={p.backImage}
                      alt={`${p.name} - Back View`}
                      className="absolute inset-0 w-full h-full object-cover object-top opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out scale-100 group-hover:scale-105 pointer-events-none"
                      loading="lazy"
                    />
                  )}

                  {/* Badge */}
                  <div className="absolute top-3 left-3 bg-neutral-900/90 text-white text-[9.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 z-10">
                    {p.badge}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#BF3B2C] block">
                      {p.world}
                    </span>
                    <h3 className="font-serif text-base font-bold text-neutral-900 mt-0.5 line-clamp-1">
                      {p.name}
                    </h3>
                    <p className="text-[11px] text-neutral-500 mt-1 line-clamp-2">
                      {p.craft}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-[#BF3B2C] font-semibold uppercase tracking-wider">
                      Opening Soon
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-800 group-hover:text-[#BF3B2C] group-hover:translate-x-0.5 transition-all flex items-center gap-1 cursor-pointer">
                      <span>View Artwork</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dedicated View Full Collections Button */}
          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate && onNavigate('shop')}
              className="inline-flex items-center gap-2.5 bg-neutral-900 hover:bg-[#BF3B2C] text-white text-xs font-bold uppercase tracking-[0.2em] px-8 py-4 rounded-none transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5"
            >
              <span>Explore All Collections & Vault (4 Signature Drops)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. UGTO SURAJ CATEGORIES */}
      <section className="py-14 sm:py-20 bg-white border-b border-neutral-100">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-10 sm:mb-12">
            <h2 className="font-serif text-lg sm:text-2xl md:text-2xl tracking-[0.2em] uppercase text-neutral-900 font-normal">
              UGTO SURAJ CATEGORIES
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {brandCategories.map((cat) => (
              <div
                key={cat.id}
                onClick={() => onNavigate && onNavigate('shop', cat.category)}
                className="group block cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100 mb-3.5">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>

                <div className="pt-1">
                  <span className="inline-block text-[11px] sm:text-xs font-medium tracking-[0.12em] uppercase text-neutral-900 underline underline-offset-4 decoration-neutral-800 group-hover:text-[#BF3B2C] group-hover:decoration-[#BF3B2C] transition-colors">
                    {cat.title}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. OUR THREE WORLDS */}
      <section id="three-worlds" className="py-20 bg-[#FAF4EB]/40 border-b border-neutral-100 scroll-mt-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#BF3B2C]">
              Design Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium text-neutral-900 mt-1">
              Our Three Worlds
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-2 max-w-lg mx-auto">
              Every garment begins with a real Indian tradition, redrawn for contemporary streetwear.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {threeWorldsData.map((world) => (
              <div
                key={world.id}
                className="bg-white border border-neutral-200/80 rounded-sm overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-88 sm:h-96 overflow-hidden bg-neutral-100">
                  <img
                    src={world.image}
                    alt={world.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#DEAF5D] block mb-1">
                      {world.artforms}
                    </span>
                    <h3 className="font-serif text-2xl font-bold tracking-wide">
                      {world.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-neutral-600 leading-relaxed font-sans">
                    {world.desc}
                  </p>
                  <div className="pt-4 mt-4 border-t border-neutral-100">
                    <button
                      onClick={() => onNavigate && onNavigate('shop')}
                      className="text-xs font-semibold text-[#BF3B2C] group-hover:underline inline-flex items-center gap-1.5 uppercase tracking-wider cursor-pointer"
                    >
                      <span>Explore {world.title} Collection</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. OUR STORY (Brochure Part 1, Page 4 & Part 2, Page 6) */}
      <section id="our-story" className="relative py-24 sm:py-32 overflow-hidden border-b border-neutral-200/80 scroll-mt-20">

        {/* Background Image: Antique Indian Heritage Art & Weathered Temple Reliefs */}
        <div className="absolute inset-0 z-0">
          <img
            src="/ancient-art-bg.jpg"
            alt="Ancient Indian Art & Heritage Reliefs"
            className="w-full h-full object-cover object-center filter brightness-[0.96] contrast-[1.03]"
          />
          {/* Subtle warm parchment overlay for rich editorial depth and 100% legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF4EB]/80 via-[#FAF4EB]/70 to-[#FAF4EB]/85 backdrop-blur-[1.5px]" />
        </div>

        {/* Story Content Card */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 bg-white/75 backdrop-blur-md p-8 sm:p-12 rounded-sm border border-[#DEAF5D]/40 shadow-sm">
            <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#BF3B2C]">
              About Ugto Suraj
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium text-neutral-900">
              Our Story
            </h2>
            <div className="w-12 h-0.5 bg-[#DEAF5D] mx-auto my-3" />
            <p className="text-base sm:text-lg font-serif italic text-neutral-800 leading-relaxed">
              "India has always told its stories through design. On village walls and temple stones. In hand-printed cloth and the rangoli at the door."
            </p>
            <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed pt-2">
              Gods, heroes, rivers and harvests, all drawn by hand and handed down for generations. Somewhere along the way, much of it stayed in museums and memories.
            </p>
            <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
              <strong className="text-neutral-900">Ugto Suraj brings it back into the light.</strong> Every design begins with a real tradition, a real story or a real symbol, and is redrawn for tees, sweatshirts and streetwear made for today's streets.
            </p>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#BF3B2C] pt-2">
              Old art, new morning. (જૂની કળા, નવી સવાર)
            </span>
          </div>
        </div>
      </section>

      {/* 8. WHAT WE STAND FOR */}
      <section id="values" className="py-20 bg-white border-b border-neutral-100 scroll-mt-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#BF3B2C]">
              Our Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium text-neutral-900 mt-1">
              What We Stand For
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-2">
              Our commitment to authenticity, reverence, and design integrity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="p-6 bg-[#FAF4EB]/30 border border-neutral-200/80 rounded-sm space-y-3 hover:border-[#DEAF5D] transition-colors">
              <span className="text-xs font-mono font-bold text-[#BF3B2C] uppercase tracking-widest block">
                01 · Rooted
              </span>
              <h3 className="font-serif text-lg font-bold text-neutral-900">Source Named</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Every design names its source: the art form, the region, and the ancient story behind it.
              </p>
            </div>

            <div className="p-6 bg-[#FAF4EB]/30 border border-neutral-200/80 rounded-sm space-y-3 hover:border-[#DEAF5D] transition-colors">
              <span className="text-xs font-mono font-bold text-[#BF3B2C] uppercase tracking-widest block">
                02 · Respectful
              </span>
              <h3 className="font-serif text-lg font-bold text-neutral-900">Sacred Care</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                We learn what a symbol means before we draw it, and we keep sacred imagery where it belongs: never on footwear or below the waist.
              </p>
            </div>

            <div className="p-6 bg-[#FAF4EB]/30 border border-neutral-200/80 rounded-sm space-y-3 hover:border-[#DEAF5D] transition-colors">
              <span className="text-xs font-mono font-bold text-[#BF3B2C] uppercase tracking-widest block">
                03 · Reimagined
              </span>
              <h3 className="font-serif text-lg font-bold text-neutral-900">Modern Voice</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Tradition isn't frozen. We give it a modern streetwear voice you'll actually want to wear every day.
              </p>
            </div>

            <div className="p-6 bg-[#FAF4EB]/30 border border-neutral-200/80 rounded-sm space-y-3 hover:border-[#DEAF5D] transition-colors">
              <span className="text-xs font-mono font-bold text-[#BF3B2C] uppercase tracking-widest block">
                04 · Global India
              </span>
              <h3 className="font-serif text-lg font-bold text-neutral-900">Proudly Indian</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Clothes you can wear in Ahmedabad, London or New York, with an authentic story to tell with each one.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 9. OUR PROMISE */}
      <section id="promises" className="py-16 bg-[#FAF4EB]/70 border-b border-neutral-100 scroll-mt-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-white border border-[#DEAF5D]/40 p-8 sm:p-10 shadow-xs">
            <div className="text-center mb-8">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#BF3B2C]">
                UGTO SURAJ MANIFESTO
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900 mt-1">
                Our Promise to You
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3.5">
                <div className="w-7 h-7 rounded-full bg-[#BF3B2C]/10 text-[#BF3B2C] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">Story & Origin</h4>
                  <p className="text-xs text-neutral-600 mt-0.5">Every design tells you its story and where it comes from.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-7 h-7 rounded-full bg-[#BF3B2C]/10 text-[#BF3B2C] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">Reverence for the Sacred</h4>
                  <p className="text-xs text-neutral-600 mt-0.5">Sacred imagery is treated with care: never on footwear or below the waist.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-7 h-7 rounded-full bg-[#BF3B2C]/10 text-[#BF3B2C] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">Living Tradition</h4>
                  <p className="text-xs text-neutral-600 mt-0.5">Tradition, redrawn for modern life.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-7 h-7 rounded-full bg-[#BF3B2C]/10 text-[#BF3B2C] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">Made in India</h4>
                  <p className="text-xs text-neutral-600 mt-0.5">Made in India, for anyone who loves a good story.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. SLIDE-OVER "OUR JOURNEY" DRAWER MODAL */}
      {isJourneyDrawerOpen && (
        <aside
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fadeIn"
          aria-labelledby="journey-title"
          role="dialog"
        >
          <div
            className="flex-1"
            onClick={() => setIsJourneyDrawerOpen(false)}
          />

          <div className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between animate-slideLeft overflow-y-auto">

            <div className="p-5 sm:p-6 border-b border-neutral-100 flex items-center justify-between bg-[#FAF4EB]/50 sticky top-0 z-10">
              <div>
                <h2 id="journey-title" className="font-serif text-xl sm:text-2xl font-bold text-neutral-900">
                  Our Story
                </h2>
                <span className="text-[10px] font-mono tracking-[0.2em] text-[#BF3B2C] uppercase block mt-0.5">
                  UGTO SURAJ • OLD ART, NEW MORNING
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsJourneyDrawerOpen(false)}
                className="p-1.5 rounded-full text-neutral-500 hover:text-black hover:bg-neutral-100 transition-colors cursor-pointer"
                aria-label="Close Story Drawer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8 flex-1">

              <article className="space-y-2 pb-6 border-b border-neutral-100">
                <span className="text-[11px] font-mono font-bold text-[#BF3B2C] uppercase tracking-widest block">
                  The Idea (Brochure Page 6)
                </span>
                <h3 className="font-serif text-lg font-bold text-neutral-900">
                  The Sun is Rising on India's Stories Again
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  For thousands of years, India painted its gods on temple walls, its villages in Warli lines, its rivers in Madhubani colour and its prayers in rangoli at the door. These were never just decorations. They were how a civilisation remembered who it was.
                </p>
                <p className="text-xs text-neutral-600 leading-relaxed mt-2">
                  <em>Ugto Suraj</em>, "the rising sun", brings that memory back into the light, and onto what you wear every day.
                </p>
              </article>

              <article className="space-y-3 pb-6 border-b border-neutral-100">
                <span className="text-[11px] font-mono font-bold text-[#BF3B2C] uppercase tracking-widest block">
                  Our Promise (Brochure Page 7)
                </span>
                <ul className="space-y-2 text-xs text-neutral-600">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#BF3B2C] flex-shrink-0 mt-0.5" />
                    <span>Every design tells you its story and where it comes from.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#BF3B2C] flex-shrink-0 mt-0.5" />
                    <span>Sacred imagery is treated with care: never on footwear or below the waist.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#BF3B2C] flex-shrink-0 mt-0.5" />
                    <span>Tradition, redrawn for modern life.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#BF3B2C] flex-shrink-0 mt-0.5" />
                    <span>Made in India, for anyone who loves a good story.</span>
                  </li>
                </ul>
              </article>

              <div id="vip" className="p-6 bg-[#FAF4EB] border border-[#DEAF5D]/40 rounded-sm space-y-3">
                <h3 className="font-serif text-base font-bold text-neutral-900">
                  Join the Inner Circle
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Receive private previews of limited-edition artisan releases, cultural essays, and the stories behind our craft.
                </p>
                <form onSubmit={handleVipSubmit} className="space-y-2 pt-2">
                  <input
                    type="email"
                    value={vipEmail}
                    onChange={(e) => setVipEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="w-full bg-white border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-sm focus:outline-none focus:border-[#BF3B2C]"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#BF3B2C] hover:bg-[#992E22] text-white py-2.5 text-xs font-bold uppercase tracking-widest transition-colors shadow-xs cursor-pointer"
                  >
                    Reserve Access
                  </button>
                </form>
                {vipSuccess && (
                  <div className="text-xs text-emerald-800 font-medium bg-emerald-50 p-2.5 border border-emerald-200 rounded-sm">
                    ✓ Welcome to the UGTO SURAJ Circle. We will be in touch with our next chapter.
                  </div>
                )}
              </div>

            </div>

          </div>
        </aside>
      )}
    </div>
  );
}
