// Posts link to each other as /blog/<slug>/ (the flat URL used across all hubs). This hub lives under
// /blog/business/, so each link is mapped at build time to the hub that owns the slug.

/** Slugs in other hubs that business posts link to. Found by scanning the other hubs in oriz-guides/hubs/. */
export const CROSS_HUB_SLUGS: Readonly<Record<string, string>> = {
  'ais-form-168-26as-reconciliation': 'tax',
  'income-tax-india-2026-27-guide': 'tax',
  'ctc-to-in-hand-salary-india': 'careers',
  'full-and-final-settlement-gratuity-india': 'careers',
};

export type ResolvedHref =
  | { readonly kind: 'local'; readonly href: string }
  | { readonly kind: 'site'; readonly href: string }
  | { readonly kind: 'external'; readonly href: string }
  | { readonly kind: 'unknown'; readonly href: string };

const BLOG_LINK = /^\/blog\/([a-z0-9-]+)\/?([#?].*)?$/;

/** `local` hrefs are hub-relative (next/link adds the basePath); `site` hrefs are absolute paths on oriz.in. */
export function resolveHref(href: string, localSlugs: ReadonlySet<string>): ResolvedHref {
  if (/^(https?:|mailto:|tel:)/i.test(href)) return { kind: 'external', href };
  if (href.startsWith('#')) return { kind: 'local', href };
  const match = BLOG_LINK.exec(href);
  if (match?.[1]) {
    const slug = match[1];
    const suffix = match[2] ?? '';
    if (localSlugs.has(slug)) return { kind: 'local', href: `/${slug}/${suffix}` };
    const hub = CROSS_HUB_SLUGS[slug];
    if (hub) return { kind: 'site', href: `/blog/${hub}/${slug}/${suffix}` };
    return { kind: 'unknown', href };
  }
  if (href.startsWith('/')) return { kind: 'site', href };
  return { kind: 'unknown', href };
}

/** Every markdown link target in an MDX body. */
export function linkTargets(body: string): string[] {
  return [...body.matchAll(/\]\(([^)\s]+)\)/g)].map((match) => match[1] ?? '').filter(Boolean);
}
