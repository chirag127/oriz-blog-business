# oriz-blog-business

The business hub of the Oriz blog, served at `https://oriz.in/blog/business/`.
It covers GST, MSME setup and compliance, loans and schemes, selling online, startups, marketing and creator income in India.

## Where it lives

- Repository: `chirag127/oriz-blog-business`.
- It is a submodule of the blog umbrella `chirag127/oriz-guides` at `hubs/oriz-blog-business/`.
- `oriz-guides` is the `guides/` submodule of the top umbrella `chirag127/oriz-root`.

## Commands

```sh
pnpm install --frozen-lockfile
pnpm typecheck
pnpm lint
pnpm test
pnpm build          # next build, postbuild, Pagefind, file count check
pnpm check:budget   # 300 KB gzip first-load JS per page
pnpm preview        # serve out/ at http://127.0.0.1:4323/blog/business/
```

## Layout

- `content/<category>/<subcategory>/<slug>.mdx`: posts. URLs stay flat at `/blog/business/<slug>/`.
- `migration.json`: ledger of every migrated item.
- `app/`, `components/`, `lib/`: the Next.js 16 static export.
- `vendor/`: kit packages (`@chirag127/layout`, `seo`, `ads`, `consent`) as tarballs.
- `okf/`: decisions and architecture notes (OKF v0.3).

## Deploy

`.github/workflows/deploy.yml` deploys `out/` to the assets-only Worker `oriz-blog-business` on every push to `main`.

## License

MIT
