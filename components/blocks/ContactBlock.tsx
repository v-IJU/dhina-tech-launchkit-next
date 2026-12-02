import { ContactForm } from '@/components/forms/ContactForm';
import { Icon } from '@/components/ui/Icon';
import { getSite } from '@/lib/content';
import type { Block } from '@/lib/types';
import { str } from '@/lib/utils';

export async function ContactBlock({ block }: { block: Block }) {
  const { contact } = await getSite(); // cached: no extra request
  return (
    <section id="contact" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="h2">{str(block.data.heading) || 'Get in touch'}</h2>
          {str(block.data.text) && <p className="mt-4 text-lg text-zinc-600">{str(block.data.text)}</p>}
          <ul className="mt-8 space-y-4 text-zinc-700">
            {contact.email && (
              <li className="flex items-center gap-3">
                <Icon name="mail" className="size-5 text-brand" /> <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            )}
            {contact.phone && (
              <li className="flex items-center gap-3">
                <Icon name="phone" className="size-5 text-brand" /> <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
              </li>
            )}
            {contact.address && (
              <li className="flex gap-3">
                <Icon name="pin" className="size-5 shrink-0 text-brand" /> <span className="whitespace-pre-line">{contact.address}</span>
              </li>
            )}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
