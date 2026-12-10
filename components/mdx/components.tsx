import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';
import type { ComponentProps } from 'react';
import { resolveHref } from '@/lib/links';
import { Callout, NotAdvice, ToolLink } from './Boxes';
import { Chart } from './Chart';
import { GlossaryTerm } from './GlossaryTerm';
import { Mermaid } from './Mermaid';

/** MDX components for one post. `localSlugs` maps /blog/<slug>/ links to this hub or to the owning hub. */
export function mdxComponents(options: {
  readonly localSlugs: ReadonlySet<string>;
  readonly lastChecked: string;
}): MDXComponents {
  return {
    a: ({ href = '', children, ...rest }: ComponentProps<'a'>) => {
      const target = resolveHref(href, options.localSlugs);
      if (target.kind === 'local') {
        return (
          <Link href={target.href} {...rest}>
            {children}
          </Link>
        );
      }
      if (target.kind === 'external') {
        return (
          <a href={target.href} rel="noopener" {...rest}>
            {children}
          </a>
        );
      }
      return (
        <a href={target.href} {...rest}>
          {children}
        </a>
      );
    },
    table: (props: ComponentProps<'table'>) => (
      <div className="my-6 w-full overflow-x-auto">
        <table {...props} />
      </div>
    ),
    Callout,
    Chart,
    GlossaryTerm,
    Mermaid,
    ToolLink,
    // biome-ignore lint/correctness/noComponentHookFactories: built once per post on the server at build time; stateless, so remounting is harmless
    NotAdvice: (props: { lastChecked?: string }) => (
      <NotAdvice lastChecked={props.lastChecked ?? options.lastChecked} />
    ),
  };
}
