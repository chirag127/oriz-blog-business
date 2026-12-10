// Every URL under /blog/business/ other than the home and glossary pages, resolved from one catch-all route.
import { pageCount } from './paginate';
import { getAllPosts, type Post, postsInCategory, postsInSubcategory } from './posts';
import { PAGE_SIZE } from './site';
import { CATEGORIES, type Category, findCategory, findSubcategory, type Subcategory } from './taxonomy';

export type Route =
  | { readonly kind: 'post'; readonly post: Post }
  | { readonly kind: 'category'; readonly category: Category; readonly page: number }
  | {
      readonly kind: 'subcategory';
      readonly category: Category;
      readonly subcategory: Subcategory;
      readonly page: number;
    };

/** Subcategories that have at least one post. Empty ones get no page and no sidebar link. */
export function activeSubcategories(category: Category): Subcategory[] {
  return category.subcategories.filter((sub) => postsInSubcategory(category.slug, sub.slug).length > 0);
}

/** All catch-all path segment arrays, for generateStaticParams and the sitemap. */
export function allRoutePaths(): string[][] {
  const paths: string[][] = getAllPosts().map((post) => [post.slug]);
  for (const category of CATEGORIES) {
    const catPages = pageCount(postsInCategory(category.slug).length, PAGE_SIZE);
    paths.push([category.slug]);
    for (let page = 2; page <= catPages; page += 1) paths.push([category.slug, 'page', String(page)]);
    for (const sub of activeSubcategories(category)) {
      const subPages = pageCount(postsInSubcategory(category.slug, sub.slug).length, PAGE_SIZE);
      paths.push([category.slug, sub.slug]);
      for (let page = 2; page <= subPages; page += 1)
        paths.push([category.slug, sub.slug, 'page', String(page)]);
    }
  }
  return paths;
}

function parsePage(value: string | undefined): number | undefined {
  if (!value || !/^[1-9]\d*$/.test(value)) return undefined;
  const page = Number(value);
  return page >= 2 ? page : undefined;
}

export function resolveRoute(path: readonly string[]): Route | undefined {
  const [first, second, third, fourth, ...rest] = path;
  if (!first || rest.length > 0) return undefined;
  const category = findCategory(first);
  if (!category) {
    if (second) return undefined;
    const post = getAllPosts().find((item) => item.slug === first);
    return post ? { kind: 'post', post } : undefined;
  }
  if (!second) return { kind: 'category', category, page: 1 };
  if (second === 'page') {
    const page = parsePage(third);
    if (!page || fourth) return undefined;
    return page <= pageCount(postsInCategory(category.slug).length, PAGE_SIZE)
      ? { kind: 'category', category, page }
      : undefined;
  }
  const subcategory = findSubcategory(category.slug, second);
  if (!subcategory || postsInSubcategory(category.slug, subcategory.slug).length === 0) return undefined;
  if (!third) return { kind: 'subcategory', category, subcategory, page: 1 };
  if (third !== 'page') return undefined;
  const page = parsePage(fourth);
  if (!page) return undefined;
  return page <= pageCount(postsInSubcategory(category.slug, subcategory.slug).length, PAGE_SIZE)
    ? { kind: 'subcategory', category, subcategory, page }
    : undefined;
}
