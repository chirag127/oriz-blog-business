import type { FaqItem } from '@chirag127/seo';

const FAQ_HEADING = /^##\s+(?:Frequently asked questions|FAQs?)\s*$/im;

/** Markdown to plain text for JSON-LD: drops links, emphasis and inline code markers. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Reads the "## Frequently asked questions" section: each question is a bold line, the answer is the
 * paragraph that follows. These are the same words shown on the page, as FAQPage rules require.
 */
export function extractFaq(body: string): FaqItem[] {
  const start = FAQ_HEADING.exec(body);
  if (!start) return [];
  const rest = body.slice(start.index + start[0].length);
  const end = rest.search(/^##\s/m);
  const section = end === -1 ? rest : rest.slice(0, end);
  const items: FaqItem[] = [];
  const blocks = section.split(/\n\s*\n/).map((block) => block.trim());
  for (const block of blocks) {
    const match = /^\*\*(.+?)\*\*\s*\n([\s\S]+)$/.exec(block);
    if (!match?.[1] || !match[2]) continue;
    items.push({ question: plainText(match[1]), answer: plainText(match[2]) });
  }
  return items;
}
