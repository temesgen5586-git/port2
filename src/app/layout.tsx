import type { Metadata, Viewport } from 'next';
import { GeistMono } from 'geist/font/mono';
import { GeistSans } from 'geist/font/sans';
import './globals.css';
import { CustomCursor } from '@/components/cursor/CustomCursor';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Providers } from '@/components/ui/Providers';
import { profile } from '@/data/profile';
import { buildPersonJsonLd, serializeJsonLd } from '@/lib/json-ld';
import { siteConfig, siteUrl } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name} | ${profile.title}`, template: `%s | ${profile.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: profile.name }],
  openGraph: { type: 'website', siteName: siteConfig.name, locale: siteConfig.locale, title: `${profile.name} | ${profile.title}`, description: siteConfig.description },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: [{ media: '(prefers-color-scheme: dark)', color: '#050914' }, { media: '(prefers-color-scheme: light)', color: '#F4F7FF' }],
  colorScheme: 'dark light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <Providers>
          <a href="#main" className="sr-only z-[80] rounded-full bg-brand px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
            Skip to content
          </a>
          <CustomCursor />
          <div className="flex min-h-screen flex-col">
            <Header />
            <main id="main" className="flex-1">{children}</main>
            <Footer />
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildPersonJsonLd()) }} />
        </Providers>
      </body>
    </html>
  );
}
