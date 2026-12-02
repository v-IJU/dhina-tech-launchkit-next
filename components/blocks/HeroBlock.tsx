import { ButtonLink } from '@/components/ui/Button';
import type { Block } from '@/lib/types';
import { cn, str } from '@/lib/utils';
import { HeroSlider } from './HeroSlider';

export function HeroBlock({ block }: { block: Block }) {
  const d = block.data;
  if (d.use_sliders && block.slides?.length) return <HeroSlider slides={block.slides} />;

  const image = str(d.image);
  return (
    <section className="relative overflow-hidden border-b border-zinc-100">
      <div className={cn('container-x grid items-center gap-12 py-20 sm:py-28', image ? 'lg:grid-cols-2' : 'text-center')}>
        <div className={image ? undefined : 'mx-auto max-w-3xl'}>
          {str(d.heading) && <h1 className="text-4xl font-semibold tracking-tight text-balance text-zinc-900 sm:text-5xl lg:text-6xl">{str(d.heading)}</h1>}
          {str(d.subheading) && <p className={cn('mt-6 max-w-xl text-lg text-zinc-600', !image && 'mx-auto')}>{str(d.subheading)}</p>}
          <div className={cn('mt-8 flex flex-wrap gap-3', !image && 'justify-center')}>
            {str(d.button_text) && <ButtonLink href={str(d.button_url)}>{str(d.button_text)}</ButtonLink>}
            {str(d.secondary_text) && (
              <ButtonLink href={str(d.secondary_url)} variant="secondary">
                {str(d.secondary_text)}
              </ButtonLink>
            )}
          </div>
        </div>
        {image && <img src={image} alt="" className="aspect-[4/3] w-full rounded-2xl object-cover" fetchPriority="high" />}
      </div>
    </section>
  );
}
