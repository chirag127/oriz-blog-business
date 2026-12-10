import { describe, expect, it } from 'vitest';
import { extractFaq } from '@/lib/faq';
import { findTerm } from '@/lib/glossary';
import { linkTargets, resolveHref } from '@/lib/links';
import { createSlugger } from '@/lib/mdx';
import { pageCount, paginate } from '@/lib/paginate';
import { getAllPosts } from '@/lib/posts';
import { relatedPosts } from '@/lib/related';
import { allRoutePaths, resolveRoute } from '@/lib/routes';
import { withBase } from '@/lib/site';

describe('content', () => {
  const posts = getAllPosts();

  it('parses every post with valid frontmatter and a unique slug', () => {
    expect(posts.length).toBeGreaterThan(0);
    expect(new Set(posts.map((post) => post.slug)).size).toBe(posts.length);
  });

  it('every /blog/ link points at a known post in this or another hub', () => {
    const local = new Set(posts.map((post) => post.slug));
    const unknown = posts.flatMap((post) =>
      linkTargets(post.body)
        .filter((href) => resolveHref(href, local).kind === 'unknown')
        .map((href) => `${post.file}: ${href}`),
    );
    expect(unknown).toEqual([]);
  });

  it('every post resolves as a route and appears in the static paths', () => {
    const paths = new Set(allRoutePaths().map((path) => path.join('/')));
    for (const post of posts) {
      expect(resolveRoute([post.slug])?.kind).toBe('post');
      expect(paths.has(post.slug)).toBe(true);
    }
  });

  it('related posts never include the post itself', () => {
    for (const post of posts) {
      expect(relatedPosts(post, posts).some((other) => other.slug === post.slug)).toBe(false);
    }
  });
});

describe('routes', () => {
  it('resolves categories and rejects unknown paths and page 1 aliases', () => {
    expect(resolveRoute(['gst'])?.kind).toBe('category');
    expect(resolveRoute(['gst', 'page', '1'])).toBeUndefined();
    expect(resolveRoute(['gst', 'no-such-sub'])).toBeUndefined();
    expect(resolveRoute(['no-such-post'])).toBeUndefined();
    expect(resolveRoute(['a', 'b', 'c', 'd', 'e'])).toBeUndefined();
  });
});

describe('helpers', () => {
  it('paginates and rejects out-of-range pages', () => {
    expect(pageCount(0, 12)).toBe(1);
    expect(pageCount(25, 12)).toBe(3);
    expect(paginate([1, 2, 3], 2, 2).items).toEqual([3]);
    expect(() => paginate([1], 2, 12)).toThrow();
  });

  it('slugs headings like GitHub and numbers repeats', () => {
    const slug = createSlugger();
    expect(slug('1. How GST works in one page')).toBe('1-how-gst-works-in-one-page');
    expect(slug('FAQ')).toBe('faq');
    expect(slug('FAQ')).toBe('faq-1');
  });

  it('maps /blog/<slug>/ links to the right hub', () => {
    const local = new Set(['gst-for-small-business-india']);
    expect(resolveHref('/blog/gst-for-small-business-india/', local)).toEqual({
      kind: 'local',
      href: '/gst-for-small-business-india/',
    });
    expect(resolveHref('/blog/ctc-to-in-hand-salary-india/', local).href).toBe(
      '/blog/careers/ctc-to-in-hand-salary-india/',
    );
    expect(resolveHref('https://www.gst.gov.in/', local).kind).toBe('external');
  });

  it('adds the basePath to Pagefind URLs once', () => {
    expect(withBase('/gst/')).toBe('/blog/business/gst/');
    expect(withBase('/blog/business/gst/')).toBe('/blog/business/gst/');
  });

  it('extracts FAQ items from bold questions', () => {
    const body =
      '## Frequently asked questions\n\n**Is it free?**\nYes, [always](/x/).\n\n## Related guides\n';
    expect(extractFaq(body)).toEqual([{ question: 'Is it free?', answer: 'Yes, always.' }]);
  });

  it('matches glossary terms as whole words only', () => {
    expect(findTerm('Claim ITC on time', new Set())?.entry.id).toBe('itc');
    expect(findTerm('GSTIN holders', new Set(['gstin']))).toBeUndefined();
  });
});
