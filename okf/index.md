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

## Where things live

- Posts: `content/<category>/<subcategory>/<slug>.mdx`.
- Migration ledger: `migration.json` (every old item, with `migrated`, `merged` or `pending`).
- The site shell (Next.js 16 static export) is built in a later stage in this same repo.

## Categories (from the 16-hub taxonomy)

`gst`, `invoicing-payments`, `setup-compliance`, `loans-schemes`,
`selling-online`, `startups`, `marketing`, `creators`.
