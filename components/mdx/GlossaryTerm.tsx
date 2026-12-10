import type { ReactNode } from 'react';
import { glossaryEntry } from '@/lib/glossary';
import { BASE_PATH } from '@/lib/site';

/** A glossary term with a native HTML popover: works with no JavaScript. */
export function GlossaryTerm({ id, children }: { readonly id: string; readonly children?: ReactNode }) {
  const entry = glossaryEntry(id);
  if (!entry) return <>{children}</>;
  const popoverId = `glossary-${entry.id}`;
  return (
    <>
      <button
        type="button"
        popoverTarget={popoverId}
        className="cursor-help border-0 bg-transparent p-0 font-[inherit] text-inherit underline decoration-dotted decoration-muted-foreground underline-offset-4 hover:decoration-foreground"
      >
        {children}
      </button>
      <span
        id={popoverId}
        popover="auto"
        data-pagefind-ignore="all"
        className="m-auto max-w-xs rounded-lg border bg-popover p-4 text-sm text-popover-foreground shadow-lg backdrop:bg-black/20"
      >
        <span className="block font-semibold">{entry.term}</span>
        <span className="mt-1 block text-muted-foreground">{entry.definition}</span>
        <a
          className="mt-2 inline-block underline underline-offset-4"
          href={`${BASE_PATH}/glossary/#${entry.id}`}
        >
          Full glossary
        </a>
      </span>
    </>
  );
}
