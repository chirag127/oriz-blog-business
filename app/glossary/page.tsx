import { buildMetadata, JsonLd } from '@chirag127/seo';
import { hubBreadcrumbJsonLd } from '@/components/blog/jsonld';
import { Breadcrumbs } from '@/components/blog/parts';
import { GLOSSARY } from '@/lib/glossary';
import { absoluteUrl, site } from '@/lib/site';

export const metadata = buildMetadata({
  site,
  page: {
    title: 'Business and GST glossary',
    description:
      'Short, plain definitions of GST, MSME, tax and startup terms used across the Oriz business guides.',
    path: 'glossary/',
  },
});

export default function GlossaryPage() {
  const entries = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));
  return (
    <div className="mx-auto w-full max-w-3xl">
      <JsonLd data={hubBreadcrumbJsonLd([{ name: 'Glossary', url: absoluteUrl('/glossary/') }])} />
      <Breadcrumbs items={[{ title: 'Business', href: '/' }, { title: 'Glossary' }]} />
      <h1 className="mt-4 text-3xl font-bold tracking-tight">Glossary</h1>
      <p className="mt-2 text-muted-foreground">
        Plain definitions of the terms used in these guides. In a guide, tap an underlined term to see its
        meaning.
      </p>
      <dl className="mt-8 grid gap-4">
        {entries.map((entry) => (
          <div
            key={entry.id}
            id={entry.id}
            className="scroll-mt-6 rounded-lg border bg-card p-4 target:ring-2 target:ring-ring"
          >
            <dt className="font-semibold">{entry.term}</dt>
            <dd className="mt-1 text-muted-foreground">{entry.definition}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
