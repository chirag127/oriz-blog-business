import type { Metadata } from 'next';
import Link from 'next/link';
import { categoryPath } from '@/lib/site';
import { CATEGORIES } from '@/lib/taxonomy';

export const metadata: Metadata = {
  title: 'Page not found | Oriz Business Blog',
  description: 'This page does not exist. Pick a topic from the business blog instead.',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted-foreground">This page does not exist. Try one of these topics instead:</p>
      <ul className="mt-6 grid gap-2">
        <li>
          <Link className="font-medium hover:underline" href="/">
            Business blog home
          </Link>
        </li>
        {CATEGORIES.map((category) => (
          <li key={category.slug}>
            <Link className="font-medium hover:underline" href={categoryPath(category.slug)}>
              {category.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
