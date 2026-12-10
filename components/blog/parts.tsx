import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import type { TocEntry } from '@/lib/mdx';
import type { Post } from '@/lib/posts';
import { postPath } from '@/lib/site';
import { findCategory, findSubcategory } from '@/lib/taxonomy';

export { Breadcrumbs, type Trail } from './Breadcrumbs';

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function PostCard({ post }: { readonly post: Post }) {
  const category = findCategory(post.category);
  const sub = findSubcategory(post.category, post.subcategory);
  return (
    <li>
      <Link
        href={postPath(post.slug)}
        className="group block h-full rounded-lg border bg-card p-4 transition-colors hover:bg-accent focus-visible:bg-accent"
      >
        <span className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {post.type === 'pillar' && (
            <span className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-medium text-foreground">
              <BookOpen className="size-3" aria-hidden="true" /> Complete guide
            </span>
          )}
          <span>
            {category?.title}
            {sub ? ` · ${sub.title}` : ''}
          </span>
        </span>
        <span className="mt-2 block font-semibold leading-snug group-hover:underline group-hover:underline-offset-4">
          {post.title}
        </span>
        <span className="mt-1 line-clamp-3 block text-sm text-muted-foreground">{post.description}</span>
        <span className="mt-3 block text-xs text-muted-foreground">
          {post.readingMinutes} min read · Updated {formatDate(post.updated)}
        </span>
      </Link>
    </li>
  );
}

export function PostGrid({ posts }: { readonly posts: readonly Post[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </ul>
  );
}

export function Pagination({
  page,
  pageCount,
  href,
}: {
  readonly page: number;
  readonly pageCount: number;
  readonly href: (page: number) => string;
}) {
  if (pageCount <= 1) return null;
  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);
  const linkClass =
    'inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-md border px-3 text-sm transition-colors hover:bg-accent';
  return (
    <nav aria-label="Pages" className="mt-8 flex flex-wrap items-center gap-2">
      {page > 1 && (
        <Link className={linkClass} href={href(page - 1)} rel="prev">
          <ChevronLeft className="size-4" aria-hidden="true" /> Newer
        </Link>
      )}
      {pages.map((number) =>
        number === page ? (
          <span
            key={number}
            aria-current="page"
            className={`${linkClass} bg-primary text-primary-foreground`}
          >
            {number}
          </span>
        ) : (
          <Link key={number} className={linkClass} href={href(number)}>
            {number}
          </Link>
        ),
      )}
      {page < pageCount && (
        <Link className={linkClass} href={href(page + 1)} rel="next">
          Older <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}

/** In-content table of contents, shown above the article body (collapsible on every screen). */
export function InlineToc({ toc }: { readonly toc: readonly TocEntry[] }) {
  const top = toc.filter((item) => item.depth === 2);
  if (top.length < 3) return null;
  return (
    <details className="no-print my-6 rounded-lg border bg-card p-4 xl:hidden" open>
      <summary className="cursor-pointer font-semibold">Contents</summary>
      <ol className="mt-3 grid list-decimal gap-1 pl-5 text-sm">
        {top.map((item) => (
          <li key={item.url}>
            <a href={item.url} className="text-muted-foreground hover:text-foreground hover:underline">
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
