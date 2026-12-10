'use client';

import { SiteBreadcrumbs } from '@chirag127/layout';
import Link from 'next/link';

export interface Trail {
  readonly title: string;
  readonly href?: string;
}

/** Client wrapper: next/link is a function, so it cannot cross from a server component into a client one. */
export function Breadcrumbs({ items }: { readonly items: readonly Trail[] }) {
  return <SiteBreadcrumbs items={items} linkComponent={Link} className="no-print" />;
}
