import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Block } from '@/lib/types';
import { str } from '@/lib/utils';

export function TestimonialsBlock({ block }: { block: Block }) {
  const items = block.testimonials ?? [];
  if (!items.length) return null;
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading heading={str(block.data.heading)} subheading={str(block.data.subheading)} />
        <div className="columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {items.map((t) => (
            <figure key={t.id} className="card break-inside-avoid p-7">
              {t.rating ? (
                <div className="mb-4 flex gap-0.5 text-amber-400" aria-label={`${t.rating} out of 5`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Icon key={i} name="star" className="size-4 fill-current" />
                  ))}
                </div>
              ) : null}
              <blockquote className="text-zinc-700">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {t.photo ? (
                  <img src={t.photo} alt="" loading="lazy" className="size-10 rounded-full object-cover" />
                ) : (
                  <span className="flex size-10 items-center justify-center rounded-full bg-zinc-100 text-sm font-medium text-zinc-600">{t.client_name.charAt(0)}</span>
                )}
                <span>
                  <span className="block text-sm font-semibold text-zinc-900">{t.client_name}</span>
                  {t.company && <span className="block text-sm text-zinc-500">{t.company}</span>}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
