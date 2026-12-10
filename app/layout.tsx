import { AdsProvider, adsInitScript } from '@chirag127/ads';
import { Analytics, ConsentBanner } from '@chirag127/consent';
import { themeInitScript } from '@chirag127/layout';
import { buildMetadata } from '@chirag127/seo';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteShell } from '@/components/shell/SiteShell';
import { PRIVACY_URL, site } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = buildMetadata({ site });

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  colorScheme: 'light dark',
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: tiny theme init script prevents a flash */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: hides ad slots before paint when ads are off */}
        <script dangerouslySetInnerHTML={{ __html: adsInitScript }} />
        <Analytics
          cloudflareToken={process.env.NEXT_PUBLIC_CF_BEACON_TOKEN}
          ga4Id={process.env.NEXT_PUBLIC_GA4_ID}
        />
      </head>
      <body className="min-h-svh antialiased">
        {/* autoAds off: the AdSense script loads only when an AdSlot is near, so pages without a slot
            (sensitive posts) never load ads. */}
        <AdsProvider
          enabled={process.env.NEXT_PUBLIC_ADS_ENABLED}
          client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT}
          autoAds={false}
        >
          <SiteShell>{children}</SiteShell>
        </AdsProvider>
        <ConsentBanner privacyHref={PRIVACY_URL} />
      </body>
    </html>
  );
}
