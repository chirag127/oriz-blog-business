---
type: Reference
description: How the business blog site is built, served and deployed (Next.js 16 static export, Fumadocs plugins, kit shell, Worker).
tags: [architecture, nextjs, fumadocs, cloudflare, pagefind]
generated:
  by: claude
  at: 2026-12-11
---

# Site architecture

## Build

- Next.js 16 App Router, `output: 'export'`, `basePath: '/blog/business'`, `trailingSlash: true`.
- Posts are read from `content/**/*.mdx` at build time by `lib/posts.ts` (frontmatter checked with zod; unknown category or subcategory fails the build).
- MDX is compiled on the server with `@mdx-js/mdx` 3 and Fumadocs core remark plugins: `remarkGfm`, `remarkHeading` (heading ids and TOC), `remarkMdxMermaid`, plus our `remarkGlossary` (first use of each term gets a native HTML popover). `fumadocs-mdx` is not used: its 16.1.1 release was inside pnpm's minimum release age on 2026-12-11 [VERIFIED].
- One catch-all route `app/[...path]/page.tsx` serves flat post URLs `/blog/business/<slug>/`, category listings `/<category>/`, subcategory listings `/<category>/<sub>/`, and pages `/page/<n>/` (12 posts per page). Empty subcategories get no page.
- `scripts/postbuild.ts` flattens RSC segment files; Pagefind indexes `out/` into `out/pagefind/`; `scripts/check-files.ts` fails above 19,000 files.
- Links written as `/blog/<slug>/` are mapped at build time: local slugs to this hub, known slugs of other hubs (`lib/links.ts`) to `/blog/<hub>/<slug>/`. A unit test fails on any unknown link.

## Page parts

- Kit shell from `@chirag127/layout` 0.2.0 (vendored tarball): non-sticky header with oriz.in sections and the settings gear (`https://oriz.in/settings/`), left sidebar with this hub's categories and subcategories, footer, Ctrl+K Pagefind search.
- The sidebar is the kit's collapsible one: a 56 px rail that peeks a 256 px overlay on hover or focus without moving the main column. No local CSS for it. Delete `.next` before a build after a kit upgrade, or stale CSS can stay.
- The search label is short ("Search guides") because longer labels wrap inside the kit's 224 px search button.
- No AI features run on this site. The TL;DR comes from frontmatter, written at authoring time.
- Post page: breadcrumbs, TL;DR from frontmatter, in-content TOC (below 1280px), right "On this page" TOC (Fumadocs headless `AnchorProvider`, from 1280px), MDX body, sources, related posts (tag and taxonomy score, no AI), ad slot.
- JSON-LD from `@chirag127/seo`: Article, BreadcrumbList and FAQPage (only from the visible FAQ section).
- Charts are server-rendered HTML bars (no chart JS). Mermaid loads lazily near the viewport.
- Ads: `AdsProvider` with `autoAds={false}`, so AdSense loads only for a visible `AdSlot`. Posts with `sensitive: true` render no slot, so no ads load there.

## Hosting

- `wrangler.jsonc`: assets-only Worker `oriz-blog-business`, `assets.base_path` `/blog/business`, `not_found_handling` `404-page`, no `main`, no `run_worker_first`, `workers_dev` on. oriz.in routes are added by the Finalize stage.
- `.github/workflows/ci.yml` runs typecheck, lint, test, build, budget (300 KB gzip). `deploy.yml` deploys on main with repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
