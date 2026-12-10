'use client';

import { useEffect, useId, useRef, useState } from 'react';

/**
 * Mermaid diagram. The static HTML holds the diagram source (readable without JS, and indexed by search).
 * The mermaid library loads only when the diagram scrolls near the viewport.
 */
export function Mermaid({ chart }: { readonly chart: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let cancelled = false;
    const render = async () => {
      try {
        const { default: mermaid } = await import('mermaid');
        const dark = document.documentElement.classList.contains('dark');
        mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'neutral', securityLevel: 'strict' });
        const result = await mermaid.render(`mermaid-${id}`, chart);
        if (!cancelled) setSvg(result.svg);
      } catch (error) {
        console.warn('Mermaid render failed', error);
        if (!cancelled) setFailed(true);
      }
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void render();
        }
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(node);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [chart, id]);

  return (
    <div ref={ref} className="not-prose my-6 overflow-x-auto rounded-lg border bg-card p-4">
      {svg ? (
        <div
          className="flex justify-center [&_svg]:h-auto [&_svg]:max-w-full"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: SVG produced by mermaid with securityLevel strict
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <pre className="text-xs whitespace-pre-wrap text-muted-foreground">
          {failed ? 'Diagram could not be drawn. Source:\n' : ''}
          {chart}
        </pre>
      )}
    </div>
  );
}
