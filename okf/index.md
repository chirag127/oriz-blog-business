---
okf_version: "0.3"
title: Oriz Blog Business knowledge
description: Content layout, frontmatter, migration and decisions for the business hub of the oriz.in blog (small business, GST, startups, creators).
license: "MIT"
---

# Oriz Blog Business knowledge

The business hub of the oriz.in blog, served at `oriz.in/blog/business/`.
Posts keep flat URLs at `/blog/<slug>/`.

- [Decisions](decisions.md): layout, frontmatter, YMYL rules, migration scope and sources.
- [Architecture](architecture.md): site build, routes, MDX plugins, shell, ads, hosting and CI.

## Where this repository lives

- GitHub: `chirag127/oriz-blog-business`, its own repository with its own build and deploy.
- It is a Git submodule of the blog umbrella `chirag127/oriz-guides` at `hubs/oriz-blog-business/`.
  The umbrella is itself the `guides/` submodule of the top umbrella `chirag127/oriz-root` (home site).
- The other 15 hubs sit next to it in `oriz-guides/hubs/oriz-blog-<slug>/`. Shared blog items
  (`/blog/` index, `/blog/rss.xml`, redirect list builder, cross-hub checks, taxonomy, new-hub template)
  live in the umbrella, not here.
- Nothing in this repo reads a path outside its own folder. Kit packages come from `vendor/*.tgz`.
- Commit and push here first, then bump the pointer in `oriz-guides`.

## Where things live

- Posts: `content/<category>/<subcategory>/<slug>.mdx`.
- Migration ledger: `migration.json` (every old item, with `migrated`, `merged` or `pending`).
- The site shell (Next.js 16 static export) is built in a later stage in this same repo.

## Categories (from the 16-hub taxonomy)

`gst`, `invoicing-payments`, `setup-compliance`, `loans-schemes`,
`selling-online`, `startups`, `marketing`, `creators`.
