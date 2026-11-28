// UGTO SURAJ (ઊગતો સૂરજ) - Brand Content from Official Brochure & Website
// "Old art, new morning." (જૂની કળા, નવી સવાર)

export const brandInfo = {
  name: "UGTO SURAJ",
  gujarati: "ઊગતો સૂરજ",
  tagline: "Old art, new morning.",
  gujaratiTagline: "જૂની કળા, નવી સવાર",
  mission: "A new day for India's stories. Folk art, mythology and timeless Indian design, reborn as everyday streetwear.",
  meaning: "Ugto Suraj means 'the rising sun.' We're bringing India's oldest art, stories and symbols back into everyday life, one design at a time.",
  colors: {
    terracotta: "#BF3B2C",
    cream: "#F5EAD6",
    creamLight: "#FAF4EB",
    gold: "#DEAF5D",
    charcoal: "#1E1E1E"
  },
  social: {
    instagram: "https://www.instagram.com/ugtosuraj_official/",
    linkedin: "https://www.linkedin.com/company/ugto-suraj"
  }
};

export const announcements = [
  {
    id: 1,
    text: "UGTO SURAJ (ઊગતો સૂરજ) • Old art, new morning. Reborn as everyday streetwear",
    highlight: "EXPLORE THE COLLECTION",
    link: "#shop"
  },
  {
    id: 2,
    text: "A New Day For India's Stories • Folk Art, Mythology & Timeless Indian Heritage",
    highlight: "DISCOVER THE THREE WORLDS",
    link: "#three-worlds"
  },
  {
    id: 3,
    text: "Wear A Story • Authentic Indian Streetwear Crafted In Pure Combed Cotton",
    highlight: "SHOP NOW",
    link: "#shop"
  }
];

// The Three Design Worlds (Official Brochure Part 1, Page 3 & Part 2, Page 7)
export const threeWorldsData = [
  {
    id: 'folk-art',
    title: 'Folk Art',
    artforms: 'Warli villages, Lippan mirror-work, Rogan, Pithora and Ajrakh',
    desc: 'Art made by communities, now made to wear. Living traditions from India\'s villages, crafted for contemporary streets.',
    image: '/products/product-warli-ajrakh-headroom.jpg',
    link: '#shop'
  },
  {
    id: 'mythology',
    title: 'Mythology',
    artforms: 'Ramayana, Mahabharata and the Puranas',
    desc: 'Epic heroes, celestial beings and the legends of the Ramayana, the Mahabharata and the Puranas, retold in bold modern lines.',
    image: '/products/product-ramayana-archer.jpg',
    link: '#shop'
  },
  {
    id: 'heritage',
    title: 'Indian Heritage',
    artforms: 'Temple architecture, Mughal patterns, Madhubani, Kalamkari, Bandhani',
    desc: 'Temple architecture, Mughal patterns, Madhubani, Kalamkari, Bandhani, rangoli and the motifs of everyday India. A whole civilisation\'s design language.',
    image: '/products/product-temple-reliefs.jpg',
    link: '#shop'
  }
];

// Indian Art Forms 6-Card Grid (Screenshot 3 layout)
export const indianArtData = [
  {
    id: 'ajrakh',
    title: 'AJRAKH GEOMETRY',
    subtitle: 'Cosmic grid & astral constellations from Kutch',
    image: '/products/product-warli-ajrakh-headroom.jpg',
    link: '#shop'
  },
  {
    id: 'sanskrit',
    title: 'SANSKRIT & VEDIC TEXT',
    subtitle: 'Sacred shlokas in minimalist contemporary typography',
    image: '/products/product-ramayana-archer.jpg',
    link: '#shop'
  },
  {
    id: 'pithora',
    title: 'PITHORA & LIPPAN ART',
    subtitle: 'Rann of Kutch tribal motifs & mirror work geometry',
    image: '/products/product-warli-ajrakh-headroom.jpg',
    link: '#shop'
  },
  {
    id: 'kalamkari',
    title: 'KALAMKARI LEGENDS',
    subtitle: 'Mythic deities, celestial beings & the tree of life',
    image: '/products/product-ramayana-archer.jpg',
    link: '#shop'
  },
  {
    id: 'mandala',
    title: 'SURYA MANDALA SOLAR DISC',
    subtitle: 'Sacred sun disc geometry embodying the rising sun',
    image: '/hero-fashion.jpg',
    link: '#shop'
  },
  {
    id: 'temple-relief',
    title: 'TEMPLE STONE RELIEFS',
    subtitle: 'Architectural carvings of Hampi, Konark and Khajuraho',
    image: '/products/product-temple-reliefs.jpg',
    link: '#shop'
  }
];

// About & Brand Story matching User Reference Layout
export const storyData = {
  links: [
    { name: "Founder's Story", href: "/pages/about-us" },
    { name: "Our Journey", href: "/pages/about-us#journey" },
    { name: "Contact Us", href: "/pages/contact" },
    { name: "Careers", href: "/#vip" }
  ],
  cards: [
    {
      id: 'founder',
      title: "FOUNDER'S STORY",
      image: '/story-founder.jpg',
      link: '/pages/about-us'
    },
    {
      id: 'journey',
      title: "OUR JOURNEY",
      image: '/story-journey.jpg',
      link: '/pages/about-us#journey'
    },
    {
      id: 'craft',
      title: "THE CRAFT JOURNAL",
      image: '/story-craft.jpg',
      link: '/pages/about-us#craft'
    }
  ]
};

