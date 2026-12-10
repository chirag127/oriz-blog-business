// Compiles a post's MDX on the server at build time with Fumadocs remark plugins.
import { compile, type RunOptions, run } from '@mdx-js/mdx';
import { remarkGfm } from 'fumadocs-core/mdx-plugins/remark-gfm';
import { remarkHeading } from 'fumadocs-core/mdx-plugins/remark-heading';
import { remarkMdxMermaid } from 'fumadocs-core/mdx-plugins/remark-mdx-mermaid';
import type { MDXContent } from 'mdx/types';
import * as runtime from 'react/jsx-runtime';
import { remarkGlossary } from './glossary';
import type { Post } from './posts';

export interface TocEntry {
  readonly title: string;
  readonly url: string;
  readonly depth: number;
}

export interface CompiledPost {
  readonly Content: MDXContent;
  readonly toc: readonly TocEntry[];
}

/** GitHub-style heading slugs, numbered on repeats, the same for the TOC and the heading ids. */
export function createSlugger(): (text: string) => string {
  const counts = new Map<string, number>();
  return (text) => {
    const base =
      text
        .toLowerCase()
        .trim()
        .replace(/[^\p{L}\p{N}\s-]/gu, '')
        .replace(/\s/g, '-') || 'section';
    const count = counts.get(base) ?? 0;
    counts.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };
}

const cache = new Map<string, Promise<CompiledPost>>();

async function compileMdx(post: Post): Promise<CompiledPost> {
  const slug = createSlugger();
  const file = await compile(
    { value: post.body, path: post.file },
    {
      outputFormat: 'function-body',
      development: false,
      remarkPlugins: [
        remarkGfm,
        [
          remarkHeading,
          { generateToc: true, slug: (_root: unknown, _heading: unknown, text: string) => slug(text) },
        ],
        remarkMdxMermaid,
        remarkGlossary,
      ],
    },
  );
  const toc = (file.data.toc ?? [])
    .filter((item) => item.depth >= 2 && item.depth <= 3)
    .map((item) => ({ title: String(item.title), url: item.url, depth: item.depth }));
  const mod = await run(String(file), { ...(runtime as unknown as RunOptions), baseUrl: import.meta.url });
  return { Content: mod.default, toc };
}

export function compilePost(post: Post): Promise<CompiledPost> {
  let pending = cache.get(post.slug);
  if (!pending) {
    pending = compileMdx(post);
    cache.set(post.slug, pending);
  }
  return pending;
}
