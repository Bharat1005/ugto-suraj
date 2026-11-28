import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Star, 
  Heart, 
  Share2, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Sparkles, 
  Layers, 
  ChevronDown, 
  ChevronUp, 
  Check, 
  Maximize2, 
  X, 
  Info, 
  Ruler, 
  ShoppingBag,
  ExternalLink,
  Flame,
  Bell
} from 'lucide-react';
import { sizeGuideData, productsData } from '../../data/productsData';
import NotifyMeModal from '../Common/NotifyMeModal';

export default function ProductDetailPage({ 
  product, 
  onBackToShop, 
  onSelectProduct, 
  onAddToCart,
  onNavigateHome,
  wishlistIds = [],
  onToggleWishlist
}) {
  // Gallery state (photoshoot angles only)
  const galleryItems = (product.gallery || [
    { id: 'front', label: 'Front View', url: product.frontImage, type: 'photo' },
    { id: 'back', label: 'Back View', url: product.backImage, type: 'photo' }
  ]).filter((item) => item.type !== 'blueprint');
  
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.color || "Jet Onyx Black");
  const [selectedSize, setSelectedSize] = useState("L");
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isZoomModalOpen, setIsZoomModalOpen] = useState(false);
  const [isNotifyModalOpen, setIsNotifyModalOpen] = useState(false);
  
  // Pincode Estimator State
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState(null);
  const [isCheckingPin, setIsCheckingPin] = useState(false);

  // Accordion state
  const [openAccordions, setOpenAccordions] = useState({
    story: true,
    placements: true,
    fabric: false,
    care: false,
    shipping: false
  });

  const toggleAccordion = (key) => {
    setOpenAccordions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const currentMedia = galleryItems[activeMediaIndex] || galleryItems[0];

  // Pincode checker
  const handleCheckPincode = (e) => {
    e.preventDefault();
    if (pincode.length === 6) {
      setIsCheckingPin(true);
      setTimeout(() => {
        setIsCheckingPin(false);
        setPincodeResult({
          valid: true,
          deliveryDate: "Estimated delivery within 2 to 4 business days",
          shippingText: "Eligible for Free Pan-India Express Delivery & Cash on Delivery"
        });
      }, 500);
    }
  };

  // Add to Bag action
  const handleAdd = () => {
    onAddToCart({
      id: product.id,
      name: product.name,
      craft: product.craft,
      price: product.price,
      size: selectedSize,
      qty: quantity,
      image: product.frontImage,
      color: selectedColor
    });
  };

  // Related products
  const relatedProducts = productsData.filter(p => p.id !== product.id).slice(0, 3);

  return (
    <div className="bg-[#FAF4EB]/30 min-h-screen pt-28 sm:pt-32 pb-24 text-neutral-800">
      
      {/* Top Breadcrumb & Back Bar */}
      <div className="bg-white border-b border-neutral-200/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <nav className="flex items-center gap-2 text-xs text-neutral-500 overflow-x-auto no-scrollbar py-1">
            <button 
              onClick={onNavigateHome} 
              className="hover:text-[#BF3B2C] transition-colors shrink-0"
            >
              Home
            </button>
            <span>/</span>
            <button 
              onClick={onBackToShop} 
              className="hover:text-[#BF3B2C] transition-colors shrink-0"
            >
              Shop
            </button>
            <span>/</span>
            <span className="text-neutral-400 shrink-0">{product.category}</span>
            <span>/</span>
            <span className="text-neutral-900 font-semibold truncate max-w-xs">{product.name}</span>
          </nav>

          <button
            onClick={onBackToShop}
            className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-neutral-800 hover:text-[#BF3B2C] transition-colors shrink-0 ml-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Catalog</span>
          </button>
        </div>
      </div>

      {/* Main PDP Grid: Left Gallery + Right Purchase Specs */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          
          {/* ======================================================== */}
          {/* LEFT COLUMN: MULTI-ANGLE GALLERY & RAW BLUEPRINT VIEWER (Sticky) */}
          {/* ======================================================== */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4 lg:sticky lg:top-28 self-start">
            
            {/* Thumbnails Strip */}
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto no-scrollbar shrink-0 md:w-24 max-h-[640px]">
              {galleryItems.map((item, idx) => {
                const isActive = activeMediaIndex === idx;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveMediaIndex(idx)}
                    className={`relative w-18 h-24 md:w-20 md:h-26 rounded overflow-hidden border-2 transition-all shrink-0 bg-neutral-100 ${
                      isActive 
                        ? 'border-[#BF3B2C] ring-2 ring-[#BF3B2C]/20 shadow-md scale-102' 
                        : 'border-neutral-200 hover:border-neutral-400 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.url}
                      alt={item.label}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>

            {/* Main Stage Image Viewer */}
            <div className="flex-1 relative bg-white border border-neutral-200 rounded-sm overflow-hidden group">
              
              {/* Badges Overlay */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 items-start pointer-events-none">
                {product.badge && (
                  <span className="text-[11px] font-bold tracking-widest uppercase px-2.5 py-1 bg-black text-white rounded-xs shadow-md">
                    {product.badge}
                  </span>
                )}
                <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 bg-[#FAF4EB] text-[#BF3B2C] border border-[#DEAF5D]/60 rounded-xs shadow-xs">
                  {product.world}
                </span>
              </div>

              {/* Fullscreen Zoom Trigger Button */}
              <button
                onClick={() => setIsZoomModalOpen(true)}
                title="Full Screen High-Res Zoom"
                className="absolute top-4 right-4 z-10 p-2 bg-white/90 hover:bg-white text-neutral-800 rounded-full shadow-md transition-transform hover:scale-110"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              {/* Main Image Stage */}
              <div 
                className="w-full aspect-[3/4] flex items-center justify-center bg-neutral-100 cursor-zoom-in"
                onClick={() => setIsZoomModalOpen(true)}
              >
                <img
                  src={currentMedia.url}
                  alt={currentMedia.label}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-102"
                />
              </div>

              {/* Caption Bar */}
              <div className="p-3 bg-neutral-50/90 border-t border-neutral-200 flex items-center justify-between text-xs text-neutral-600">
                <span className="font-medium flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#BF3B2C]" />
                  {currentMedia.label}
                </span>
                <span className="text-[11px] text-neutral-400">
                  Angle {activeMediaIndex + 1} of {galleryItems.length}
                </span>
              </div>

            </div>

          </div>

          {/* ======================================================== */}
          {/* RIGHT COLUMN: PRODUCT SPECS, PRICING, PINCODE & ACCORDIONS */}
          {/* ======================================================== */}
          <div className="lg:col-span-5 flex flex-col justify-start space-y-6">
            
            {/* Brand Motto & Product Header */}
            <div>
              <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.2em] text-[#BF3B2C] uppercase mb-1.5">
                <span>UGTO SURAJ · ઊગતો સૂરજ</span>
                <span className="font-mono text-neutral-400 font-normal">{product.code}</span>
              </div>
              
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-900 leading-tight">
                {product.name}
              </h1>

              {/* Craft Placement Summary */}
              <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                {product.craft}
              </p>

              {/* Rating & Social Proof */}
              <div className="flex items-center gap-3 mt-3 pb-4 border-b border-neutral-200">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-bold text-neutral-900">{product.rating}</span>
                <span className="text-neutral-400 text-xs">•</span>
                <span className="text-xs text-neutral-500 hover:text-neutral-800 cursor-pointer underline">
                  {product.reviewCount} Verified Customer Reviews
                </span>
              </div>
            </div>

            {/* Exclusive Atelier Drop Notice (Replaces Price as requested) */}
            <div className="bg-[#FAF4EB]/70 p-4 rounded-sm border border-[#DEAF5D]/50 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#BF3B2C] block">
                  Limited Atelier Small Batch Drop
                </span>
                <span className="text-sm font-serif font-medium text-neutral-900 mt-0.5 block">
                  Exclusive Indian Cultural Streetwear Edition
                </span>
              </div>
              <span className="text-[10px] bg-[#BF3B2C] text-white px-2.5 py-1 font-bold uppercase tracking-wider rounded-xs">
                Opening Soon
              </span>
            </div>

            {/* Authentic Color Tone */}
            {product.color && (
              <div className="pt-1">
                <span className="text-xs font-bold tracking-wider uppercase text-neutral-800">
                  Signature Palette: <span className="text-neutral-600 font-medium font-mono normal-case ml-1">{product.color}</span>
                </span>
              </div>
            )}

            {/* Size Selector with Size Guide */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-bold tracking-wider uppercase text-neutral-800">
                  Select Size
                </span>
                <button
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1 text-xs text-[#BF3B2C] hover:underline font-semibold"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size Guide & Fit Chart</span>
                </button>
              </div>

              {/* Size Buttons */}
              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((sz) => {
                  const isSelected = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`py-3 text-xs font-bold rounded-sm border transition-all text-center ${
                        isSelected
                          ? 'bg-neutral-900 text-white border-neutral-900 shadow-sm'
                          : 'bg-white text-neutral-800 border-neutral-300 hover:border-neutral-500'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>

              {/* Low Stock Indicator */}
              <div className="flex items-center gap-1.5 text-[11px] text-amber-700 mt-2 font-medium">
                <Flame className="w-3.5 h-3.5 text-amber-600 fill-amber-600" />
                <span>Only {product.stockCount || 5} units left in stock — hand-printed small batch run</span>
              </div>
            </div>

            {/* Action Bar: Notify Me When Available & Wishlist */}
            <div className="space-y-3 pt-2">
              <div className="flex gap-3">
                {/* NOTIFY ME BUTTON */}
                <button
                  type="button"
                  onClick={() => setIsNotifyModalOpen(true)}
                  className="flex-1 py-4 px-6 bg-[#BF3B2C] hover:bg-[#a63023] text-white rounded-sm font-bold text-xs sm:text-sm tracking-widest uppercase transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <Bell className="w-4 h-4" />
                  <span>NOTIFY ME WHEN AVAILABLE</span>
                </button>

                {/* Wishlist Button */}
                <button
                  type="button"
                  onClick={() => onToggleWishlist && onToggleWishlist(product.id)}
                  className={`p-4 border rounded-sm transition-colors cursor-pointer ${
                    wishlistIds.includes(product.id)
                      ? 'border-red-300 bg-red-50 text-red-600' 
                      : 'border-neutral-300 bg-white text-neutral-600 hover:text-black'
                  }`}
                  title={wishlistIds.includes(product.id) ? "Remove from Wishlist" : "Save to Wishlist"}
                >
                  <Heart className={`w-4 h-4 ${wishlistIds.includes(product.id) ? 'fill-red-600 text-red-600' : ''}`} />
                </button>
              </div>

              <p className="text-[11px] text-center text-neutral-500 font-light">
                🔔 Register your contact number or email to receive private early access as soon as orders open.
              </p>
            </div>

            {/* PINCODE ESTIMATOR */}
            <div className="border border-neutral-200 bg-white p-4 rounded-sm space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-neutral-800 uppercase">
                <Truck className="w-4 h-4 text-[#BF3B2C]" />
                <span>Estimate Delivery & COD Availability</span>
              </div>
              <form onSubmit={handleCheckPincode} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit Pincode (e.g. 380001)"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  className="flex-1 text-xs border border-neutral-300 px-3 py-2 rounded-sm focus:outline-none focus:border-[#BF3B2C]"
                />
                <button
                  type="submit"
                  disabled={pincode.length !== 6 || isCheckingPin}
                  className="px-4 py-2 bg-neutral-900 disabled:bg-neutral-300 text-white text-xs font-bold uppercase rounded-sm transition-colors"
                >
                  {isCheckingPin ? "Checking..." : "Check"}
                </button>
              </form>
              {pincodeResult && (
                <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded text-xs text-emerald-800 space-y-1">
                  <div className="font-bold flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{pincodeResult.deliveryDate}</span>
                  </div>
                  <p className="text-[11px] text-emerald-700">{pincodeResult.shippingText}</p>
                </div>
              )}
            </div>

            {/* TRUST BADGES */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-neutral-200 text-center">
              <div className="p-2.5 bg-white border border-neutral-100 rounded-sm">
                <ShieldCheck className="w-4 h-4 mx-auto text-[#BF3B2C] mb-1" />
                <span className="text-[10px] font-bold text-neutral-800 block">100% Authentic</span>
                <span className="text-[9px] text-neutral-400">Indian Folklore Craft</span>
              </div>
              <div className="p-2.5 bg-white border border-neutral-100 rounded-sm">
                <Truck className="w-4 h-4 mx-auto text-[#BF3B2C] mb-1" />
                <span className="text-[10px] font-bold text-neutral-800 block">Free Express</span>
                <span className="text-[9px] text-neutral-400">Pan-India Delivery</span>
              </div>
              <div className="p-2.5 bg-white border border-neutral-100 rounded-sm">
                <RotateCcw className="w-4 h-4 mx-auto text-[#BF3B2C] mb-1" />
                <span className="text-[10px] font-bold text-neutral-800 block">7-Day Exchanges</span>
                <span className="text-[9px] text-neutral-400">Hassle-Free Returns</span>
              </div>
            </div>

            {/* ACCORDIONS: Story, Placements, Fabric Specs, Care Instructions */}
            <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200 pt-2">
              
              {/* 1. Story & Heritage Source */}
              {product.story && (
                <div className="py-3.5">
                  <button
                    onClick={() => toggleAccordion('story')}
                    className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-neutral-900 text-left"
                  >
                    <span>Story & Cultural Origin</span>
                    {openAccordions.story ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {openAccordions.story && (
                    <div className="mt-3 text-xs text-neutral-600 space-y-2 leading-relaxed">
                      <div className="font-semibold text-neutral-900">{product.story.title}</div>
                      <div className="text-[11px] text-[#BF3B2C] font-medium">Origin: {product.story.origin}</div>
                      <p className="italic text-neutral-500 bg-[#FAF4EB] p-2.5 rounded-sm border-l-2 border-[#DEAF5D]">
                        "{product.story.quote}"
                      </p>
                      <p>{product.story.description}</p>
                    </div>
                  )}
                </div>
              )}

              {/* 2. Art & Print Placements */}
              {product.artPlacements && (
                <div className="py-3.5">
                  <button
                    onClick={() => toggleAccordion('placements')}
                    className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-neutral-900 text-left"
                  >
                    <span>Art & Print Placements</span>
                    {openAccordions.placements ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {openAccordions.placements && (
                    <div className="mt-3 space-y-2">
                      {product.artPlacements.map((plc, i) => (
                        <div key={i} className="text-xs p-2 bg-neutral-50 rounded border border-neutral-100 flex items-start gap-2">
                          <span className="font-bold text-neutral-900 shrink-0 min-w-24">{plc.part}:</span>
                          <span className="text-neutral-600">{plc.detail}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 3. Fabric & Fit */}
              {product.fabricSpecs && (
                <div className="py-3.5">
                  <button
                    onClick={() => toggleAccordion('fabric')}
                    className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-neutral-900 text-left"
                  >
                    <span>Fabric, Silhouette & Construction</span>
                    {openAccordions.fabric ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {openAccordions.fabric && (
                    <ul className="mt-3 space-y-1.5 text-xs text-neutral-600 list-disc pl-4">
                      {product.fabricSpecs.map((spec, i) => (
                        <li key={i}>{spec}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {/* 4. Wash & Care */}
              {product.careInstructions && (
                <div className="py-3.5">
                  <button
                    onClick={() => toggleAccordion('care')}
                    className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-neutral-900 text-left"
                  >
                    <span>Wash & Garment Care</span>
                    {openAccordions.care ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {openAccordions.care && (
                    <ul className="mt-3 space-y-1.5 text-xs text-neutral-600 list-disc pl-4">
                      {product.careInstructions.map((care, i) => (
                        <li key={i}>{care}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

            </div>

          </div>

        </div>

        {/* ======================================================== */}
        {/* BOTTOM SECTION: COMPLETE THE LOOK / RELATED HERITAGE ART */}
        {/* ======================================================== */}
        <div className="mt-20 pt-12 border-t border-neutral-200">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#BF3B2C] uppercase block mb-1">
              CURATED ENSEMBLE
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-900">
              Complete the Look
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1">
              Pair your cultural graphic tee with coordinated bottomwear and heritage layerings.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <div
                key={rel.id}
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  onSelectProduct(rel);
                }}
                className="group bg-white border border-neutral-200 rounded-sm overflow-hidden flex flex-col cursor-pointer hover:shadow-lg transition-all"
              >
                <div className="aspect-[4/5] bg-neutral-100 overflow-hidden relative">
                  <img
                    src={rel.frontImage}
                    alt={rel.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 bg-black/80 text-white rounded-xs">
                      {rel.category}
                    </span>
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-neutral-400 font-mono">{rel.code}</span>
                    <h4 className="font-serif text-sm font-bold text-neutral-900 group-hover:text-[#BF3B2C] transition-colors leading-snug mt-0.5">
                      {rel.name}
                    </h4>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between pt-2 border-t border-neutral-100">
                    <span className="font-serif text-sm font-bold text-neutral-900">
                      ₹{rel.price.toLocaleString()}
                    </span>
                    <span className="text-[11px] font-semibold text-[#BF3B2C] group-hover:underline">
                      View Details →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* FULLSCREEN IMAGE ZOOM MODAL */}
      {isZoomModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4"
          onClick={() => setIsZoomModalOpen(false)}
        >
          <button
            onClick={() => setIsZoomModalOpen(false)}
            className="absolute top-6 right-6 text-white/80 hover:text-white p-2 rounded-full bg-white/10 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-4xl max-h-[85vh] p-4 flex items-center justify-center">
            <img
              src={currentMedia.url}
              alt={currentMedia.label}
              className="max-w-full max-h-[80vh] object-contain rounded"
            />
          </div>
          <div className="text-white text-xs mt-3 font-medium tracking-wide">
            {currentMedia.label} • {product.name}
          </div>
        </div>
      )}

      {/* SIZE GUIDE MODAL */}
      {isSizeGuideOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsSizeGuideOpen(false)}
        >
          <div 
            className="bg-white rounded-lg max-w-xl w-full p-6 text-neutral-800 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsSizeGuideOpen(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-800"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#BF3B2C] uppercase mb-1">
              <Ruler className="w-4 h-4" />
              Fit & Measurement Chart
            </div>
            <h3 className="font-serif text-xl font-bold text-neutral-900 mb-2">
              Oversized Streetwear Tee Size Guide
            </h3>
            <p className="text-xs text-neutral-600 mb-4">
              All our oversized tees are cut with relaxed drop shoulders and a generous torso drape. If you prefer a standard fitted silhouette, we recommend sizing down one size.
            </p>

            {/* Table */}
            <div className="overflow-x-auto border border-neutral-200 rounded">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#FAF4EB] text-neutral-900 font-bold border-b border-neutral-200">
                  <tr>
                    <th className="py-2.5 px-3">Size</th>
                    <th className="py-2.5 px-3">Chest</th>
                    <th className="py-2.5 px-3">Length</th>
                    <th className="py-2.5 px-3">Shoulder</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {sizeGuideData.map((row) => (
                    <tr key={row.size} className="hover:bg-neutral-50">
                      <td className="py-2.5 px-3 font-bold text-neutral-900">{row.size}</td>
                      <td className="py-2.5 px-3">{row.chestInches} ({row.chestCm})</td>
                      <td className="py-2.5 px-3">{row.lengthInches} ({row.lengthCm})</td>
                      <td className="py-2.5 px-3">{row.shoulderInches} ({row.shoulderCm})</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 p-3 bg-neutral-50 rounded text-[11px] text-neutral-600 flex items-start gap-2">
              <Info className="w-4 h-4 text-[#BF3B2C] shrink-0 mt-0.5" />
              <span>Model is 6'1" (185 cm) wearing Size L. Heavyweight single jersey fabric pre-shrunk for consistent fit across multiple washes.</span>
            </div>
          </div>
        </div>
      )}

      {/* Notify Me Early Access Modal */}
      <NotifyMeModal
        isOpen={isNotifyModalOpen}
        onClose={() => setIsNotifyModalOpen(false)}
        product={product}
        selectedSize={selectedSize}
      />

    </div>
  );
}
