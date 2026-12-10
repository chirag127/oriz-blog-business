import { buildSitemap, type SitemapPage } from '@chirag127/seo';
import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/posts';
import { allRoutePaths } from '@/lib/routes';
import { HUB_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Map(getAllPosts().map((post) => [post.slug, post.updated]));
  const pages: SitemapPage[] = [
    { path: '', priority: 1 },
    { path: 'glossary/', priority: 0.3 },
    ...allRoutePaths().map((path) => {
      const joined = `${path.join('/')}/`;
      const lastModified = path.length === 1 ? updated.get(path[0] ?? '') : undefined;
      return lastModified
        ? { path: joined, lastModified, priority: 0.8 }
        : { path: joined, priority: path.includes('page') ? 0.3 : 0.6 };
    }),
  ];
  return buildSitemap(pages, { baseUrl: HUB_URL });
}
