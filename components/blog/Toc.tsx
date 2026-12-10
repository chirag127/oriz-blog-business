'use client';

import { AnchorProvider, TOCItem } from 'fumadocs-core/toc';
import type { TocEntry } from '@/lib/mdx';

/** Right sidebar "On this page", with the active section highlighted (Fumadocs headless TOC). */
export function RightToc({ toc }: { readonly toc: readonly TocEntry[] }) {
  if (toc.length === 0) return null;
  return (
    <AnchorProvider toc={[...toc]} single>
      <nav aria-label="On this page" className="text-sm">
        <p className="mb-3 font-semibold">On this page</p>
        <ul className="grid gap-1 border-l">
          {toc.map((item) => (
            <li key={item.url}>
              <TOCItem
                href={item.url}
                className={`-ml-px block border-l border-transparent py-1 text-muted-foreground transition-colors hover:text-foreground data-[active=true]:border-foreground data-[active=true]:font-medium data-[active=true]:text-foreground ${
                  item.depth === 3 ? 'pl-6' : 'pl-3'
                }`}
              >
                {item.title}
              </TOCItem>
            </li>
          ))}
        </ul>
      </nav>
    </AnchorProvider>
  );
}
