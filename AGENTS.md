# oriz-blog-business: agent instructions

Business hub of the Oriz blog (`https://oriz.in/blog/business/`). Read `okf/index.md` first.

## Location

- Lives at `oriz-guides/hubs/oriz-blog-business/`, a submodule of `chirag127/oriz-guides`,
  which is the `guides/` submodule of `chirag127/oriz-root`.
- Never read or write paths outside this folder. Kit packages come from `vendor/*.tgz`.
- Shared blog items (taxonomy, cross-hub checks, `/blog/` index, RSS, new-hub template) live in `oriz-guides`.

## Rules

- Commit identity: `76880977+chirag127@users.noreply.github.com`. Never force-push or rewrite history.
- Commit and push here before bumping the pointer in `oriz-guides`.
- Before reporting: `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`, `pnpm check:budget`.
- Delete `.next` before a build after a kit upgrade.
- MDX treats `<` before a digit or `=` as JSX. Write "under 250", not `<250`.
- YMYL posts need a named author, `<NotAdvice />`, primary sources and `lastChecked`.
- No new Worker, route, cron or billable service. A push to `main` deploys the existing Worker.
