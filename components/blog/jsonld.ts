import { breadcrumbListJsonLd, type JsonLdObject } from '@chirag127/seo';
import { HUB_URL, ORIGIN } from '@/lib/site';

export interface JsonCrumb {
  readonly name: string;
  /** Absolute URL. */
  readonly url: string;
}

/** BreadcrumbList that always starts with Home, Blog and the Business hub. */
export function hubBreadcrumbJsonLd(rest: readonly JsonCrumb[]): JsonLdObject {
  return breadcrumbListJsonLd([
    { name: 'Home', url: `${ORIGIN}/` },
    { name: 'Blog', url: `${ORIGIN}/blog/` },
    { name: 'Business', url: HUB_URL },
    ...rest,
  ]);
}
