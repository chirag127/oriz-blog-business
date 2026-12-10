import { AdSlot } from '@chirag127/ads';
import { articleJsonLd, faqPageJsonLd, JsonLd } from '@chirag127/seo';
import { CalendarCheck, Clock, Sparkles } from 'lucide-react';
import { mdxComponents } from '@/components/mdx/components';
import { extractFaq } from '@/lib/faq';
import { compilePost } from '@/lib/mdx';
import { getAllPosts, type Post } from '@/lib/posts';
import { relatedPosts } from '@/lib/related';
import { AUTHOR_URL, absoluteUrl, categoryPath, postPath, subcategoryPath } from '@/lib/site';
import { findCategory, findSubcategory } from '@/lib/taxonomy';
import { hubBreadcrumbJsonLd } from './jsonld';
import { Breadcrumbs, formatDate, InlineToc, PostGrid } from './parts';
import { RightToc } from './Toc';

export async function PostPage({ post }: { readonly post: Post }) {
  const all = getAllPosts();
  const category = findCategory(post.category);
  const sub = findSubcategory(post.category, post.subcategory);
  if (!category || !sub) throw new Error(`${post.file}: taxonomy lookup failed`);
  const { Content, toc } = await compilePost(post);
  const localSlugs = new Set(all.map((item) => item.slug));
  const related = relatedPosts(post, all);
  const faq = extractFaq(post.body);
  const url = absoluteUrl(postPath(post.slug));

  const jsonLd = [
    articleJsonLd({
      headline: post.title,
      description: post.description,
      url,
      datePublished: post.published,
      dateModified: post.updated,
      authorName: post.author,
      authorUrl: AUTHOR_URL,
      publisherName: 'Oriz',
    }),
    hubBreadcrumbJsonLd([
      { name: category.title, url: absoluteUrl(categoryPath(category.slug)) },
      { name: sub.title, url: absoluteUrl(subcategoryPath(category.slug, sub.slug)) },
      { name: post.title, url },
    ]),
    ...(faq.length > 0 ? [faqPageJsonLd(faq)] : []),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="mx-auto grid w-full max-w-6xl gap-10 xl:grid-cols-[minmax(0,1fr)_15rem]">
        <article className="min-w-0" data-pagefind-body>
          <Breadcrumbs
            items={[
              { title: 'Business', href: '/' },
              { title: category.title, href: categoryPath(category.slug) },
              { title: sub.title, href: subcategoryPath(category.slug, sub.slug) },
            ]}
          />
          <header className="mt-4">
            <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{post.title}</h1>
            <p className="mt-3 text-lg text-muted-foreground">{post.description}</p>
            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span>
                By <span className="font-medium text-foreground">{post.author}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <CalendarCheck className="size-3.5" aria-hidden="true" /> Last checked{' '}
                {formatDate(post.lastChecked)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3.5" aria-hidden="true" /> {post.readingMinutes} min read
              </span>
            </p>
          </header>

          <section aria-labelledby="tldr" className="mt-6 rounded-lg border bg-muted/40 p-4">
            <h2 id="tldr" className="flex items-center gap-2 text-sm font-semibold tracking-wide uppercase">
              <Sparkles className="size-4" aria-hidden="true" /> In short
            </h2>
            <p className="mt-2 leading-relaxed">{post.tldr}</p>
          </section>

          <InlineToc toc={toc} />

          <div className="blog-prose prose prose-neutral mt-8 max-w-none dark:prose-invert">
            <Content components={mdxComponents({ localSlugs, lastChecked: formatDate(post.lastChecked) })} />
          </div>

          {post.sources.length > 0 && (
            <section aria-labelledby="sources" className="mt-10 border-t pt-6">
              <h2 id="sources" className="text-lg font-semibold">
                Sources
              </h2>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm [overflow-wrap:anywhere] text-muted-foreground">
                {post.sources.map((source) => (
                  <li key={source}>
                    <a
                      href={source}
                      rel="noopener"
                      className="underline-offset-4 hover:text-foreground hover:underline"
                    >
                      {source.replace(/^https?:\/\/(www\.)?/, '')}
                    </a>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-sm text-muted-foreground">
                Published {formatDate(post.published)}. Updated {formatDate(post.updated)}.
              </p>
            </section>
          )}
        </article>

        <aside className="blog-right-toc hidden xl:block" data-pagefind-ignore="all">
          <div className="sticky top-6 max-h-[calc(100svh-3rem)] overflow-y-auto pb-6">
            <RightToc toc={toc} />
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section
          aria-labelledby="related"
          className="mx-auto mt-12 w-full max-w-6xl"
          data-pagefind-ignore="all"
        >
          <h2 id="related" className="mb-4 text-xl font-semibold">
            Related guides
          </h2>
          <PostGrid posts={related} />
        </section>
      )}

      {!post.sensitive && (
        <div className="mx-auto mt-10 w-full max-w-6xl">
          <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_INPAGE ?? ''} />
        </div>
      )}
    </>
  );
}
