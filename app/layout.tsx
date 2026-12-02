import type { Metadata } from 'next';
import Script from 'next/script';
import { cookies } from 'next/headers';
import type { CSSProperties } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { LANG_COOKIE, config } from '@/lib/config';
import { publicApiUrl } from '@/lib/public-config';
import { getMenus, getSite } from '@/lib/content';
import { currentCustomer } from '@/lib/shop';
import './globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    metadataBase: new URL(config.siteUrl),
    title: { default: site.seo.title ?? site.name, template: `%s · ${site.name}` },
    description: site.seo.description ?? site.tagline ?? undefined,
    icons: site.favicon ? { icon: site.favicon } : undefined,
    openGraph: { siteName: site.name, type: 'website', images: site.seo.image ? [site.seo.image] : [] },
    robots: site.seo.allow_indexing ? undefined : { index: false, follow: false },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [site, menus, customer, store] = await Promise.all([getSite(), getMenus(), currentCustomer(), cookies()]);
  const lang = store.get(LANG_COOKIE)?.value ?? site.languages.default;
  const dir = site.languages.enabled.find((l) => l.code === lang)?.dir ?? 'ltr';

  return (
    <html lang={lang} dir={dir} style={{ '--brand': site.brand_color } as CSSProperties}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
          Skip to content
        </a>
        <Header site={site} items={menus.header} customer={customer} lang={lang} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer site={site} items={menus.footer} />
        {/* Website chat bubble (LaunchKit → Integrations → Website chat). Chats become tickets. */}
        {site.features.chat_widget && <Script src={`${publicApiUrl}/chat-widget.js`} strategy="afterInteractive" />}
      </body>
    </html>
  );
}
