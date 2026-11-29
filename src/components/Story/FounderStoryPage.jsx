import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Heart, 
  ShieldCheck, 
  Award, 
  Compass, 
  Layers, 
  Check, 
  Quote
} from 'lucide-react';
import InnerPageBanner from '../Common/InnerPageBanner';
import { threeWorldsData } from '../../data/navigationData';

// Traditional Indian Scalloped Arch Motif Divider (Cloning Farida Gupta's signature fg-separator)
function ScallopDivider() {
  return (
    <div className="w-full flex items-center justify-center my-14 sm:my-20 px-4 opacity-65">
      <div className="w-full max-w-4xl flex items-center">
        <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#DEAF5D]/60 to-[#BF3B2C]/40" />
        <div className="px-4 flex items-center gap-1.5 text-[#BF3B2C]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#DEAF5D]" />
          <svg className="w-8 h-4 text-[#BF3B2C] fill-current" viewBox="0 0 40 20">
            <path d="M 0 10 Q 10 0, 20 10 Q 30 20, 40 10" stroke="#BF3B2C" strokeWidth="1.5" fill="none" />
            <circle cx="20" cy="10" r="2.5" fill="#BF3B2C" />
          </svg>
          <span className="w-1.5 h-1.5 rounded-full bg-[#DEAF5D]" />
        </div>
        <div className="flex-1 h-[1px] bg-gradient-to-r from-[#BF3B2C]/40 via-[#DEAF5D]/60 to-transparent" />
      </div>
    </div>
  );
}

