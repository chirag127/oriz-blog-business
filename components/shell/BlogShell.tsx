'use client';

import {
  createPagefindLoader,
  SiteShell as KitShell,
  type PagefindModule,
  type SiteFooterProps,
  type SiteNav,
} from '@chirag127/layout';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { BASE_PATH, withBase } from '@/lib/site';

interface BlogShellProps {
  readonly nav: SiteNav;
  readonly footer: Omit<SiteFooterProps, 'linkComponent'>;
  readonly children: ReactNode;
}

const PAGEFIND_PATH = `${BASE_PATH}/pagefind/`;
const basePagefind = createPagefindLoader(PAGEFIND_PATH);

/** Pagefind ran on out/, so its URLs lack the basePath. Tell it the base URL before the first search. */
async function loadPagefind(): Promise<PagefindModule> {
  const pagefind = (await basePagefind()) as PagefindModule & {
    options?: (options: { baseUrl: string }) => Promise<void> | void;
  };
  await pagefind.options?.({ baseUrl: `${BASE_PATH}/` });
  return pagefind;
}

function navigate(url: string): void {
  window.location.assign(withBase(url));
}

const BRAND_ICON = (
  <span
    className="grid size-7 place-items-center rounded-md bg-primary text-[10px] font-bold text-primary-foreground"
    aria-hidden="true"
  >
    BIZ
  </span>
);

/** Client wrapper around the oriz-kit shell: current path, next/link and the Pagefind search. */
export function BlogShell({ nav, footer, children }: BlogShellProps) {
  const pathname = usePathname() ?? '/';
  return (
    <div className="oriz-shell">
      <KitShell
        brand={{ name: 'Oriz Business', href: '/', icon: BRAND_ICON }}
        nav={nav}
        currentPath={pathname}
        linkComponent={Link}
        footer={footer}
        contentWidth="full"
        search={{
          bundlePath: PAGEFIND_PATH,
          loadPagefind,
          onNavigate: navigate,
          label: 'Search business guides',
          placeholder: 'Search GST, MSME, startups...',
        }}
      >
        {children}
      </KitShell>
    </div>
  );
}
