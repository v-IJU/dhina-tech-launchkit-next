import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { SmartLink } from '@/components/ui/SmartLink';
import type { Customer, MenuItem, Site } from '@/lib/types';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileMenu } from './MobileMenu';

export function Header({ site, items, customer, lang }: { site: Site; items: MenuItem[]; customer: Customer | null; lang: string }) {
  const accounts = site.features.customer_accounts;

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/85 backdrop-blur">
      <div className="container-x flex h-16 items-center gap-6">
        <Link href="/" className="flex items-center gap-2.5 font-semibold text-zinc-900">
          {site.logo ? <img src={site.logo} alt={site.name} className="h-8 w-auto" /> : <span className="text-lg">{site.name}</span>}
        </Link>

        <nav className="ml-auto hidden items-center gap-1 md:flex" aria-label="Main">
          {items.map((item) =>
            item.children.length ? (
              <div key={item.label} className="group relative">
                <button className="flex items-center gap-1 rounded-md px-3 py-2 text-sm text-zinc-700 hover:text-zinc-900">
                  {item.label}
                  <Icon name="chevron" className="size-4" />
                </button>
                <div className="invisible absolute top-full left-0 min-w-48 rounded-xl border border-zinc-200 bg-white p-1.5 opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  {item.children.map((child) => (
                    <SmartLink key={child.label} href={child.url} newTab={child.new_tab} className="block rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50">
                      {child.label}
                    </SmartLink>
                  ))}
                </div>
              </div>
            ) : (
              <SmartLink key={item.label} href={item.url} newTab={item.new_tab} className="rounded-md px-3 py-2 text-sm text-zinc-700 hover:text-zinc-900">
                {item.label}
              </SmartLink>
            ),
          )}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          {site.languages.enabled.length > 1 && <LanguageSwitcher languages={site.languages.enabled} current={lang} />}
          {accounts && (
            <Link
              href={customer ? '/account' : '/login'}
              className="hidden items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-sm text-zinc-700 hover:bg-zinc-50 sm:flex"
            >
              <Icon name="user" className="size-4" />
              {customer ? customer.name.split(' ')[0] : 'Sign in'}
            </Link>
          )}
          <MobileMenu items={items} accountHref={accounts ? (customer ? '/account' : '/login') : null} accountLabel={customer ? 'My account' : 'Sign in'} />
        </div>
      </div>
    </header>
  );
}
