import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Block } from '@/lib/types';
import { str } from '@/lib/utils';

/** Services grid: cards from LaunchKit → Services. */
export function FeaturesBlock({ block }: { block: Block }) {
  const services = block.services ?? [];
  if (!services.length) return null;
  return (
    <section className="section bg-zinc-50">
      <div className="container-x">
        <SectionHeading eyebrow={str(block.data.eyebrow)} heading={str(block.data.heading)} subheading={str(block.data.subheading)} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.id} className="card p-7">
              <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <Icon name="spark" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-900">{service.title}</h3>
              {service.summary && <p className="mt-2 text-zinc-600">{service.summary}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
