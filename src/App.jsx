import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header/Header';
import HeroSection from './components/Hero/HeroSection';
import ShopPage from './components/Shop/ShopPage';
import ProductDetailPage from './components/Product/ProductDetailPage';
import FounderStoryPage from './components/Story/FounderStoryPage';
import ContactPage from './components/Contact/ContactPage';
import WishlistPage from './components/Wishlist/WishlistPage';
import Footer from './components/Footer/Footer';
import PasswordGate from './components/Common/PasswordGate';
import { Analytics } from '@vercel/analytics/react';
import { sampleCartItems } from './data/navigationData';
import { productsData } from './data/productsData';
import { updatePageSeo } from './utils/seoHelper';
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState(sampleCartItems);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // View state: 'home' | 'shop' | 'product' | 'story' | 'contact' | 'wishlist'
  const [view, setView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(productsData[0]);
  const [activeCategory, setActiveCategory] = useState("All Items");
  const [searchQuery, setSearchQuery] = useState("");

  // Wishlist state initialized from localStorage (default 3 curated items matching header)
  const [wishlistIds, setWishlistIds] = useState(() => {
    try {
      const stored = localStorage.getItem('ugtosuraj_wishlist');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Storage read error:', e);
    }
    return [101, 102, 103];
  });

  const handleToggleWishlist = (productId) => {
    setWishlistIds((prev) => {
      const next = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      try {
        localStorage.setItem('ugtosuraj_wishlist', JSON.stringify(next));
      } catch (e) {
        console.warn('Storage write error:', e);
      }
      return next;
    });
  };

  // Route parser supporting clean HTML5 URLs (/shop, /product/101, /pages/about-us) & hash fallbacks
  const parseCurrentRoute = useCallback(() => {
    const pathname = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    const searchParams = new URLSearchParams(window.location.search);

    // 1. Product Detail Page: /product/:id or #product-:id
    let prodId = null;
    if (pathname.startsWith('/product/')) {
      const seg = pathname.replace('/product/', '').split('/')[0];
      prodId = parseInt(seg, 10);
    } else if (hash.startsWith('#product-')) {
      prodId = parseInt(hash.replace('#product-', ''), 10);
    }

    if (prodId) {
      const match = productsData.find((p) => p.id === prodId);
      if (match) {
        setSelectedProduct(match);
        setView('product');
        // Clean URL to proper /product/:id
        const cleanUrl = `/product/${match.id}`;
        if (window.location.pathname !== cleanUrl || window.location.hash) {
          window.history.replaceState({ view: 'product', id: match.id }, '', cleanUrl);
        }
        updatePageSeo({
          title: `${match.name}`,
          description: `${match.story?.quote || match.craft}. 100% Pure Combed Cotton, bio-washed with high-density archival prints.`,
          url: `https://ugtosuraj.com/product/${match.id}`,
          image: match.frontImage,
          type: "product"
        });
        return;
      }
    }

    // 2. Founder's Story / About Us: /pages/about-us, /about-us, /story, #our-story
    if (pathname === '/pages/about-us' || pathname === '/about-us' || pathname === '/story' || hash.startsWith('#our-story')) {
      setView('story');
      if (window.location.pathname !== '/pages/about-us' || window.location.hash) {
        window.history.replaceState({ view: 'story' }, '', '/pages/about-us');
      }
      updatePageSeo({
        title: "Founder's Story | UGTO SURAJ (ઊગતો સૂરજ)",
        description: "Over decades of Indian folk art, temple architecture, and a new morning for cultural streetwear. Discover the story behind UGTO SURAJ.",
        url: "https://ugtosuraj.com/pages/about-us",
        image: "/story-founder.jpg",
        type: "article"
      });
      return;
    }

    // 2b. Contact Us: /pages/contact, /contact, #contact
    if (pathname === '/pages/contact' || pathname === '/contact' || hash.startsWith('#contact')) {
      setView('contact');
      if (window.location.pathname !== '/pages/contact' || window.location.hash) {
        window.history.replaceState({ view: 'contact' }, '', '/pages/contact');
      }
      updatePageSeo({
        title: "Contact Us | UGTO SURAJ (ઊગતો સૂરજ) Atelier Concierge",
        description: "Connect with the UGTO SURAJ atelier for order assistance, sizing, exchange, custom craft inquiries, and offline pop-up exhibitions.",
        url: "https://ugtosuraj.com/pages/contact",
        image: "/story-journey.jpg",
        type: "website"
      });
      return;
    }

    // 2c. Wishlist: /wishlist, /pages/wishlist, #wishlist
    if (pathname === '/wishlist' || pathname === '/pages/wishlist' || hash.startsWith('#wishlist')) {
      setView('wishlist');
      if (window.location.pathname !== '/wishlist' || window.location.hash) {
        window.history.replaceState({ view: 'wishlist' }, '', '/wishlist');
      }
      updatePageSeo({
        title: "My Wishlist | UGTO SURAJ (ઊગતો સૂરજ)",
        description: "Your curated vault of Indian cultural streetwear, sacred geometry, and archival oversized silhouettes.",
        url: "https://ugtosuraj.com/wishlist",
        image: "/hero-campaign-banner.jpg",
        type: "website"
      });
      return;
    }

    // 3. Shop Page: /shop, /search, #shop, #sale, #new-drops, #crafts
    if (pathname === '/shop' || pathname.startsWith('/shop/') || pathname.startsWith('/search') || hash.startsWith('#shop') || hash.startsWith('#sale') || hash.startsWith('#offers') || hash.startsWith('#new-drops') || hash.startsWith('#crafts') || hash.startsWith('#indian-art')) {
      let cat = searchParams.get('category');
      let q = searchParams.get('q') || '';
      
      if (!cat && hash.includes('?')) {
        const hashParams = new URLSearchParams(hash.split('?')[1]);
        cat = hashParams.get('category');
        if (!q) q = hashParams.get('q') || '';
      }

      if (!cat) {
        if (hash.startsWith('#sale') || hash.startsWith('#offers')) cat = "Sale";
        else if (hash.startsWith('#new-drops') || hash.startsWith('#new-launch')) cat = "New Drops";
        else if (hash.startsWith('#crafts') || hash.startsWith('#indian-art')) cat = "Folk Art & Village Communities";
        else cat = "All Items";
      }

      const decodedCat = decodeURIComponent(cat);
      setActiveCategory(decodedCat);
      setSearchQuery(q);
      setView('shop');

      // Normalize & replace URL in address bar to clean /shop or /shop?category=...&q=...
      const params = new URLSearchParams();
      if (decodedCat !== "All Items") params.set('category', decodedCat);
      if (q) params.set('q', q);
      const queryStr = params.toString();
      const cleanUrl = queryStr ? `/shop?${queryStr}` : '/shop';

      if (window.location.pathname !== '/shop' || window.location.hash || window.location.pathname.startsWith('/search')) {
        window.history.replaceState({ view: 'shop', category: decodedCat, q }, '', cleanUrl);
      }

      const seoTitle = decodedCat === "All Items" 
        ? (q ? `Search: ${q} | Cultural Streetwear` : "Shop Men's Cultural Streetwear Collections")
        : `${decodedCat} Collections`;

      updatePageSeo({
        title: seoTitle,
        description: `Explore authentic Indian cultural streetwear, oversized graphic tees, Ajrakh geometry, and sacred temple motifs crafted in 100% pure combed cotton.`,
        url: decodedCat === "All Items" ? "https://ugtosuraj.com/shop" : `https://ugtosuraj.com/shop?category=${encodeURIComponent(decodedCat)}`,
        image: "/banner-editorial-lifestyle.jpg",
        type: "website"
      });
      return;
    }

    // 4. Home Page: / or /home or empty hash
    setView('home');
    if (window.location.pathname !== '/' && !window.location.hash.startsWith('#three-worlds') && !window.location.hash.startsWith('#vip') && !window.location.hash.startsWith('#story')) {
      window.history.replaceState({ view: 'home' }, '', '/');
    }
    updatePageSeo({
      title: "UGTO SURAJ (ઊગતો સૂરજ) | Authentic Indian Cultural Streetwear | Old Art, New Morning",
      description: "Ugto Suraj (ઊગતો સૂરજ) brings India's oldest folk art, temple architecture, and Vedic mythology into modern oversized streetwear. 100% pure combed cotton with high-density archival prints.",
      url: "https://ugtosuraj.com/",
      image: "/hero-campaign-banner.jpg",
      type: "website"
    });
  }, []);

  // Synchronize on load and when browser back/forward or hash changes
  useEffect(() => {
    parseCurrentRoute();

    window.addEventListener('popstate', parseCurrentRoute);
    window.addEventListener('hashchange', parseCurrentRoute);

    return () => {
      window.removeEventListener('popstate', parseCurrentRoute);
      window.removeEventListener('hashchange', parseCurrentRoute);
    };
  }, [parseCurrentRoute]);

  // Programmatic navigation helper with clean browser URLs (pushState)
  const navigateTo = (targetView, param = null) => {
    if (targetView === 'product' && param) {
      const fullProduct = productsData.find((p) => p.id === param.id) || param;
      setSelectedProduct(fullProduct);
      setView('product');
      const url = `/product/${param.id}`;
      window.history.pushState({ view: 'product', id: param.id }, '', url);
      updatePageSeo({
        title: `${fullProduct.name}`,
        description: `${fullProduct.story?.quote || fullProduct.craft}. 100% Pure Combed Cotton, bio-washed with high-density archival prints.`,
        url: `https://ugtosuraj.com${url}`,
        image: fullProduct.frontImage,
        type: "product"
      });
    } else if (targetView === 'story' || targetView === 'about-us' || targetView === '/pages/about-us') {
      setView('story');
      const url = '/pages/about-us';
      window.history.pushState({ view: 'story' }, '', url);
      updatePageSeo({
        title: "Founder's Story | UGTO SURAJ (ઊગતો સૂરજ)",
        description: "Over decades of Indian folk art, temple architecture, and a new morning for cultural streetwear. Discover the story behind UGTO SURAJ.",
        url: `https://ugtosuraj.com${url}`,
        image: "/story-founder.jpg",
        type: "article"
      });
    } else if (targetView === 'contact' || targetView === 'pages/contact' || targetView === '/pages/contact') {
      setView('contact');
      const url = '/pages/contact';
      window.history.pushState({ view: 'contact' }, '', url);
      updatePageSeo({
        title: "Contact Us | UGTO SURAJ (ઊગતો સૂરજ) Atelier Concierge",
        description: "Connect with the UGTO SURAJ atelier for order assistance, sizing, exchange, custom craft inquiries, and offline pop-up exhibitions.",
        url: `https://ugtosuraj.com${url}`,
        image: "/story-journey.jpg",
        type: "website"
      });
    } else if (targetView === 'wishlist' || targetView === 'pages/wishlist' || targetView === '/wishlist') {
      setView('wishlist');
      const url = '/wishlist';
      window.history.pushState({ view: 'wishlist' }, '', url);
      updatePageSeo({
        title: "My Wishlist | UGTO SURAJ (ઊગતો સૂરજ)",
        description: "Your curated vault of Indian cultural streetwear, sacred geometry, and archival oversized silhouettes.",
        url: `https://ugtosuraj.com${url}`,
        image: "/hero-campaign-banner.jpg",
        type: "website"
      });
    } else if (targetView === 'shop') {
      let cat = typeof param === 'string' && param.trim() !== '' ? param : 'All Items';
      let q = typeof arguments[2] === 'string' ? arguments[2] : '';
      setActiveCategory(cat);
      setSearchQuery(q);
      setView('shop');

      const params = new URLSearchParams();
      if (cat !== 'All Items') params.set('category', cat);
      if (q) params.set('q', q);
      const queryStr = params.toString();
      const url = queryStr ? `/shop?${queryStr}` : '/shop';

      window.history.pushState({ view: 'shop', category: cat, q }, '', url);
      updatePageSeo({
        title: q ? `Search: ${q} | UGTO SURAJ` : (cat !== "All Items" ? `${cat} Collections` : "Shop Men's Cultural Streetwear Collections"),
        description: "Explore authentic Indian cultural streetwear, oversized graphic tees, Ajrakh geometry, and sacred temple motifs crafted in 100% pure combed cotton.",
        url: `https://ugtosuraj.com${url}`,
        image: "/banner-editorial-lifestyle.jpg",
        type: "website"
      });
    } else {
      setView('home');
      window.history.pushState({ view: 'home' }, '', '/');
      updatePageSeo({
        title: "UGTO SURAJ (ઊગતો સૂરજ) | Authentic Indian Cultural Streetwear | Old Art, New Morning",
        description: "Ugto Suraj (ઊગતો સૂરજ) brings India's oldest folk art, temple architecture, and Vedic mythology into modern oversized streetwear. 100% pure combed cotton with high-density archival prints.",
        url: "https://ugtosuraj.com/",
        image: "/hero-campaign-banner.jpg",
        type: "website"
      });
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleAddToCart = (newItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === newItem.id && item.size === newItem.size);
      if (existing) {
        return prev.map((item) =>
          item.id === newItem.id && item.size === newItem.size
            ? { ...item, qty: item.qty + (newItem.qty || 1) }
            : item
        );
      }
      return [{ ...newItem, qty: newItem.qty || 1 }, ...prev];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (id, newQty) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: newQty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <PasswordGate>
      <div className="min-h-screen flex flex-col bg-white text-neutral-800">
        {/* UGTO SURAJ Responsive Header */}
        <Header
          cartItems={cartItems}
          isCartOpen={isCartOpen}
          setIsCartOpen={setIsCartOpen}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onNavigate={navigateTo}
          currentView={view}
          wishlistIds={wishlistIds}
          onSelectProduct={(p) => navigateTo('product', p)}
        />

        {/* Main Content Area */}
        <main className="flex-1">
          {view === 'home' && (
            <HeroSection
              onAddToCart={handleAddToCart}
              onSelectProduct={(p) => navigateTo('product', p)}
              onNavigate={navigateTo}
            />
          )}

          {view === 'story' && (
            <FounderStoryPage
              onNavigate={navigateTo}
              onNavigateHome={() => navigateTo('home')}
            />
          )}

          {view === 'contact' && (
            <ContactPage
              onNavigate={navigateTo}
              onNavigateHome={() => navigateTo('home')}
            />
          )}

          {view === 'wishlist' && (
            <WishlistPage
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onAddToCart={handleAddToCart}
              onSelectProduct={(p) => navigateTo('product', p)}
              onNavigateHome={() => navigateTo('home')}
              onNavigateShop={() => navigateTo('shop')}
            />
          )}

          {view === 'shop' && (
            <ShopPage
              initialCategory={activeCategory}
              initialSearchQuery={searchQuery}
              onSelectProduct={(p) => navigateTo('product', p)}
              onAddToCart={handleAddToCart}
              onNavigateHome={() => navigateTo('home')}
              onNavigate={navigateTo}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
            />
          )}

          {view === 'product' && selectedProduct && (
            <ProductDetailPage
              product={selectedProduct}
              onBackToShop={() => navigateTo('shop')}
              onSelectProduct={(p) => navigateTo('product', p)}
              onAddToCart={handleAddToCart}
              onNavigateHome={() => navigateTo('home')}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
            />
          )}
        </main>

        {/* UGTO SURAJ Footer */}
        <Footer onNavigate={navigateTo} />
      </div>
      <Analytics />
    </PasswordGate>
  );
}

export default App;
