import { AdSlot } from '@chirag127/ads';
import { JsonLd } from '@chirag127/seo';
import Link from 'next/link';
import { paginate } from '@/lib/paginate';
import { postsInCategory, postsInSubcategory } from '@/lib/posts';
import { activeSubcategories } from '@/lib/routes';
import { absoluteUrl, categoryPath, PAGE_SIZE, subcategoryPath } from '@/lib/site';
import type { Category, Subcategory } from '@/lib/taxonomy';
import { hubBreadcrumbJsonLd } from './jsonld';
import { Breadcrumbs, Pagination, PostGrid } from './parts';

interface ListingProps {
  readonly category: Category;
  readonly subcategory?: Subcategory;
  readonly page: number;
}

export function ListingPage({ category, subcategory, page }: ListingProps) {
  const posts = subcategory
    ? postsInSubcategory(category.slug, subcategory.slug)
    : postsInCategory(category.slug);
  const slice = paginate(posts, page, PAGE_SIZE);
  const href = (number: number) =>
    subcategory
      ? subcategoryPath(category.slug, subcategory.slug, number)
      : categoryPath(category.slug, number);
  const title = subcategory ? `${subcategory.title}` : category.title;
  const subs = activeSubcategories(category);
  const crumbs = subcategory
    ? [
        { name: category.title, url: absoluteUrl(categoryPath(category.slug)) },
        { name: subcategory.title, url: absoluteUrl(subcategoryPath(category.slug, subcategory.slug)) },
      ]
    : [{ name: category.title, url: absoluteUrl(categoryPath(category.slug)) }];

  return (
    <div className="mx-auto w-full max-w-5xl">
      <JsonLd data={hubBreadcrumbJsonLd(crumbs)} />
      <Breadcrumbs
        items={
          subcategory
            ? [
                { title: 'Business', href: '/' },
                { title: category.title, href: categoryPath(category.slug) },
                { title: subcategory.title },
              ]
            : [{ title: 'Business', href: '/' }, { title: category.title }]
        }
      />
      <header className="mt-4">
        <h1 className="text-3xl font-bold tracking-tight">
          {title}
          {page > 1 && <span className="text-muted-foreground"> · page {page}</span>}
        </h1>
        <p className="mt-2 max-w-3xl text-muted-foreground">
          {subcategory
            ? `${category.title} guides on ${subcategory.title.toLowerCase()}.`
            : category.description}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {posts.length} {posts.length === 1 ? 'guide' : 'guides'}
        </p>
      </header>

      {subs.length > 0 && (
        <nav aria-label={`${category.title} topics`} className="mt-6 flex flex-wrap gap-2">
          <Link
            href={categoryPath(category.slug)}
            aria-current={!subcategory ? 'page' : undefined}
            className="rounded-full border px-3 py-1 text-sm transition-colors hover:bg-accent aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground"
          >
            All
          </Link>
          {subs.map((sub) => (
            <Link
              key={sub.slug}
              href={subcategoryPath(category.slug, sub.slug)}
              aria-current={subcategory?.slug === sub.slug ? 'page' : undefined}
              className="rounded-full border px-3 py-1 text-sm transition-colors hover:bg-accent aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground"
            >
              {sub.title}
            </Link>
          ))}
        </nav>
      )}

      <div className="mt-8">
        <PostGrid posts={slice.items} />
      </div>
      <Pagination page={slice.page} pageCount={slice.pageCount} href={href} />
      <div className="mt-10">
        <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_INPAGE ?? ''} />
      </div>
    </div>
  );
}
