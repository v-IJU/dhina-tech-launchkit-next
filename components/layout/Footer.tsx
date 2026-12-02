import Link from 'next/link';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { Icon } from '@/components/ui/Icon';
import { SmartLink } from '@/components/ui/SmartLink';
import type { MenuItem, Site } from '@/lib/types';

const socialLabels = { facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn', x: 'X', youtube: 'YouTube' } as const;

export function Footer({ site, items }: { site: Site; items: MenuItem[] }) {
  const { contact } = site;

  return (
    <footer className="mt-auto border-t border-zinc-200 bg-zinc-50">
      <div className="container-x grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <Link href="/" className="text-lg font-semibold text-zinc-900">
            {site.name}
          </Link>
          {site.tagline && <p className="mt-3 max-w-xs text-sm text-zinc-600">{site.tagline}</p>}
          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            {Object.entries(site.social).map(([key, url]) => (
              <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-brand">
                {socialLabels[key as keyof typeof socialLabels] ?? key}
              </a>
            ))}
          </div>
        </div>

        <nav className="md:col-span-3" aria-label="Footer">
          <h3 className="text-sm font-semibold text-zinc-900">Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {items.flatMap((item) => [item, ...item.children]).map((item) => (
              <li key={`${item.label}-${item.url}`}>
                <SmartLink href={item.url} newTab={item.new_tab} className="text-zinc-600 hover:text-zinc-900">
                  {item.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-2.5 text-sm text-zinc-600 md:col-span-2">
          <h3 className="mb-4 text-sm font-semibold text-zinc-900">Contact</h3>
          {contact.email && (
            <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-zinc-900">
              <Icon name="mail" className="size-4 shrink-0" /> {contact.email}
            </a>
          )}
          {contact.phone && (
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-zinc-900">
              <Icon name="phone" className="size-4 shrink-0" /> {contact.phone}
            </a>
          )}
          {contact.address && (
            <p className="flex gap-2">
              <Icon name="pin" className="mt-0.5 size-4 shrink-0" /> <span className="whitespace-pre-line">{contact.address}</span>
            </p>
          )}
          {contact.hours && (
            <p className="flex gap-2">
              <Icon name="clock" className="mt-0.5 size-4 shrink-0" /> <span className="whitespace-pre-line">{contact.hours}</span>
            </p>
          )}
        </div>

        {site.features.newsletter && (
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-zinc-900">Newsletter</h3>
            <p className="mt-4 mb-3 text-sm text-zinc-600">News and offers, now and then.</p>
            <NewsletterForm />
          </div>
        )}
      </div>
      <div className="border-t border-zinc-200">
        <div className="container-x flex flex-col justify-between gap-2 py-5 text-xs text-zinc-500 sm:flex-row">
          <p>{site.footer_text || `© ${new Date().getFullYear()} ${site.name}. All rights reserved.`}</p>
          {site.contact.whatsapp && (
            <a href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900">
              WhatsApp us
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
