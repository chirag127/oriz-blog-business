// Reads every post under content/ at build time. Nothing here ships to the browser.
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { frontmatter } from 'fumadocs-core/content/md/frontmatter';
import { z } from 'zod';
import { findCategory, findSubcategory } from './taxonomy';

const CONTENT_DIR = join(process.cwd(), 'content');

const isoDate = z
  .union([z.string(), z.date()])
  .transform((value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value))
  .pipe(z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'expected YYYY-MM-DD'));

export const frontmatterSchema = z.object({
  title: z.string().min(10),
  description: z.string().min(40),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  hub: z.literal('business'),
  category: z.string(),
  subcategory: z.string(),
  tags: z.array(z.string()).default([]),
  type: z.enum(['pillar', 'supporting']),
  tldr: z.string().min(40),
  author: z.string(),
  published: isoDate,
  updated: isoDate,
  lastChecked: isoDate,
  ymyl: z.boolean().default(false),
  sensitive: z.boolean().default(false),
  sources: z.array(z.url()).default([]),
});

export type Frontmatter = z.infer<typeof frontmatterSchema>;

export interface Post extends Frontmatter {
  /** Path relative to the repo, with forward slashes. */
  readonly file: string;
  /** MDX body without the frontmatter. */
  readonly body: string;
  readonly words: number;
  readonly readingMinutes: number;
}

function mdxFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return mdxFiles(full);
    return entry.name.endsWith('.mdx') ? [full] : [];
  });
}

function countWords(body: string): number {
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_>|`[\]()-]/g, ' ');
  return text.split(/\s+/).filter(Boolean).length;
}

export function parsePost(file: string, source: string): Post {
  const { data, content } = frontmatter(source);
  const result = frontmatterSchema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid frontmatter in ${file}: ${z.prettifyError(result.error)}`);
  }
  const fm = result.data;
  if (!findCategory(fm.category)) throw new Error(`${file}: unknown category "${fm.category}"`);
  if (!findSubcategory(fm.category, fm.subcategory)) {
    throw new Error(`${file}: unknown subcategory "${fm.category}/${fm.subcategory}"`);
  }
  const words = countWords(content);
  return { ...fm, file, body: content, words, readingMinutes: Math.max(1, Math.round(words / 220)) };
}

let cache: readonly Post[] | undefined;

/** All posts, newest update first, then pillars first, then by title. */
export function getAllPosts(): readonly Post[] {
  if (cache) return cache;
  const posts = mdxFiles(CONTENT_DIR).map((full) => {
    const file = relative(process.cwd(), full).split(sep).join('/');
    return parsePost(file, readFileSync(full, 'utf8'));
  });
  const seen = new Map<string, string>();
  for (const post of posts) {
    const other = seen.get(post.slug);
    if (other) throw new Error(`Duplicate slug "${post.slug}" in ${other} and ${post.file}`);
    seen.set(post.slug, post.file);
  }
  cache = posts.sort(
    (a, b) =>
      b.updated.localeCompare(a.updated) ||
      Number(b.type === 'pillar') - Number(a.type === 'pillar') ||
      a.title.localeCompare(b.title),
  );
  return cache;
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function postsInCategory(category: string): readonly Post[] {
  return getAllPosts().filter((post) => post.category === category);
}

export function postsInSubcategory(category: string, subcategory: string): readonly Post[] {
  return getAllPosts().filter((post) => post.category === category && post.subcategory === subcategory);
}