export default function FounderStoryPage({ onNavigate, onNavigateHome }) {
  const horizontalGallery = [
    {
      id: 1,
      image: "/story-craft.jpg",
      title: "Hand Carved Teakwood Blocks",
      caption: "Century-old artisan carving traditions from Kutch"
    },
    {
      id: 2,
      image: "/story-journey.jpg",
      title: "Artisanal Collaboration",
      caption: "Artisan communities and generational master printers"
    },
    {
      id: 3,
      image: "/hero-fashion.jpg",
      title: "Sandstone Courtyards",
      caption: "Crafting modern oversized silhouettes rooted in history"
    },
    {
      id: 4,
      image: "/products/t1-model-front-focus.jpg",
      title: "The Signature 4-Print Drop",
      caption: "Solar Mandala & Ajrakh geometry on pure combed cotton"
    },
    {
      id: 5,
      image: "/products/product-warli-ajrakh-headroom.jpg",
      title: "Living Folk Art",
      caption: "Community harvest dance geometry redrawn for the street"
    }
  ];

  return (
    <div className="bg-[#FCFAF7] min-h-screen pt-24 sm:pt-28 pb-24 text-neutral-800">
      
      {/* 0. TOP INNER SPLIT BANNER (Exact Style Matching User's Theme & Farida Gupta Reference) */}
      <InnerPageBanner
        title="Founder's Story"
        description="Over decades of Indian folk art, temple architecture, and a new morning for cultural streetwear."
        image="/story-founder.jpg"
        alt="Ugto Suraj Founder's Story"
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
            <span className="text-neutral-400">Our Story</span>
            <span>/</span>
            <span className="text-neutral-900 font-semibold">Founder's Story</span>
          </nav>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#BF3B2C] hidden sm:block">
            Old art, new morning · જૂની કળા, નવી સવાર
          </span>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-14 sm:mt-20">

        {/* ======================================================== */}
        {/* SECTION 1: THE ROOTS & INSPIRATION (Farida Gupta fg_heritage_story) */}
        {/* ======================================================== */}
        <div id="founder" className="scroll-mt-32">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-[0.25em] text-[#BF3B2C] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#BF3B2C]" />
              The Origin & Roots · સ્થાપના અને પ્રેરણા
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl md:text-[40px] leading-snug sm:leading-tight text-neutral-900 font-normal">
              Some journeys begin with a single decision; others begin much earlier, shaped by the world one grows up in.
            </h2>
          </div>

          {/* Magazine Editorial Spread (Balanced 2-Column Luxury Layout) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white border border-neutral-200/90 rounded-sm p-6 sm:p-10 lg:p-12 shadow-sm">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-5 text-neutral-700">
              <p className="text-sm sm:text-base leading-relaxed font-light first-letter:float-left first-letter:text-4xl sm:first-letter:text-5xl first-letter:pr-3 first-letter:font-serif first-letter:font-bold first-letter:text-[#BF3B2C]">
                The seeds of our story were sown long before Ugto Suraj had ever been sketched onto paper. They lay in the stepwells of Gujarat, on centuries-old village mud walls, in the hand-printed Ajrakh cloth drying under the Saurashtra sun, and in the morning rangoli drawn faithfully at every doorway. These weren’t merely patterns or decorations; they were lessons in patience, sacred geometry, and civilisational memory.
              </p>

              {/* Highlighted Pull Quote */}
              <div className="border-l-3 border-[#BF3B2C] bg-[#FAF4EB]/70 p-4 sm:p-5 rounded-r-xs">
                <p className="font-serif italic text-sm sm:text-base text-neutral-900 leading-relaxed">
                  "These weren’t merely patterns or decorations; they were lessons in patience, sacred geometry, and civilisational memory."
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed font-light">
                Growing up surrounded by traditional craftsmen who could tell the season from the depth of indigo in their dye vats, there was an unspoken reverence for what skilled human hands could achieve. Yet, as modern fast fashion flooded the streets, these sacred arts were increasingly relegated to museum display cases or diluted into low-quality synthetic souvenirs. The living language of Indian design was slowly fading into memory.
              </p>

              <p className="text-sm sm:text-base leading-relaxed font-light">
                We realized our connection to India's artistic legacy wasn’t simply nostalgia; it was a calling to bring it back into the light. But not as delicate costume wear or ethnic garments reserved only for weddings. India’s oldest art deserved to walk the streets every single day - bold, raw, unapologetic, and reimagined for contemporary streetwear.
              </p>

              {/* Signature & Seal Block */}
              <div className="pt-4 mt-2 border-t border-neutral-100 flex items-center justify-between">
                <div>
                  <span className="font-serif text-sm font-semibold text-neutral-900 block">
                    UGTO SURAJ ATELIER
                  </span>
                  <span className="text-[11px] font-mono text-[#BF3B2C] uppercase tracking-wider block">
                    Ahmedabad, Gujarat · જૂની કળા, નવી સવાર
                  </span>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#FAF4EB] border border-[#DEAF5D]/50 flex items-center justify-center">
                  <img src="/brand-logo.svg" alt="" className="w-6 h-6 object-contain" />
                </div>
              </div>
            </div>

            {/* Right Image Column: Field Archive & Inspiration */}
            <div className="lg:col-span-5 relative h-80 sm:h-[440px] lg:h-[480px] rounded-sm overflow-hidden bg-neutral-100 shadow-xs">
              <img
                src="/story-journey.jpg"
                alt="Documenting Indian heritage art"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#DEAF5D] block mb-1">
                  Atelier Archives · Gujarat Heritage
                </span>
                <p className="font-serif text-sm font-semibold leading-tight">
                  Documenting 12th-century solar geometry, stepwell jaali carvings, and ancient village folklore.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Decorative Scallop Arch Divider */}
        <ScallopDivider />

        {/* ======================================================== */}
        {/* SECTION 2: CRAFTSMANSHIP - PILLAR OF THE BRAND (Farida Gupta fg_content_split) */}
        {/* ======================================================== */}
        <div id="craft" className="scroll-mt-32">
          <div className="text-center mb-10 sm:mb-12">
            <span className="text-xs uppercase font-bold tracking-[0.25em] text-[#BF3B2C] block mb-2">
              The Artisan Standard
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-normal text-neutral-900">
              Craftsmanship: Pillar of the Brand
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white border border-neutral-200/90 rounded-sm p-6 sm:p-10 shadow-sm">
            
            {/* Left Image: Authentic Craft Workshop */}
            <div className="lg:col-span-5 relative h-80 sm:h-96 rounded-sm overflow-hidden bg-neutral-100">
              <img
                src="/story-craft.jpg"
                alt="Artisan block printing with teakwood blocks"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#DEAF5D] block mb-1">
                  Kutch & Saurashtra
                </span>
                <p className="font-serif text-sm font-semibold">
                  Carved Teakwood Blocks & Non-Toxic Japanese Plastisol Inks
                </p>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-7 space-y-5 text-neutral-700">
              <p className="text-sm sm:text-base leading-relaxed font-light">
                The brand grew from a simple belief: <strong className="font-semibold text-neutral-900">craftsmanship deserves a place in everyday life</strong>. We bring together heritage handblock geometric prints, sacred temple mandalas, and intricate mythological line-art to create pieces that feel both artisanal and effortless to wear.
              </p>
              <p className="text-sm sm:text-base leading-relaxed font-light">
                Designed for modern routines yet deeply anchored in tradition, our mission is to place craftsmanship in the flow of daily life, while uplifting the artisan communities and generational printers who have preserved these techniques across decades.
              </p>

              {/* 4 Cultural Pillars */}
              <div className="grid grid-cols-2 gap-3 pt-3">
                <div className="p-3 bg-[#FAF4EB] border border-[#DEAF5D]/40 rounded-xs">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#BF3B2C] block">
                    Kutch Ajrakh Grid
                  </span>
                  <span className="text-[11px] text-neutral-600">Astral star lattices & cosmic geometry</span>
                </div>
                <div className="p-3 bg-[#FAF4EB] border border-[#DEAF5D]/40 rounded-xs">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#BF3B2C] block">
                    Warli Village Art
                  </span>
                  <span className="text-[11px] text-neutral-600">Tribal harvest dance & community circles</span>
                </div>
                <div className="p-3 bg-[#FAF4EB] border border-[#DEAF5D]/40 rounded-xs">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#BF3B2C] block">
                    Vedic Line Art
                  </span>
                  <span className="text-[11px] text-neutral-600">Epic hero archetypes & sacred icons</span>
                </div>
                <div className="p-3 bg-[#FAF4EB] border border-[#DEAF5D]/40 rounded-xs">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#BF3B2C] block">
                    Temple Jaali Motifs
                  </span>
                  <span className="text-[11px] text-neutral-600">Architectural relief carvings & plumage</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Decorative Scallop Arch Divider */}
        <ScallopDivider />

        {/* ======================================================== */}
        {/* SECTION 3: ATELIER HORIZONTAL GALLERY (Farida Gupta fg_autoscroll_gallery) */}
        {/* ======================================================== */}
        <div>
          <div className="text-center mb-8">
            <span className="text-xs uppercase font-bold tracking-[0.25em] text-[#BF3B2C] block mb-1">
              Visual Chronicles
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-neutral-900">
              Moments from the Workshop & Studio
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {horizontalGallery.slice(0, 3).map((item) => (
              <div 
                key={item.id}
                className="group relative h-72 sm:h-80 rounded-sm overflow-hidden bg-neutral-100 border border-neutral-200/80 shadow-xs"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h4 className="font-serif text-lg font-bold leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-xs text-neutral-300 font-light mt-1">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Scallop Arch Divider */}
        <ScallopDivider />

        {/* ======================================================== */}
        {/* SECTION 4: A QUIET MOVEMENT BEGINNING (Farida Gupta fg_image_slider_with_content) */}
        {/* ======================================================== */}
        <div id="journey" className="scroll-mt-32">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs uppercase font-bold tracking-[0.25em] text-[#BF3B2C] block mb-2">
              Our Journey
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl text-neutral-900 font-normal leading-snug">
              A quiet movement was beginning, one built on craft, dignity, and collective growth.
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-5 text-sm sm:text-base leading-relaxed text-neutral-700 font-light text-justify sm:text-left">
              <p>
                Ugto Suraj began not in a corporate boardroom, but in rural workshops across Kutch and Saurashtra. We partnered with master woodblock carvers and traditional screen printers whose families had dedicated centuries to the craft. These artisans possessed incredible mastery, yet they were increasingly pressured to abandon their heritage trade for cheap factory labor.
              </p>
              <p>
                We worked side-by-side with them, learning how mineral pigments bond to long-staple cotton, how the humidity of Gujarat's dawn light affects screen tension, and how ancient temple mandala placements can be translated onto modern drop-shoulder tees without losing their sacred essence.
              </p>
              <p>
                Day by day, the artisan collective grew - not just in numbers, but in pride. The artisans weren't treated as outsourced vendors; they became co-creators of Ugto Suraj, receiving fair wages, dignified working conditions, and the recognition they rightfully deserved.
              </p>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 relative h-80 sm:h-96 rounded-sm overflow-hidden bg-neutral-100 shadow-md">
              <img
                src="/story-journey.jpg"
                alt="Ugto Suraj Artisans Collaboration"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#DEAF5D]">
                  Generational Pride
                </span>
                <p className="font-serif text-sm font-semibold">
                  Preserving India’s artisan heritage one garment at a time
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Decorative Scallop Arch Divider */}
        <ScallopDivider />

        {/* ======================================================== */}
        {/* SECTION 5: THE TURNING POINT (Farida Gupta fg_heritage_story Quote Card) */}
        {/* ======================================================== */}
        <div id="philosophy" className="scroll-mt-32">
          <div className="bg-[#BF3B2C] text-white rounded-sm p-8 sm:p-14 lg:p-16 relative overflow-hidden shadow-lg">
            {/* Decorative watermark solar mandala */}
            <div className="absolute -right-20 -bottom-20 w-80 h-80 opacity-10 pointer-events-none">
              <img src="/brand-logo.svg" alt="" className="w-full h-full object-contain invert brightness-0" />
            </div>

            <div className="max-w-3xl mx-auto text-center relative z-10">
              <Quote className="w-10 h-10 text-[#DEAF5D] mx-auto mb-4 opacity-75" />
              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal leading-relaxed text-white">
                "There comes a point in every creator’s life when the art demands its own space."
              </h3>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-light mt-6 max-w-2xl mx-auto">
                For years, commercial brands treated Indian art as a fleeting seasonal gimmick. We realised that if we truly wanted the craft and the artisans to shine, we needed to build Ugto Suraj - unfiltered, unrestricted, and completely honest to its roots. A brand that values people before product, intention before scale, and authentic cultural legacy above all else.
              </p>
              <div className="mt-6 pt-6 border-t border-white/20 inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#DEAF5D]" />
                <span className="text-xs font-mono uppercase tracking-widest text-[#DEAF5D]">
                  The Ugto Suraj Manifesto
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Scallop Arch Divider */}
        <ScallopDivider />

        {/* ======================================================== */}
        {/* SECTION 6: HERITAGE FINDS NEW WINGS (Farida Gupta fg_collection_with_content) */}
        {/* ======================================================== */}
        <div>
          <div className="text-center mb-12">
            <span className="text-xs uppercase font-bold tracking-[0.25em] text-[#BF3B2C] block mb-2">
              Contemporary Translation
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-normal text-neutral-900">
              Heritage Finds New Wings
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 max-w-xl mx-auto mt-2">
              Every garment begins with a real Indian tradition, redrawn for modern streetwear silhouettes in 100% pure combed cotton.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {threeWorldsData.map((world) => (
              <div 
                key={world.id}
                className="bg-white border border-neutral-200/90 rounded-sm overflow-hidden flex flex-col group shadow-xs hover:shadow-md transition-all duration-300"
              >
                <div className="relative h-72 sm:h-80 overflow-hidden bg-neutral-100">
                  <img
                    src={world.image}
                    alt={world.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#DEAF5D] block mb-1">
                      {world.artforms}
                    </span>
                    <h4 className="font-serif text-xl font-bold">
                      {world.title}
                    </h4>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    {world.desc}
                  </p>
                  <div className="pt-4 mt-4 border-t border-neutral-100">
                    <button
                      onClick={() => onNavigate && onNavigate('shop', world.title)}
                      className="text-xs font-semibold text-[#BF3B2C] group-hover:underline inline-flex items-center gap-1.5 uppercase tracking-wider cursor-pointer"
                    >
                      <span>Explore Collection</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Scallop Arch Divider */}
        <ScallopDivider />

        {/* ======================================================== */}
        {/* SECTION 7: COMMUNITY OF ARTISANS (Farida Gupta fg_collection_with_content) */}
        {/* ======================================================== */}
        <div id="community" className="scroll-mt-32">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase font-bold tracking-[0.25em] text-[#BF3B2C] block mb-2">
              Our Commitment
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl text-neutral-900 font-normal leading-snug">
              Today, our brand stands not just as a label, but as a community of artisans.
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 mt-2 max-w-lg mx-auto">
              Every garment represents more than one person’s skill; it embodies a chain of hands, each adding something essential.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-white border border-neutral-200/90 rounded-sm p-8 text-center shadow-xs">
              <div className="w-12 h-12 rounded-full bg-[#FAF4EB] border border-[#DEAF5D]/50 flex items-center justify-center mx-auto mb-4 text-[#BF3B2C]">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="font-serif text-3xl font-bold text-neutral-900 block mb-1">
                300+
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#BF3B2C] block mb-2">
                Generational Artisans
              </span>
              <p className="text-xs text-neutral-600 leading-relaxed font-light">
                Supporting block carvers, natural dyers, and screenprint masters across Gujarat & Rajasthan.
              </p>
            </div>

            <div className="bg-white border border-neutral-200/90 rounded-sm p-8 text-center shadow-xs">
              <div className="w-12 h-12 rounded-full bg-[#FAF4EB] border border-[#DEAF5D]/50 flex items-center justify-center mx-auto mb-4 text-[#BF3B2C]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="font-serif text-3xl font-bold text-neutral-900 block mb-1">
                100%
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#BF3B2C] block mb-2">
                Pure Combed Cotton
              </span>
              <p className="text-xs text-neutral-600 leading-relaxed font-light">
                Premium heavyweight single jersey, bio-washed and engineered for relaxed daily street comfort.
              </p>
            </div>

            <div className="bg-white border border-neutral-200/90 rounded-sm p-8 text-center shadow-xs">
              <div className="w-12 h-12 rounded-full bg-[#FAF4EB] border border-[#DEAF5D]/50 flex items-center justify-center mx-auto mb-4 text-[#BF3B2C]">
                <Compass className="w-6 h-6" />
              </div>
              <span className="font-serif text-3xl font-bold text-neutral-900 block mb-1">
                16-Ray
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#BF3B2C] block mb-2">
                Solar Dawn Vision
              </span>
              <p className="text-xs text-neutral-600 leading-relaxed font-light">
                Ugto Suraj means "the rising sun" - carrying India's oldest stories forward into every new morning.
              </p>
            </div>

          </div>
        </div>

        {/* Decorative Scallop Arch Divider */}
        <ScallopDivider />

        {/* ======================================================== */}
        {/* SECTION 8: CLOSING MANIFESTO BANNER (Farida Gupta Final Banner) */}
        {/* ======================================================== */}
        <div className="text-center bg-[#1E1E1E] text-white rounded-sm p-10 sm:p-16 relative overflow-hidden shadow-xl mb-12">
          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#DEAF5D] block">
              The Living Legacy
            </span>
            <h3 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-white leading-tight">
              Craftsmanship is not a trend, it is a legacy.
            </h3>
            <p className="font-serif text-sm sm:text-base text-[#DEAF5D] italic">
              "જૂની કળા, નવી સવાર - Old art, new morning."
            </p>
            <div className="pt-4">
              <button
                onClick={() => onNavigate && onNavigate('shop')}
                className="inline-flex items-center gap-2 bg-[#BF3B2C] hover:bg-[#a63124] text-white text-xs font-bold uppercase tracking-[0.2em] px-8 py-4 transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
              >
                <span>Shop The Collections</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
