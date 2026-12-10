// Server component: builds the sidebar (this hub's categories and subcategories) from content at build time.
import { ConsentSettingsButton } from '@chirag127/consent';
import type { NavGroup, SiteNav } from '@chirag127/layout';
import type { ReactNode } from 'react';
import { postsInCategory } from '@/lib/posts';
import { activeSubcategories } from '@/lib/routes';
import { categoryPath, PRIVACY_URL, SOURCE_URL, subcategoryPath } from '@/lib/site';
import { CATEGORIES } from '@/lib/taxonomy';
import { BlogShell } from './BlogShell';

function buildNav(): SiteNav {
  const groups: NavGroup[] = CATEGORIES.filter((category) => postsInCategory(category.slug).length > 0).map(
    (category) => ({
      title: category.title,
      hub: { title: `All ${category.title} guides`, href: categoryPath(category.slug) },
      items: activeSubcategories(category).map((sub) => ({
        title: sub.title,
        href: subcategoryPath(category.slug, sub.slug),
      })),
    }),
  );
  return {
    label: 'Business blog',
    items: [{ title: 'Business blog home', href: '/' }],
    groups,
    bottomItems: [
      { title: 'Glossary', href: '/glossary/' },
      { title: 'All blog hubs', href: 'https://oriz.in/blog/' },
    ],
  };
}

export function SiteShell({ children }: { readonly children: ReactNode }) {
  const year = new Date().getFullYear();
  return (
    <BlogShell
      nav={buildNav()}
      footer={{
        brandName: 'Oriz Business Blog',
        tagline:
          'Plain guides to GST, MSME rules, loans, selling online, startups and creator income in India. General information, not advice.',
        columns: [
          {
            title: 'Categories',
            items: CATEGORIES.filter((category) => postsInCategory(category.slug).length > 0).map(
              (category) => ({
                title: category.title,
                href: categoryPath(category.slug),
              }),
            ),
          },
          {
            title: 'More',
            items: [
              { title: 'Glossary', href: '/glossary/' },
              { title: 'Oriz home', href: 'https://oriz.in/' },
              { title: 'Privacy policy', href: PRIVACY_URL },
              { title: 'Source code (MIT)', href: SOURCE_URL },
            ],
          },
        ],
        bottom: (
          <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>© {year} Oriz by Chirag Singhal.</span>
            <ConsentSettingsButton className="underline underline-offset-4 hover:text-foreground">
              Privacy choices
            </ConsentSettingsButton>
          </span>
        ),
      }}
    >
      {children}
    </BlogShell>
  );
}