// Curated, Uncluttered Shop Categories (Solved text overlap from user image)
export const shopData = {
  categories: [
    {
      title: "SILHOUETTES",
      items: [
        { name: "Round Neck T-Shirts", badge: "Core" },
        { name: "Oversized Streetwear Tees", badge: "Signature" },
        { name: "Polo T-Shirts (Collared)", badge: "Classic" },
        { name: "Drop-Shoulder Relaxed Tees", badge: "Trending" },
        { name: "Fleece Hoodies & Sweatshirts", badge: "Winter" },
        { name: "Multi-Pocket Cargo Pants", badge: "Popular" }
      ]
    },
    {
      title: "THE THREE WORLDS",
      items: [
        { name: "Folk Art (Warli & Lippan)", badge: "Village Art" },
        { name: "Pithora & Kutch Rogan", badge: "Living Craft" },
        { name: "Mythology (Epic Heroes)", badge: "Legends" },
        { name: "Vedic Sanskrit Shlokas", badge: "Scripture" },
        { name: "Temple Stone Carvings", badge: "Architecture" },
        { name: "Madhubani & Kalamkari", badge: "Civilization" }
      ]
    },
    {
      title: "SIGNATURE EDITS",
      items: [
        { name: "Ugto Suraj Solar Disc Drop", badge: "Bestseller" },
        { name: "Sacred Ajrakh Astral Geometry", badge: "Iconic" },
        { name: "Ramayana Epic Line Art", badge: "New" },
        { name: "Mughal Jaali & Floral Geometry", badge: "Heritage" },
        { name: "Pure Solid Essentials (Plain)", badge: "Core" },
        { name: "Limited Edition Artisan Drops", badge: "Exclusive" }
      ]
    }
  ],
  featured: {
    title: "SURYA MANDALA SOLAR DISC",
    subtitle: "The Rising Sun Oversized Tee in Pure Combed Cotton",
    desc: "Inspired by ancient solar worship & Gujarati temple architecture.",
    tag: "SIGNATURE DROP",
    image: "/hero-fashion.jpg",
    link: "#shop",
    buttonText: "SHOP NOW"
  },
  featuredCard: {
    title: "SURYA MANDALA SOLAR DISC",
    subtitle: "The Rising Sun Oversized Tee in Pure Combed Cotton",
    desc: "Inspired by ancient solar worship & Gujarati temple architecture.",
    tag: "SIGNATURE DROP",
    image: "/hero-fashion.jpg",
    link: "#shop",
    buttonText: "SHOP NOW"
  }
};

// Global Country / Currency Configuration
export const countries = [
  { code: 'IN', name: 'India', currency: 'INR', symbol: '₹', flag: '🇮🇳' },
  { code: 'US', name: 'United States', currency: 'USD', symbol: '$', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP', symbol: '£', flag: '🇬🇧' },
  { code: 'AE', name: 'UAE', currency: 'AED', symbol: 'AED', flag: '🇦🇪' },
  { code: 'CA', name: 'Canada', currency: 'CAD', symbol: '$', flag: '🇨🇦' },
  { code: 'AU', name: 'Australia', currency: 'AUD', symbol: '$', flag: '🇦🇺' },
  { code: 'DE', name: 'Germany', currency: 'EUR', symbol: '€', flag: '🇩🇪' },
  { code: 'SG', name: 'Singapore', currency: 'SGD', symbol: '$', flag: '🇸🇬' }
];

// Sample Initial Cart
export const sampleCartItems = [
  {
    id: 101,
    name: "Surya Mandala Oversized T-Shirt",
    craft: "100% Pure Combed Cotton • Solar Disc Art",
    price: 1499,
    size: "L",
    qty: 1,
    image: "/hero-fashion.jpg"
  }
];


// New Launch & Fresh Artisanal Drops
export const newLaunchData = {
  tagline: "WINTER 2026 DROPS",
  items: [
    {
      title: "Mandala Front Art Drop",
      subtitle: "Chest crest, sleeve band & bottom-left mandala arc",
      image: "/products/t1-model-front.jpg",
      link: "#shop"
    },
    {
      title: "Vertical Spine Back Art",
      subtitle: "Intricate diamond heritage artwork down the back spine",
      image: "/products/t1-model-back.jpg",
      link: "#shop"
    },
    {
      title: "Royal Mayura Peacock",
      subtitle: "Vibrant peacock statement back art on oversized streetwear tee",
      image: "/products/t3-model-back.jpg",
      link: "#shop"
    }
  ]
};

// Offers & Cultural Heritage Promotions
export const saleData = {
  banners: [
    {
      discount: "LAUNCH PRIVILEGE · FLAT 15% OFF",
      title: "Welcome to Ugto Suraj",
      desc: "Enjoy 15% off your first cultural graphic tee order with complimentary pan-India shipping.",
      code: "SURYA15",
      link: "#shop"
    },
    {
      discount: "HERITAGE BUNDLE · SAVE ₹800",
      title: "Any 2 Oversized Cultural Tees",
      desc: "Select two tees from the Folk Art, Mythology, or Heritage collections and receive instant savings.",
      code: "TWOWORLDS",
      link: "#shop"
    }
  ]
};
