import type { SiteConfig } from '@chirag127/seo';

/** Next.js basePath and the Worker's assets.base_path. Keep in sync with next.config.mjs and wrangler.jsonc. */
export const BASE_PATH = '/blog/business';
export const ORIGIN = 'https://oriz.in';
export const HUB_URL = `${ORIGIN}${BASE_PATH}/`;
export const HUB_SLUG = 'business';
export const HUB_TITLE = 'Business blog';
export const PAGE_SIZE = 12;
export const AUTHOR_URL = `${ORIGIN}/about/`;
export const PRIVACY_URL = `${ORIGIN}/privacy/`;
export const SOURCE_URL = 'https://github.com/chirag127/oriz-blog-business';

export const site: SiteConfig = {
  name: 'Oriz Business Blog',
  url: HUB_URL,
  tagline: 'GST, MSME, startups, selling online and creator income in India, explained with primary sources.',
  locale: 'en_IN',
  icons: false,
  manifest: false,
  defaultOgImage: 'og-default.png',
};

/** Hub-relative path (no basePath) for a post. Posts are flat: /blog/business/<slug>/. */
export function postPath(slug: string): string {
  return `/${slug}/`;
}

export function categoryPath(category: string, page = 1): string {
  return page > 1 ? `/${category}/page/${page}/` : `/${category}/`;
}

export function subcategoryPath(category: string, subcategory: string, page = 1): string {
  return page > 1 ? `/${category}/${subcategory}/page/${page}/` : `/${category}/${subcategory}/`;
}

/** Absolute oriz.in URL for a hub-relative path. */
export function absoluteUrl(path: string): string {
  return `${ORIGIN}${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Puts the basePath in front of a hub-relative URL (Pagefind stores URLs without it). */
export function withBase(url: string): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith('//')) return url;
  if (url === BASE_PATH || url.startsWith(`${BASE_PATH}/`)) return url;
  return `${BASE_PATH}${url.startsWith('/') ? url : `/${url}`}`;
}
