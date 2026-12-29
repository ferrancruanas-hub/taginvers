/**
 * Normalises internal paths against Astro's configured `base` (e.g. '/taginvers' or '/').
 * Ensures all internal links, assets, and redirects work identically on GitHub Pages
 * subpath deployments and custom root domains.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (!base || base === '/') {
    return cleanPath;
  }
  return cleanPath === '/' ? `${base}/` : `${base}${cleanPath}`;
}

/**
 * Builds an absolute URL using `site` + `withBase(path)` for canonical links,
 * Open Graph tags, JSON-LD, and robots.txt.
 */
export function toAbsoluteUrl(path: string, site?: URL): string {
  const origin = site ? site.origin : (import.meta.env.SITE ?? 'https://ferrancruanas-hub.github.io');
  return new URL(withBase(path), origin).toString();
}
