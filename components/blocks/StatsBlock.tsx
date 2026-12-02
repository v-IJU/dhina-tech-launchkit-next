import type { Block } from '@/lib/types';
import { str } from '@/lib/utils';

export function StatsBlock({ block }: { block: Block }) {
  const items = block.items ?? [];
  if (!items.length) return null;
  return (
    <section className="section">
      <div className="container-x">
        {str(block.data.heading) && <h2 className="h2 mb-12 text-center">{str(block.data.heading)}</h2>}
        <dl className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.label + item.value} className="flex flex-col-reverse">
              <dt className="mt-2 text-sm text-zinc-600">{item.label}</dt>
              <dd className="text-4xl font-semibold tracking-tight text-brand sm:text-5xl">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
