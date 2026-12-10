import type { Post } from './posts';

/**
 * Related posts at build time, no AI: same subcategory scores 4, same category 2, each shared tag 1,
 * and a pillar of the same category gets 1 more so readers can climb back to the guide.
 */
export function relatedPosts(post: Post, all: readonly Post[], limit = 4): Post[] {
  const tags = new Set(post.tags);
  return all
    .filter((other) => other.slug !== post.slug)
    .map((other) => {
      let score = other.tags.filter((tag) => tags.has(tag)).length;
      if (other.category === post.category) score += 2;
      if (other.category === post.category && other.subcategory === post.subcategory) score += 2;
      if (other.category === post.category && other.type === 'pillar') score += 1;
      return { other, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.other.title.localeCompare(b.other.title))
    .slice(0, limit)
    .map(({ other }) => other);
}
