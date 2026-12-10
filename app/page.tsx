import { AdSlot } from '@chirag127/ads';
import { buildMetadata, JsonLd, webSiteJsonLd } from '@chirag127/seo';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { hubBreadcrumbJsonLd } from '@/components/blog/jsonld';
import { PostGrid } from '@/components/blog/parts';
import { getAllPosts, postsInCategory } from '@/lib/posts';
import { categoryPath, HUB_URL, site } from '@/lib/site';
import { CATEGORIES } from '@/lib/taxonomy';

export const metadata = buildMetadata({
  site,
  page: {
    title: 'Oriz Business Blog',
    description:
      'Plain-language guides to GST, MSME registration, business loans, selling online, startups and creator income in India, with primary sources.',
    path: '',
  },
});

export default function HomePage() {
  const posts = getAllPosts();
  const pillars = posts.filter((post) => post.type === 'pillar');
  const latest = posts.filter((post) => post.type !== 'pillar').slice(0, 8);
  const categories = CATEGORIES.map((category) => ({
    category,
    count: postsInCategory(category.slug).length,
  })).filter((item) => item.count > 0);

  return (
    <div className="mx-auto w-full max-w-5xl">
      <JsonLd
        data={[
          webSiteJsonLd({ name: site.name, url: HUB_URL, description: site.tagline, inLanguage: 'en-IN' }),
          hubBreadcrumbJsonLd([]),
        ]}
      />
      <header className="py-4">
        <p className="text-sm font-medium text-muted-foreground">Oriz blog · Business</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Run a small business in India with fewer surprises
        </h1>
        <p className="mt-3 max-w-3xl text-lg text-muted-foreground">
          GST, MSME rules, loans, selling online, startups and creator income, explained in plain words. Every
          guide cites the official source and shows when it was last checked.
        </p>
      </header>

      <section aria-labelledby="pillars" className="mt-6">
        <h2 id="pillars" className="mb-4 text-xl font-semibold">
          Start with a complete guide
        </h2>
        <PostGrid posts={pillars} />
      </section>

      <section aria-labelledby="categories" className="mt-12">
        <h2 id="categories" className="mb-4 text-xl font-semibold">
          Browse by topic
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(({ category, count }) => (
            <li key={category.slug}>
              <Link
                href={categoryPath(category.slug)}
                className="group flex h-full flex-col rounded-lg border bg-card p-4 transition-colors hover:bg-accent"
              >
                <span className="flex items-center justify-between font-semibold">
                  {category.title}
                  <ArrowRight
                    className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1 text-sm text-muted-foreground">{category.description}</span>
                <span className="mt-3 text-xs text-muted-foreground">
                  {count} {count === 1 ? 'guide' : 'guides'}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="latest" className="mt-12">
        <h2 id="latest" className="mb-4 text-xl font-semibold">
          Latest guides
        </h2>
        <PostGrid posts={latest} />
      </section>

      <div className="mt-10">
        <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_INPAGE ?? ''} />
      </div>
    </div>
  );
}
