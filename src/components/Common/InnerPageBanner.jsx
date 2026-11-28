import React from 'react';

// Brand Inner Banner Data for Ugto Suraj (ઊગતો સૂરજ)
// Split banner layout inspired by luxury Indian craft & streetwear editorial
export const innerBannerPresets = {
  default: {
    title: "Discover New Arrivals",
    description: "Discover new expressions of Indian craft, thoughtful prints, and comfortable silhouettes from Ugto Suraj.",
    image: "/banner-editorial-lifestyle.jpg",
    alt: "Ugto Suraj Editorial Streetwear Lookbook"
  },
  "All Items": {
    title: "Discover New Arrivals",
    description: "Discover new expressions of Indian craft, thoughtful prints, and comfortable silhouettes from Ugto Suraj.",
    image: "/banner-editorial-lifestyle.jpg",
    alt: "Ugto Suraj Artisanal Streetwear Collections"
  },
  "New Drops": {
    title: "Winter 2026 Drops",
    description: "Fresh artisanal releases redrawing ancient temple geometry, Warli harvest traditions, and royal plumage into heavyweight streetwear.",
    image: "/hero-fashion.jpg",
    alt: "Ugto Suraj Winter 2026 Drops"
  },
  "Oversized Tees": {
    title: "Oversized Streetwear Drops",
    description: "Heavyweight drop-shoulder silhouettes featuring four-placement authentic Indian mandalas, temple architecture, and Ajrakh geometry.",
    image: "/products/t1-model-front-focus.jpg",
    alt: "Oversized Mandala Streetwear Tee"
  },
  "Round Neck Tees": {
    title: "Everyday Core Classics",
    description: "Essential cultural crewnecks tailored in pure combed cotton with high-density archival prints.",
    image: "/products/product-warli-ajrakh-headroom.jpg",
    alt: "Round Neck Cultural Tees"
  },
  "Hoodies & Sweatshirts": {
    title: "Winter Fleece & Sweatshirts",
    description: "Dense winter fleece silhouettes reinterpreting sacred Vedic motifs and Rajput emblems for modern streets.",
    image: "/products/t1-model-back-focus.jpg",
    alt: "Ugto Suraj Winter Fleece Hoodies"
  },
  "Bottomwear & Cargos": {
    title: "Utility Street Bottomwear",
    description: "Relaxed fit cargo pants and pleated trousers designed to pair seamlessly with oversized graphic tees.",
    image: "/products/t1-model-side-focus.jpg",
    alt: "Utility Streetwear Cargos"
  },
  "Folk Art & Village Communities": {
    title: "Folk Art & Warli Capsule",
    description: "Living traditions from Warli villages, Lippan mirror-work, and Kutch Ajrakh redrawn into modern streetwear.",
    image: "/products/product-warli-ajrakh-headroom.jpg",
    alt: "Folk Art & Village Communities Capsule"
  },
  "Mythology & Vedic Legends": {
    title: "Mythology & Vedic Legends",
    description: "Epic heroes, celestial beings, and sacred line-art from the Ramayana, Mahabharata, and ancient temple reliefs.",
    image: "/products/product-ramayana-archer.jpg",
    alt: "Mythology & Vedic Legends Collection"
  },
  "Indian Heritage & Royal Motifs": {
    title: "Royal Mayura & Temple Heritage",
    description: "Plumage, stepwells, and royal palace motifs brought into everyday morning light.",
    image: "/products/t3-model-back-focus.jpg",
    alt: "Indian Heritage & Royal Motifs"
  },
  "Sale": {
    title: "Curated Seasonal Offers",
    description: "Special artisanal drops and limited seasonal editions crafted in 100% pure combed cotton.",
    image: "/products/surya-mandala-focus.jpg",
    alt: "Ugto Suraj Special Offers"
  },
  "Offers": {
    title: "Curated Seasonal Offers",
    description: "Special artisanal drops and limited seasonal editions crafted in 100% pure combed cotton.",
    image: "/products/surya-mandala-focus.jpg",
    alt: "Ugto Suraj Special Offers"
  }
};

export default function InnerPageBanner({ 
  title, 
  description, 
  image, 
  alt,
  category = "All Items" 
}) {
  // Retrieve curated preset based on category or custom overrides
  const preset = innerBannerPresets[category] || innerBannerPresets.default;

  const displayTitle = title || preset.title;
  const displayDesc = description || preset.description;
  const displayImage = image || preset.image;
  const displayAlt = alt || preset.alt || displayTitle;

  return (
    <section className="w-full bg-[#BF3B2C] overflow-hidden select-none">
      <div className="w-full grid grid-cols-1 md:grid-cols-12 min-h-[260px] sm:min-h-[300px] md:min-h-[340px] lg:min-h-[380px]">
        
        {/* Left Side: Brand Logo Vermilion Red (#BF3B2C) Block */}
        <div className="md:col-span-5 lg:col-span-5 bg-[#BF3B2C] text-white flex flex-col justify-center px-6 sm:px-10 md:px-12 lg:px-16 xl:px-20 py-10 sm:py-12 md:py-14 relative overflow-hidden">
          {/* Subtle logo watermark in corner for brand authenticity */}
          <div className="absolute -right-16 -bottom-16 w-56 h-56 opacity-10 pointer-events-none select-none">
            <img src="/brand-logo.svg" alt="" className="w-full h-full object-contain invert brightness-0" />
          </div>

          <div className="max-w-xl relative z-10">
            <h1 className="font-serif text-2xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-[40px] font-normal leading-tight tracking-normal text-white">
              {displayTitle}
            </h1>
            <p className="font-sans text-xs sm:text-sm md:text-sm lg:text-[15px] text-[#F5EAD6]/90 leading-relaxed font-light mt-3 sm:mt-4 max-w-lg">
              {displayDesc}
            </p>
          </div>
        </div>

        {/* Right Side: Editorial Lifestyle & Artisanal Craft Photoshoot Image */}
        <div className="md:col-span-7 lg:col-span-7 relative h-56 sm:h-72 md:h-auto overflow-hidden bg-neutral-900">
          <img
            src={displayImage}
            alt={displayAlt}
            className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
            loading="eager"
          />
          {/* Subtle warm tonal overlay matching the brand ambience */}
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#BF3B2C]/40 via-transparent to-transparent pointer-events-none" />
        </div>

      </div>
    </section>
  );
}
