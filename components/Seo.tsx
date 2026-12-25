import { useEffect } from 'react';

/**
 * Title, description, canonical address, share tags and structured data for one page.
 * In the browser it updates the head. While scripts/prerender.mjs writes the static
 * pages there is no browser, so it leaves the values in `page` for that script.
 */
export const page: { current: SeoProps | null } = { current: null };

const SITE_URL = 'https://mbai-group.com';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

export interface SeoProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article' | 'profile';
  noindex?: boolean;
  /** English address of a page that also exists in Arabic under /ar. */
  translated?: string;
  /** Extra JSON-LD object(s) to inject only while this route is mounted. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): HTMLMetaElement {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  const created = !el;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
  }
  el.setAttribute('content', content);
  if (created) document.head.appendChild(el);
  return el;
}

export default function Seo({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  noindex = false,
  jsonLd,
  translated,
}: SeoProps) {
  if (typeof window === 'undefined') page.current = { title, description, path, image, type, noindex, jsonLd, translated };
  useEffect(() => {
    const prevTitle = document.title;
    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', `${SITE_URL}${path}`);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:image', image);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', image);
    const robotsEl = upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const createdCanonical = !canonical;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
    }
    canonical.setAttribute('href', `${SITE_URL}${path}`);
    if (createdCanonical) document.head.appendChild(canonical);

    let ldScript: HTMLScriptElement | null = null;
    if (jsonLd) {
      ldScript = document.createElement('script');
      ldScript.type = 'application/ld+json';
      ldScript.setAttribute('data-seo-route-jsonld', 'true');
      ldScript.text = JSON.stringify(jsonLd);
      document.head.appendChild(ldScript);
    }

    return () => {
      document.title = prevTitle;
      // Reset robots meta back to the indexable default so leaving a noindex
      // route (e.g. /admin) doesn't leak into whatever route mounts next.
      robotsEl.setAttribute('content', 'index, follow');
      if (ldScript) ldScript.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, path, image, type, noindex, jsonLd]);

  return null;
}
