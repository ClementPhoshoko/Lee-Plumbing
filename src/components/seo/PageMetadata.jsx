import { useEffect } from 'react';

const siteUrl = 'https://leeplumbing.co.za';
const searchIndexingEnabled = false;

function updateMeta(attribute, key, content) {
  const selector = `meta[${attribute}="${key}"]`;
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.append(tag);
  }
  tag.content = content;
}

export default function PageMetadata({ title, description, path, noindex = false }) {
  useEffect(() => {
    const canonicalUrl = new URL(path, siteUrl).toString();
    document.title = title;
    updateMeta('name', 'description', description);
    updateMeta('name', 'robots', noindex || !searchIndexingEnabled ? 'noindex,follow' : 'index,follow');
    updateMeta('property', 'og:type', 'website');
    updateMeta('property', 'og:site_name', 'Lee Plumbing');
    updateMeta('property', 'og:title', title);
    updateMeta('property', 'og:description', description);
    updateMeta('property', 'og:url', canonicalUrl);
    updateMeta('name', 'twitter:card', 'summary');
    updateMeta('name', 'twitter:title', title);
    updateMeta('name', 'twitter:description', description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = canonicalUrl;
  }, [description, noindex, path, title]);

  return null;
}
