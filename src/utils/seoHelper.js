// SEO Helper for UGTO SURAJ (ઊગતો સૂરજ)
// Manages dynamic document title, meta description, canonical link, Open Graph, and Twitter Cards

export function updatePageSeo({
  title,
  description,
  url,
  image = "https://ugtosuraj.com/hero-fashion.jpg",
  type = "website"
}) {
  const brandSuffix = " | UGTO SURAJ (ઊગતો સૂરજ)";
  const fullTitle = title.includes("UGTO SURAJ") ? title : `${title}${brandSuffix}`;
  
  // Set browser title
  document.title = fullTitle;

  const setMeta = (attr, key, val) => {
    if (!val) return;
    let el = document.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', val);
  };

  const setCanonical = (href) => {
    if (!href) return;
    let el = document.querySelector('link[rel="canonical"]');
    if (!el) {
      el = document.createElement('link');
      el.setAttribute('rel', 'canonical');
      document.head.appendChild(el);
    }
    el.setAttribute('href', href);
  };

  if (description) {
    setMeta('name', 'description', description);
    setMeta('property', 'og:description', description);
    setMeta('name', 'twitter:description', description);
  }

  setMeta('property', 'og:title', fullTitle);
  setMeta('name', 'twitter:title', fullTitle);
  setMeta('property', 'og:type', type);
  setMeta('property', 'og:site_name', 'UGTO SURAJ (ઊગતો સૂરજ)');

  if (url) {
    const fullUrl = url.startsWith('http') ? url : `https://ugtosuraj.com${url}`;
    setMeta('property', 'og:url', fullUrl);
    setCanonical(fullUrl);
  }

  if (image) {
    const fullImg = image.startsWith('http') ? image : `https://ugtosuraj.com${image}`;
    setMeta('property', 'og:image', fullImg);
    setMeta('name', 'twitter:image', fullImg);
    setMeta('name', 'twitter:card', 'summary_large_image');
  }
}
