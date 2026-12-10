// Runs after `next build`. With basePath '/blog/business' the export still writes assets to out/_next and
// pages to out/<path>/; the Worker (assets.base_path) serves out/ at /blog/business/. This script:
// 1. flattens Next.js 16 RSC segment prefetch folders (a static host has no rewrite for them), and
// 2. checks that no HTML page points at an /_next/ URL without the basePath.
import { existsSync, readdirSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';

const BASE_PATH = '/blog/business';
const out = resolve(process.cwd(), 'out');

if (!existsSync(out)) {
  console.error('Missing out/. Run next build first.');
  process.exit(1);
}

function flattenSegments(dir: string): number {
  let moved = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('__next.')) {
      const walk = (current: string, prefix: string): void => {
        for (const child of readdirSync(current, { withFileTypes: true })) {
          const childPath = join(current, child.name);
          const name = `${prefix}.${child.name}`;
          if (child.isDirectory()) walk(childPath, name);
          else {
            renameSync(childPath, join(dir, name));
            moved += 1;
          }
        }
      };
      walk(full, entry.name);
      rmSync(full, { recursive: true, force: true });
    } else if (entry.name !== '_next' && entry.name !== 'pagefind') {
      moved += flattenSegments(full);
    }
  }
  return moved;
}

function htmlFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

const flattened = flattenSegments(out);
const bad = htmlFiles(out).filter((file) => /(?:src|href)="\/_next\//.test(readFileSync(file, 'utf8')));
if (bad.length > 0) {
  console.error(`HTML with /_next/ URLs missing the ${BASE_PATH} basePath: ${bad.join(', ')}`);
  process.exit(1);
}
console.log(`postbuild: flattened ${flattened} RSC segment files; all asset URLs carry ${BASE_PATH}.`);
