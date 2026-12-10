---
type: Reference
description: Decisions behind the business blog hub content (layout, frontmatter, YMYL, law remaps, migration scope).
tags: [decisions, blog, business, gst, migration]
generated:
  by: claude
  at: 2026-12-11
---

# Decisions

## Layout and URLs (2026-12-11)

- Files live at `content/<category>/<subcategory>/<slug>.mdx`. Categories and subcategories follow the business section of the 16-hub taxonomy (grill rounds 20 and 21).
- The URL comes from the frontmatter `slug`, flat at `/blog/<slug>/`. Moving a post between categories never changes its URL.

## Frontmatter (2026-12-11)

- Fields: `title`, `description`, `slug`, `hub`, `category`, `subcategory`, `tags`, `type` (`pillar` or `supporting`), `tldr`, `author`, `published`, `updated`, `lastChecked`, `sources` (URLs), `ymyl`, `sensitive`.
- `tldr` is written by Claude at authoring time. There are no AI calls in CI.
- `sensitive: true` turns ads off on that page. No business post is sensitive so far.

## MDX components the shell must provide (2026-12-11)

- `<NotAdvice />`: the not-advice box, shown on every YMYL post.
- `<Chart spec={{ type, title, unit, data: [{ label, value }] }} />`: simple bar charts.
- `<ToolLink app="..." tool="..." />`: links to oriz.in apps. Used so far: `money/gst`, `money/income-tax`, `money/emi`, `documents/invoice`.
- Mermaid code blocks for diagrams.
- MDX treats `<` before a digit or `=` as JSX. Write "under 250" or "5% or less" instead of `<250` or `<=5%`.
- All posts compile with `@mdx-js/mdx` 3 (checked 2026-12-11).

## YMYL (2026-12-11)

- The taxonomy marks the hub as not YMYL, but tax, GST and loan posts carry `ymyl: true`: named author, not-advice box, primary sources and a last-checked date.
- Tax posts use the Income-tax Act 2025 (in force from 1 April 2026) with old 1961 numbers alongside, because readers still search for 44ADA and 194J. Map used: 44AD/44ADA to s.58, 44AB to s.63, 194C/194J/194-O/194R to s.393, 43B(h) to s.37(2)(g). Source: Sonar summaries of incometax.gov.in FAQs and a July 2026 Rajya Sabha reply [LIKELY]; read the Act text before a yearly update.

## Migration scope (2026-12-11)

- Owner rule: rewrite and merge everything, delete nothing before it is migrated. Sources stay read-only here.
- Business items found: 4 library articles, 1 category guide, 4 legacy duplicates and 6 old blog posts (some only in part). Others were left to their hubs: VDA tax to tax, ESOP employee tax to careers, GST fraud patterns and financial crime to gov, invoice discounting to invest.
- 5 items are `pending` in `migration.json`, with a planned target for each.
