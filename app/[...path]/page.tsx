import { buildMetadata } from '@chirag127/seo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ListingPage } from '@/components/blog/ListingPage';
import { PostPage } from '@/components/blog/PostPage';
import { allRoutePaths, type Route, resolveRoute } from '@/lib/routes';
import { categoryPath, site, subcategoryPath } from '@/lib/site';

export const dynamicParams = false;

interface Props {
  readonly params: Promise<{ path: string[] }>;
}

export function generateStaticParams(): { path: string[] }[] {
  return allRoutePaths().map((path) => ({ path }));
}

/** buildMetadata resolves a relative path inside the hub URL, so drop the leading slash. */
function rel(path: string): string {
  return path.replace(/^\//, '');
}

function metaFor(route: Route): Metadata {
  if (route.kind === 'post') {
    const { post } = route;
    return buildMetadata({
      site,
      page: {
        title: post.title,
        description: post.description,
        path: `${post.slug}/`,
        type: 'article',
        publishedTime: post.published,
        modifiedTime: post.updated,
        authors: [post.author],
        keywords: post.tags,
      },
    });
  }
  const suffix = route.page > 1 ? ` (page ${route.page})` : '';
  if (route.kind === 'category') {
    return buildMetadata({
      site,
      page: {
        title: `${route.category.title} guides${suffix}`,
        description: route.category.description,
        path: rel(categoryPath(route.category.slug, route.page)),
      },
    });
  }
  return buildMetadata({
    site,
    page: {
      title: `${route.subcategory.title}: ${route.category.title} guides${suffix}`,
      description: `${route.category.title} guides on ${route.subcategory.title.toLowerCase()} for Indian small businesses.`,
      path: rel(subcategoryPath(route.category.slug, route.subcategory.slug, route.page)),
    },
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const route = resolveRoute((await params).path);
  return route ? metaFor(route) : {};
}

export default async function CatchAllPage({ params }: Props) {
  const route = resolveRoute((await params).path);
  if (!route) notFound();
  if (route.kind === 'post') return <PostPage post={route.post} />;
  if (route.kind === 'category') return <ListingPage category={route.category} page={route.page} />;
  return <ListingPage category={route.category} subcategory={route.subcategory} page={route.page} />;
}
